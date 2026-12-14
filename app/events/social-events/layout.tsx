import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { SocialEventFAQ } from "@/data";

// Social Events is shared with clients on request only. It is left out of the
// nav, the events list and the sitemap, and search engines are told not to
// index it.
export const metadata: Metadata = {
  ...buildMetadata({
    title: "Social Event Planning & Production | MME Worldwide",
    description:
      "Weddings, Bar and Bat Mitzvahs, Sweet 16s, milestone celebrations, and private parties, planned, designed, and produced by MME Worldwide.",
    path: "/events/social-events",
  }),
  robots: { index: false, follow: false },
};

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
