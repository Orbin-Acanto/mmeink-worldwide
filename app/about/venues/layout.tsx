import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Event Venues & Venue Production Partner | MME Worldwide",
  description:
    "MME Worldwide is a production partner for event venues in New York City, Long Island, the Hudson Valley, and Miami. See the venues and what we handle.",
  path: "/about/venues",
  keywords: [
    "event venue production partner",
    "event venues NYC",
    "Financial District event venues",
    "Long Island event venues",
    "Miami rooftop event venue",
    "venue production services",
    "event venue AV and lighting",
    "MME Worldwide venues",
  ],
});

export default function VenuesPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Venues", path: "/about/venues" },
        ]}
      />
      {children}
    </>
  );
}
