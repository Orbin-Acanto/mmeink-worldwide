import { NextRequest, NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import { subscribeRatelimit } from "@/lib/rate-limit";
import { CRM_SUBSCRIBE, postToCrm } from "@/lib/fidi-crm";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const reply = (success: boolean, message: string, status: number) =>
  NextResponse.json({ success, message }, { status });

// Footer newsletter signup: files the person in FiDi CRM as a website subscriber.
export async function POST(request: NextRequest) {
  const verification = await checkBotId();
  if (verification.isBot) return reply(false, "Access denied", 403);

  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const { success: allowed } = await subscribeRatelimit.limit(`subscribe:${ip}`);
  if (!allowed) {
    return reply(false, "Too many signups from your network. Please try again later.", 429);
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return reply(false, "Please enter your email address.", 400);
  }

  // Hidden field people never see; bots that fill it get a quiet yes.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return reply(true, "Thanks for subscribing!", 200);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL.test(email) || email.length > 254) {
    return reply(false, "Please enter a valid email address.", 400);
  }

  const page = typeof body.page === "string" ? body.page.slice(0, 200) : "/";
  const result = await postToCrm(
    CRM_SUBSCRIBE,
    "FIDI_CRM_SUBSCRIBE_KEY",
    { email, page, ...(body.test === true ? { _test: "1" } : {}) },
    request
  );

  if (result.ok) {
    const status = (result.body as { status?: string } | null)?.status;
    return reply(
      true,
      status === "already_subscribed"
        ? "You're already on the list. Thanks!"
        : "Thanks for subscribing!",
      200
    );
  }
  if (result.status === 400) {
    return reply(false, "Please enter a valid email address.", 400);
  }
  return reply(false, "We couldn't sign you up just now. Please try again in a minute.", 502);
}
