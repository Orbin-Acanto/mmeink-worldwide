import { NextRequest, NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import { ratelimit } from "@/lib/rate-limit";
import { n8nLeadsEnabled, sendToCrm } from "@/lib/fidi-crm";
import { rfpHeadline, rfpSummary } from "@/lib/rfp-summary";

const HONEYPOT_FIELD = "website";

const MIN_FORM_TIME = 5000;

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  if (!secretKey) {
    console.error("RECAPTCHA_SECRET_KEY is not configured");
    return false;
  }

  try {
    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `secret=${secretKey}&response=${token}`,
      }
    );

    const data = await response.json();
    return data.success === true;
  } catch (error) {
    console.error("reCAPTCHA verification error:", error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  const verification = await checkBotId();
  if (verification.isBot) {
    return NextResponse.json(
      { success: false, message: "Access denied" },
      { status: 403 }
    );
  }

  try {
    const realIp = request.headers.get("x-real-ip");
    const cfIp = request.headers.get("cf-connecting-ip");
    const forwardedFor = request.headers.get("x-forwarded-for");

    const forwardedIp = forwardedFor
      ? forwardedFor.split(",")[0]?.trim()
      : undefined;

    const ip = realIp ?? cfIp ?? forwardedIp ?? "unknown";

    const { success: allowed } = await ratelimit.limit(`contact:${ip}`);

    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many submissions from your network. Please try again tomorrow.",
        },
        { status: 429 }
      );
    }

    const formData = await request.formData();

    const startedAtRaw = formData.get("formStartedAt") as string | null;
    const startedAt = startedAtRaw ? Number(startedAtRaw) : 0;

    if (!startedAt || Date.now() - startedAt < MIN_FORM_TIME) {
      return NextResponse.json(
        {
          success: false,
          message: "Form submitted too quickly. Please try again.",
        },
        { status: 400 }
      );
    }

    const honeypot = formData.get(HONEYPOT_FIELD) as string | null;
    if (honeypot && honeypot.trim() !== "") {
      return NextResponse.json(
        {
          success: true,
          message: "Form submitted successfully!",
        },
        { status: 200 }
      );
    }

    const recaptchaToken = formData.get("recaptchaToken") as string;

    if (!recaptchaToken) {
      return NextResponse.json(
        {
          success: false,
          message: "reCAPTCHA verification is required",
        },
        { status: 400 }
      );
    }

    const isValidRecaptcha = await verifyRecaptcha(recaptchaToken);

    if (!isValidRecaptcha) {
      return NextResponse.json(
        {
          success: false,
          message: "reCAPTCHA verification failed. Please try again.",
        },
        { status: 400 }
      );
    }

    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;

    if (!fullName || !email) {
      return NextResponse.json(
        {
          success: false,
          message: "Name and Email are required fields",
        },
        { status: 400 }
      );
    }

    const formType = (formData.get("formType") as string) || "contact";

    const field = (name: string) =>
      ((formData.get(name) as string | null) ?? "").trim();
    const hour = field("eventStartHour");

    const submissionData: Record<string, string> = {
      formType,
      fullName,
      company: field("company"),
      phone: field("phone"),
      email,
      // The contact page sends eventDate, older forms send eventStartDate.
      eventStartDate: field("eventStartDate") || field("eventDate"),
      eventStartHour: hour,
      eventStartMinute: field("eventStartMinute"),
      eventStartPeriod: field("eventStartPeriod"),
      eventType: field("eventType"),
      numberOfGuests: field("numberOfGuests"),
      howDidYouHear: field("howDidYouHear"),
      message: field("message"),
      eventStartTime: hour
        ? `${hour}:${field("eventStartMinute") || "00"} ${field("eventStartPeriod")}`.trim()
        : "",
      submittedAt: new Date().toISOString(),
      page: field("page") || "/",
    };
    let rfpData: Record<string, unknown> | null = null;

    // RFP submissions carry a structured payload of every selection made in
    // the multi-step builder. Validate it here so malformed JSON never
    // reaches the downstream workflow.
    if (formType === "rfp") {
      const rawRfp = formData.get("rfp") as string | null;

      if (!rawRfp) {
        return NextResponse.json(
          {
            success: false,
            message: "RFP details are missing. Please try again.",
          },
          { status: 400 }
        );
      }

      try {
        const parsed: unknown = JSON.parse(rawRfp);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("RFP is not an object");
        }
        rfpData = parsed as Record<string, unknown>;
        submissionData.rfp = JSON.stringify(rfpData);
        // Lift the answers Zoho and the CRM have fields for, and give staff a readable summary.
        const top = rfpHeadline(rfpData);
        submissionData.eventStartDate ||= top.eventDate;
        submissionData.eventStartTime ||= top.eventTime;
        submissionData.numberOfGuests ||= top.guests;
        submissionData.message = rfpSummary(rfpData);
      } catch {
        return NextResponse.json(
          {
            success: false,
            message: "RFP details were malformed. Please try again.",
          },
          { status: 400 }
        );
      }
    }

    const n8nFormData = new FormData();

    Object.entries(submissionData).forEach(([key, value]) => {
      n8nFormData.append(key, value || "");
    });

    const files = formData.getAll("attachments") as File[];
    if (files && files.length > 0) {
      files.forEach((file) => {
        n8nFormData.append("data", file);
      });
    }

    // Plain names the CRM intake maps on its own; the raw answers stay alongside.
    const crmFields: Record<string, string> = { ...submissionData };
    delete crmFields.rfp;
    const crm = sendToCrm(
      "FIDI_CRM_CONTACT_KEY",
      {
        ...crmFields,
        event_date: submissionData.eventStartDate,
        guest_count: submissionData.numberOfGuests,
        how_heard: submissionData.howDidYouHear,
        ...(rfpData
          ? {
              budget: rfpHeadline(rfpData).budget,
              event_name: rfpHeadline(rfpData).eventName,
              preferred_venue: rfpHeadline(rfpData).venue,
              rfp: rfpData,
            }
          : {}),
        attachments: files.map((f) => f.name).join(", "),
        // Email opt in from the form's checkbox; older clients send nothing.
        ...(field("subscribe") ? { subscribe: field("subscribe") === "true" } : {}),
        ...(field("_test") === "1" ? { _test: "1" } : {}),
      },
      request
    );

    let n8nData: unknown = {};
    let n8nStored = false;
    // Tests stay out of Zoho, whose new lead rule emails staff.
    const isTest = field("_test") === "1";
    // n8n also runs as the fallback when it is switched off and the CRM failed.
    if (!isTest && (n8nLeadsEnabled() || !(await crm))) {
      try {
        const username = process.env.N8N_USERNAME!;
        const password = process.env.N8N_PASSWORD!;
        const credentials = Buffer.from(`${username}:${password}`).toString(
          "base64"
        );

        const n8nResponse = await fetch(process.env.N8N_LEAD_WEBHOOK_URL!, {
          method: "POST",
          headers: {
            Authorization: `Basic ${credentials}`,
          },
          body: n8nFormData,
          signal: AbortSignal.timeout(15000),
        });

        if (n8nResponse.ok) {
          n8nStored = true;
          n8nData = await n8nResponse.json().catch(() => ({}));
        } else {
          console.error("n8n webhook error:", await n8nResponse.text());
        }
      } catch (error) {
        console.error("n8n webhook unreachable:", error);
      }
    }

    // The visitor only sees an error when neither the CRM nor n8n kept the lead.
    if (!(await crm) && !n8nStored) {
      throw new Error("Neither FiDi CRM nor n8n stored the submission");
    }

    return NextResponse.json(
      {
        success: true,
        message: "Form submitted successfully!",
        data: n8nData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit form. Please try again.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
