import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { ThemedEventsFAQ, ThemedEventsEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Themed & Immersive Event Production NYC | MME Worldwide",
  description:
    "Themed and immersive event production in New York. Custom scenery, props, lighting, and performers that carry one concept from the entrance to the last song.",
  path: "/events/themed-events",
  keywords: [
    "themed event production",
    "themed party planning",
    "immersive themed environment",
    "custom scenic themed event",
    "themed corporate party",
    "concept driven event design",
    "themed entrance experience",
    "themed event decor",
  ],
});

export default function EventThemedEventsPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Themed and Immersive Event Production"
        description={metadata.description as string}
        path="/events/themed-events"
        capabilities={ThemedEventsEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={ThemedEventsFAQ} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Themed Events", path: "/events/themed-events" },
        ]}
      />
      {children}
    </>
  );
}
