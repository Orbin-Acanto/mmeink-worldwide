import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothAnchors from "@/components/SmoothAnchors";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { BRAND, SITE_URL, buildMetadata } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ClickTracking from "@/components/ClickTracking";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

const HOME_TITLE = `Event Production Company NYC | ${BRAND.name}`;

export const metadata: Metadata = {
  ...buildMetadata({
    title: HOME_TITLE,
    description:
      "Event production company in NYC. MME Worldwide plans, builds, and runs corporate events, brand activations, and galas in New York and nationwide.",
    path: "/",
  }),
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s`,
  },
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name, url: SITE_URL }],
  creator: BRAND.name,
  publisher: BRAND.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <OrganizationJsonLd />
        <SmoothAnchors />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
        <ClickTracking />
      </body>
    </html>
  );
}
