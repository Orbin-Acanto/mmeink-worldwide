import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { ConferenceEventFAQ, ConferenceEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Corporate Event Production Company NYC | MME Worldwide",
  description:
    "Corporate event production in New York. Conferences, meetings, and company parties with planning, staging, AV, signage, and on site management from one team.",
  path: "/events/corporate-events",
  keywords: [
    "corporate event production",
    "conference production company",
    "corporate meeting production",
    "general session staging",
    "annual meeting production",
    "breakout room AV",
    "conference registration",
    "hybrid conference production",
    "executive meeting planning",
  ],
});

export default function CorporateEventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Corporate Event Production"
        description={metadata.description as string}
        path="/events/corporate-events"
        capabilities={ConferenceEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={ConferenceEventFAQ} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Corporate Events", path: "/events/corporate-events" },
        ]}
      />
      {children}
    </>
  );
}
