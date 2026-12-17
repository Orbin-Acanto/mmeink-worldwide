import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

// Old www.mmeink.com pages and their new homes. Full map with notes: seo/launch-redirects.csv
const launchRedirects: [string, string][] = [
  ["/about-us.html",                                      "/about"],
  ["/about_us.html",                                      "/about"],
  ["/blog/about-us",                                      "/about"],
  ["/blog/brochure",                                      "/about/brochure"],
  ["/blog/demo-reel",                                     "/about/sizzle-reel"],
  ["/blog/our-clients",                                   "/work"],
  ["/clients.html",                                       "/work"],
  ["/contact-us.html",                                    "/contact"],
  ["/contact.html",                                       "/contact"],
  ["/home.html",                                          "/"],
  ["/contact_us.html",                                    "/contact"],
  ["/demo-reel.html",                                     "/about/sizzle-reel"],
  ["/demo_reel.html",                                     "/about/sizzle-reel"],
  ["/engagement.html",                                    "/events/brand-activations"],
  ["/engagement/digital-engagement.html",                 "/services/entertainment"],
  ["/engagement/experiential-marketing.html",             "/events/brand-activations"],
  ["/entertainment.html",                                 "/services/entertainment"],
  ["/entertainment/dj-performances.html",                 "/services/musical-entertainment"],
  ["/entertainment/live-music.html",                      "/services/musical-entertainment"],
  ["/entertainment/novelty-entertainment.html",           "/services/entertainment"],
  ["/entertainment/performers.html",                      "/services/specialty-entertainment"],
  ["/entertainment/speakers-celebrities.html",            "/services/musical-entertainment"],
  ["/events.html",                                        "/events"],
  ["/gallery/gallery-event-technology.html",              "/work"],
  ["/gallery/gallery-hospitality-event-management.html",  "/work"],
  ["/gallery/gallery-meetings-and-events.html",           "/work"],
  ["/gallery/gallery-rentals.html",                       "/services/rentals"],
  ["/holiday-decor-services.html",                        "/events/seasonal-events"],
  ["/holiday-event-brochure.html",                        "/events/seasonal-events"],
  ["/holiday-events.html",                                "/events/seasonal-events"],
  ["/holiday-experiences.html",                           "/events/seasonal-events"],
  // Temporarily sent to fidihospitality.com instead, see redirects() below.
  // To switch back to the venues page: uncomment this line and delete that entry.
  // ["/hospitality/our-properties.html",                 "/about/venues"],
  ["/index.html",                                         "/"],
  ["/meetings-and-events.html",                           "/events/corporate-events"],
  ["/meetings-and-events/av-staging.html",                "/services/audio-visual"],
  ["/meetings-and-events/av_staging.html",                "/services/audio-visual"],
  ["/meetings-and-events/custom-fabrication.html",        "/services/custom-fabrication"],
  ["/meetings-and-events/custom_fabrication.html",        "/services/custom-fabrication"],
  ["/meetings-and-events/event-design.html",              "/services/design-decor"],
  ["/meetings-and-events/event-lighting.html",            "/services/lighting"],
  ["/meetings-and-events/event-production.html",          "/services"],
  ["/meetings-and-events/event_design.html",              "/services/design-decor"],
  ["/meetings-and-events/floral-design.html",             "/services/design-decor"],
  ["/meetings-and-events/lighting.html",                  "/services/lighting"],
  ["/meetings-and-events/trade-show-booths.html",         "/events/exhibits-trade-shows"],
  ["/meetings-and-events/virtual-event-production.html",  "/events/virtual-hybrid-events"],
  ["/meetings_and_events.html",                           "/events/corporate-events"],
  ["/mmeink-brochure.html",                               "/about/brochure"],
  ["/rentals.html",                                       "/services/rentals"],
  ["/gallery/gallery-bar-bat-mitzvah.html",               "/events/social-events"],
  ["/gallery/gallery-milestone-celebrations.html",        "/events/social-events"],
  ["/gallery/gallery-private-events.html",                "/events/social-events"],
  ["/gallery/gallery-sweet-16.html",                      "/events/social-events"],
  ["/gallery/gallery-wedding.html",                       "/events/social-events"],
  ["/mitzvah-brochure.html",                              "/events/social-events"],
  ["/pdf/MitvahCandle.pdf",                               "/events/social-events"],
  ["/pdf/MitvahFormality.pdf",                            "/events/social-events"],
  ["/pdf/MitvahMontage.pdf",                              "/events/social-events"],
  ["/private-events.html",                                "/events/social-events"],
  ["/private-events/bar-and-bat-mitzvahs.html",           "/events/social-events"],
  ["/private-events/milestone-celebrations.html",         "/events/social-events"],
  ["/private-events/sweet-16s.html",                      "/events/social-events"],
  ["/private-events/weddings.html",                       "/events/social-events"],
  ["/private_events.html",                                "/events/social-events"],
  ["/wedding-brochure.html",                              "/events/social-events"],
  ["/weddings.html",                                      "/events/social-events"],
];

