import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import {
  BreadcrumbJsonLd,
  FaqJsonLd,
  ServiceJsonLd,
} from "@/components/seo/JsonLd";
import { EntertainmentFAQ } from "@/data";
import { serviceIntros } from "@/data/serviceIntros";

export const metadata: Metadata = buildMetadata({
  title: "Casino Night & Corporate Entertainment NYC | MME Worldwide",
  description:
    "Corporate event entertainment in NYC: casino night rentals with dealers, photo booths, 360 video, arcade and carnival games, VR, and live performers.",
  path: "/services/entertainment",
  keywords: [
      "event entertainment",
      "interactive experiences events",
      "360 photo booth rental",
      "AI photo booth",
      "casino night party rental",
      "carnival games rental",
      "specialty performers",
      "aerialists and acrobats",
      "corporate team building activities",
      "virtual reality event activation"
  ],
});

export default function EntertainmentServicePageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Entertainment and Interactive Experiences"
        description={metadata.description as string}
        path="/services/entertainment"
        capabilities={serviceIntros["entertainment"].capabilities}
      />
      <FaqJsonLd faqs={EntertainmentFAQ} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Entertainment and Interactive Experiences", path: "/services/entertainment" },
        ]}
      />
      {children}
    </>
  );
}
