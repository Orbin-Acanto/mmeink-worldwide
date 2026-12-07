import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { ConferenceEventFAQ } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Corporate Event & Conference Production | MME Worldwide",
  description: "Corporate event, conference and meeting production. General session staging, audio visual, breakout support, registration, and hybrid streaming for executive meetings and multi day conferences.",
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
