import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { BrandActivationfaqs, BrandActivationEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Brand Activation & Experiential Marketing Agency NYC | MME",
  description:
    "Experiential marketing agency in NYC. MME Worldwide designs, fabricates, and runs brand activations, pop ups, and immersive brand experiences.",
  path: "/events/brand-activations",
  keywords: [
    "brand activation agency",
    "experiential marketing agency",
    "consumer activation",
    "pop up activation",
    "immersive brand experience",
    "guerrilla marketing activation",
    "mobile tour activation",
    "branded environment design",
  ],
});

export default function BrandActivationsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Brand Activation and Experiential Marketing"
        description={metadata.description as string}
        path="/events/brand-activations"
        capabilities={BrandActivationEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={BrandActivationfaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Brand Activations", path: "/events/brand-activations" },
        ]}
      />
      {children}
    </>
  );
}
