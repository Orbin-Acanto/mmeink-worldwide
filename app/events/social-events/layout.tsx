import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { SocialEventFAQ } from "@/data";

export const metadata: Metadata = buildMetadata({
  title: "Social Event Planning & Production | MME Worldwide",
  description:
    "Weddings, Bar and Bat Mitzvahs, Sweet 16s, milestone celebrations, and private parties, planned, designed, and produced by MME Worldwide.",
  path: "/events/social-events",
});

export default function SocialEventsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <FaqJsonLd faqs={SocialEventFAQ} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: "Social Events", path: "/events/social-events" },
        ]}
      />
      {children}
    </>
  );
}