// The old website stays online here, so old links, email images and the shared lead script keep working.
const OLD_SITE = "https://old.mmeink.com";

// Redirected, not proxied: the old server sometimes answers Vercel's own servers with a bot check.
const OLD_FOLDERS = [
  // Files used by emails, by the lead forms on other company websites and by old pages
  "email", "fidi-crm", "img", "logos", "images", "css", "js", "fonts", "pdf", "mp3", "flipcss", "flipjs",
  // Old pages
  "blog", "invision", "websites", "brochure", "forms", "links", "schedules", "requestoff", "midwest", "west",
  "broadstreet", "superbowl", "foodtrucks", "FOODTRUCKS", "autolycus", "south", "rentals", "moaf", "moafredux",
  "lafine_dev", "web", "gallery", "meetings-and-events",
  "entertainment", "hospitality", "engagement", "private-events", "summer-events", "faqs",
].join("|");

const OLD_ROOT_FILES = [
  "fidi_logo.png", "48screen-gal-sm.jpg", "drive-in.v3.pdf", "close-icon.png", "swc.css", "swc.js",
  "favicon.svg", "favicon-96x96.png", "apple-touch-icon.png",
];

const nextConfig: NextConfig = {
  images: {
    // Every image is served from `public/`, so the optimiser needs no remote
    // hosts. Keeping this list empty also closes the remotePatterns denial of
    // service surface described in GHSA-9g9p-9gw9-jx7f.
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [70, 75, 80, 90],
  },
  allowedDevOrigins: ["172.31.160.1", "http://localhost:3000"],
  async redirects() {
    return [
      { source: "/events/conferences-meetings", destination: "/events/corporate-events", permanent: true },
      { source: "/events/award-dinners", destination: "/events/galas", permanent: true },
      ...launchRedirects.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Temporary (not permanent) so browsers don't remember it once it is switched back.
      // To send old venue links to /about/venues again, delete this entry and
      // uncomment the /hospitality/our-properties.html line in launchRedirects above.
      { source: "/hospitality/our-properties.html", destination: "https://www.fidihospitality.com/", permanent: false },
      { source: "/propcart/:path*", destination: "https://www.eventproprentals.com/:path*", permanent: true },
      { source: "/opencart/:path*", destination: "https://www.eventdecorrentals.com/:path*", permanent: true },
      { source: "/interactiverentals/:path*", destination: "https://www.interactiveeventrentals.com/:path*", permanent: true },
      // Old pages without a match here open on the old site. Temporary, so each one can still get a new home.
      { source: `/:folder(${OLD_FOLDERS})/:path*`, destination: `${OLD_SITE}/:folder/:path*`, permanent: false },
      ...OLD_ROOT_FILES.map((f) => ({ source: `/${f}`, destination: `${OLD_SITE}/${f}`, permanent: false })),
      { source: "/:path*/:page([^/]+\\.html)", destination: `${OLD_SITE}/:path*/:page`, permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      // Let looping clips be reused instead of downloaded again for every copy.
      {
        source: "/:path*.mp4",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      // Keep the development copy out of search; the real site is www.mmeink.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: "development.mmeink.com" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default withBotId(nextConfig);
