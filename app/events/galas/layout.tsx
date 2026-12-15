import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { Galasfaqs, GalasEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Gala Production Company NYC | MME Worldwide",
  description:
    "Gala production in New York for nonprofit benefits, black tie dinners, and award nights. Décor, lighting, staging, sound, and entertainment from one team.",
  path: "/events/galas",
  keywords: [
    "gala event production",
    "fundraiser event production",
    "nonprofit benefit event",
    "black tie gala planning",
    "gala decor and lighting",
    "charity gala production",
    "gala entertainment",
    "benefit dinner production",
  ],
});

export default function GalasLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Gala Production"
        description={metadata.description as string}
        path="/events/galas"
        capabilities={GalasEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={Galasfaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Galas", path: "/events/galas" },
        ]}
      />
      {children}
    </>
  );
}
