type Rfp = Record<string, unknown>;

const LABELS: Record<string, string> = {
  services: "Services",
  eventInfo: "Event info",
  eventType: "Event type",
  attendance: "Attendance",
  venueRequirements: "Venue requirements",
  roomSetup: "Room setup",
  foodAndBeverage: "Food and beverage",
  culinaryPreferences: "Culinary preferences",
  avProduction: "AV production",
  decor: "Decor",
  entertainment: "Entertainment",
  branding: "Branding",
  logistics: "Logistics",
  staffing: "Staffing",
  budget: "Budget",
  additional: "Additional",
  av: "AV",
  foodBeverage: "Food and beverage",
  vipCount: "VIP count",
  startEndTime: "Start and end time",
  insuranceCOIs: "Insurance COIs",
};

// camelCase key to "Camel case" for people reading the lead.
const humanize = (key: string) =>
  (LABELS[key] ?? key.replace(/([A-Z])/g, " $1").toLowerCase()).replace(
    /^./,
    (c) => c.toUpperCase()
  );

const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (typeof value === "object" &&
    !Array.isArray(value) &&
    Object.values(value as Rfp).every(isEmpty));

function lines(value: unknown, depth: number): string[] {
  if (isEmpty(value)) return [];
  if (Array.isArray(value)) return [value.join(", ")];
  if (typeof value !== "object") return [String(value)];
  const indent = "  ".repeat(depth);
  return Object.entries(value as Rfp).flatMap(([key, inner]) => {
    if (isEmpty(inner)) return [];
    const body = lines(inner, depth + 1);
    const nested = typeof inner === "object" && !Array.isArray(inner);
    return nested
      ? [`${indent}${humanize(key)}:`, ...body]
      : [`${indent}${humanize(key)}: ${body[0]}`];
  });
}

// Plain text version of the RFP builder answers, empty sections left out.
export function rfpSummary(rfp: Rfp): string {
  return ["Event proposal request (RFP builder)", ...lines(rfp, 0)].join("\n");
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

// The few RFP answers the CRM and Zoho have their own fields for.
export function rfpHeadline(rfp: Rfp) {
  const info = (rfp.eventInfo ?? {}) as Rfp;
  const attendance = (rfp.attendance ?? {}) as Rfp;
  const budget = (rfp.budget ?? {}) as Rfp;
  return {
    eventName: text(info.eventName),
    eventDate: text(info.eventDates),
    eventTime: text(info.startEndTime),
    venue: text(info.preferredVenue),
    guests: text(attendance.guestCount),
    budget: text(budget.estimated),
  };
}
