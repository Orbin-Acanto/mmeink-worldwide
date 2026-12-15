import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { VirtualHyrbidfaqs, VirtualHyrbidEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Hybrid & Virtual Event Production Company | MME Worldwide",
  description:
    "Hybrid event production company in New York. Cameras, live streaming, staging, sound, and audience tools for one event that works in the room and online.",
  path: "/events/virtual-hybrid-events",
  keywords: [
    "virtual event production",
    "hybrid event production",
    "live streaming event company",
    "broadcast studio event",
    "webcast production",
    "virtual conference platform",
    "hybrid meeting AV",
    "remote presenter support",
  ],
});

export default function VirtualHybridEventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Hybrid and Virtual Event Production"
        description={metadata.description as string}
        path="/events/virtual-hybrid-events"
        capabilities={VirtualHyrbidEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={VirtualHyrbidfaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Virtual & Hybrid Events", path: "/events/virtual-hybrid-events" },
        ]}
      />
      {children}
    </>
  );
}
