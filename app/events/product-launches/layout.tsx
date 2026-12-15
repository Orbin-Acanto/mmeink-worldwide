import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { ProductLaunchesFaqs, ProductLaunchesEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Product Launch Event Company NYC | MME Worldwide",
  description:
    "Product launch event production in New York. Reveal moments, custom builds, staging, and audio visual for press, influencer, and corporate launches.",
  path: "/events/product-launches",
  keywords: [
    "product launch event",
    "product reveal production",
    "launch event production company",
    "press event production",
    "product launch activation",
    "unveiling event staging",
    "product launch fabrication",
    "media launch event",
  ],
});

export default function ProductLaunchesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Product Launch Event Production"
        description={metadata.description as string}
        path="/events/product-launches"
        capabilities={ProductLaunchesEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={ProductLaunchesFaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Product Launches", path: "/events/product-launches" },
        ]}
      />
      {children}
    </>
  );
}
