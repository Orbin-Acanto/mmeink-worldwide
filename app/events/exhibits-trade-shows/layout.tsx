import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { ExhibitsTradeShowsFaqs, ExhibitsTradeShowsEventTypeOfferings } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Trade Show Booth Design & Build New York | MME Worldwide",
  description:
    "Trade show booth design and fabrication in New York. Island, peninsula, and inline booths, exhibitions, and showrooms, shipped and installed nationwide.",
  path: "/events/exhibits-trade-shows",
  keywords: [
    "trade show exhibits",
    "trade show booth builder",
    "custom exhibit design",
    "island booth fabrication",
    "trade show graphics",
    "exhibit install and dismantle",
    "show services coordination",
    "trade show drayage",
    "brand exhibition design",
    "showroom design and build",
    "immersive exhibit design",
    "touring exhibition production",
    "convention booth builder NYC",
    "exhibit warehousing",
  ],
});

export default function ExhibitsTradeShowsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceJsonLd
        name="Trade Show Booth Design and Fabrication"
        description={metadata.description as string}
        path="/events/exhibits-trade-shows"
        capabilities={ExhibitsTradeShowsEventTypeOfferings.map((offering) => offering.headline)}
      />
      <FaqJsonLd faqs={ExhibitsTradeShowsFaqs} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Exhibitions & Trade Shows", path: "/events/exhibits-trade-shows" },
        ]}
      />
      {children}
    </>
  );
}
