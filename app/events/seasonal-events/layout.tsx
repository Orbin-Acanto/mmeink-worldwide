import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { SeasonalEventsFAQ, SeasonalEventsEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Corporate Holiday Party Production NYC | MME Worldwide",
  description:
    "Corporate holiday party production in New York. Custom décor, winter sets, entertainment, and lighting, with builds that can be stored and used again.",
  path: "/events/seasonal-events",
  keywords: [
    "holiday party production",
    "corporate holiday event",
    "seasonal event decor",
    "winter wonderland event",
    "holiday decor installation",
    "annual celebration production",
    "seasonal activation",
    "company holiday party planner",
  ],
});

export default function EventSeasonalEventsPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Corporate Holiday Party and Seasonal Event Production"
        description={metadata.description as string}
        path="/events/seasonal-events"
        capabilities={SeasonalEventsEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={SeasonalEventsFAQ} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Seasonal Events", path: "/events/seasonal-events" },
        ]}
      />
      {children}
    </>
  );
}
