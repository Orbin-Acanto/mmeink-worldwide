import {
  EventDetailsImageSlider,
  GalleryImage,
  ProcessStep,
  Project,
  Step,
  WorkItem,
  ClientLogo,
  Venue,
} from "@/types";
import {
  MapPin,
  Award,
  Globe,
  TrendingUp,
  Users,
  Presentation,
  Sparkles,
  ClipboardCheck,
  Orbit,
  Theater,
  PersonStanding,
  Flame,
  Wand2,
  Music,
  Palette,
  Star,
  Dices,
  Camera,
  Handshake,
  Mic,
  Gamepad2,
  FerrisWheel,
  MonitorSmartphone,
  PartyPopper,
  Trophy,
  Disc3,
  Drum,
  Music4,
  Piano,
  Guitar,
  Heart,
  UtensilsCrossed,
} from "lucide-react";

export const navItems = [
  {
    name: "About",
    href: "/about",
    submenu: [
      { name: "About Us", href: "/about" },
      { name: "Sizzle Reel", href: "/about/sizzle-reel" },
      { name: "Digital Brochure", href: "/about/brochure" },
      { name: "Venues", href: "/about/venues" },
    ],
  },
  {
    name: "Services",
    href: "/services",
    submenu: [
      { name: "Custom Fabrication", href: "/services/custom-fabrication" },
      { name: "Printing", href: "/services/printing" },
      { name: "Audio Visual", href: "/services/audio-visual" },
      { name: "Lighting", href: "/services/lighting" },
      { name: "Staging", href: "/services/staging" },
      { name: "Design & Decor", href: "/services/design-decor" },
      { name: "Themes", href: "/services/themes" },
      { name: "Props", href: "/services/props" },
      { name: "Rentals", href: "/services/rentals" },
      {
        name: "Musical Entertainment",
        href: "/services/musical-entertainment",
      },
      { name: "Entertainment", href: "/services/entertainment" },
      {
        name: "Specialty Entertainment",
        href: "/services/specialty-entertainment",
      },
      { name: "Logistics", href: "/services/logistics" },
    ],
  },
  {
    name: "Events",
    href: "/events",
    submenu: [
      { name: "Brand Activations", href: "/events/brand-activations" },
      { name: "Product Launches", href: "/events/product-launches" },
      {
        name: "Exhibitions & Trade Shows",
        href: "/events/exhibits-trade-shows",
      },
      { name: "Corporate Events", href: "/events/corporate-events" },
      { name: "Galas", href: "/events/galas" },
      { name: "Themed Events", href: "/events/themed-events" },
      { name: "Seasonal Events", href: "/events/seasonal-events" },
      {
        name: "Virtual & Hybrid Events",
        href: "/events/virtual-hybrid-events",
      },
    ],
  },
  { name: "Our Work", href: "/work" },
];

export const workItems: WorkItem[] = [
  {
    id: 1,
    title: "Newspaper & Magazines",
    category: "Corporate Event",
    image: "/home/featured-work/work-01.png",
    href: "/work/work-details",
  },
  {
    id: 2,
    title: "Holiday Celebration",
    category: "Festive Experience",
    image: "/home/featured-work/work-02.jpg",
    href: "/work/work-details",
  },
  {
    id: 3,
    title: "Winter Wonderland",
    category: "Seasonal Installation",
    image: "/home/featured-work/work-03.jpg",
    href: "/work/work-details",
  },
  {
    id: 4,
    title: "Michelob Ultra",
    category: "Brand Activation",
    image: "/home/featured-work/work-04.jpg",
    href: "/work/work-details",
  },
];

export const stats = [
  {
    id: "projects",
    value: 113,
    label: "Total Projects Completed",
    prefix: "+",
  },
  {
    id: "experience",
    value: 30,
    label: "Years of Experience",
    prefix: "+",
  },
  {
    id: "awards",
    value: 12,
    label: "Design Awards",
    prefix: "+",
  },
];

export const servicesEventsHome = [
  {
    id: "brand-activations",
    name: "Brand Activations",
    image: "/home/services-grid/card-01.jpg",
    href: "/events/brand-activations",
  },
  {
    id: "exhibits-trade-shows",
    name: "Exhibitions & Trade Shows",
    image: "/home/services-grid/card-02.jpg",
    href: "/events/exhibits-trade-shows",
  },
  {
    id: "corporate-events",
    name: "Corporate Events",
    image: "/home/services-grid/card-03.jpg",
    href: "/events/corporate-events",
  },
  {
    id: "custom-fabrication",
    name: "Custom Fabrication",
    image: "/home/services-grid/card-04.jpeg",
    href: "/services/custom-fabrication",
  },
  {
    id: "audio-visual",
    name: "Audio Visual",
    image: "/home/services-grid/card-05.jpg",
    href: "/services/audio-visual",
  },
  {
    id: "design-decor",
    name: "Design & Decor",
    image: "/home/services-grid/card-06.jpg",
    href: "/services/design-decor",
  },
];

export const events = [
  {
    id: "brand-activations",
    name: "Brand Activations",
    image: "/events/index/cards/card-01.jpg",
    href: "/events/brand-activations",
  },
  {
    id: "product-launches",
    name: "Product Launches",
    image: "/events/index/cards/card-02.jpg",
    href: "/events/product-launches",
  },
  {
    id: "exhibitions",
    name: "Exhibitions & Trade Shows",
    image: "/events/index/cards/card-03.jpg",
    href: "/events/exhibits-trade-shows",
  },
  {
    id: "corporate-events",
    name: "Corporate Events",
    image: "/events/index/cards/card-04.jpg",
    href: "/events/corporate-events",
  },
  {
    id: "galas",
    name: "Galas",
    image: "/events/index/cards/card-06.jpg",
    href: "/events/galas",
  },
  {
    id: "themed-events",
    name: "Themed Events",
    image: "/events/index/cards/card-08.jpg",
    href: "/events/themed-events",
  },
  {
    id: "seasonal-events",
    name: "Seasonal Events",
    image: "/events/index/cards/card-09.jpg",
    href: "/events/seasonal-events",
  },
  {
    id: "virtual-hybrid-events",
    name: "Virtual & Hybrid Events",
    image: "/events/index/cards/card-10.jpg",
    href: "/events/virtual-hybrid-events",
  },
];
export const services = [
  {
    id: "custom-fabrication",
    name: "Custom Fabrication",
    image: "/services/index/cards/card-01.jpeg",
    href: "/services/custom-fabrication",
  },
  {
    id: "printing",
    name: "Printing",
    image: "/services/index/cards/card-02.jpg",
    href: "/services/printing",
  },
  {
    id: "audio-visual",
    name: "Audio Visual",
    image: "/services/index/cards/card-03.jpg",
    href: "/services/audio-visual",
  },
  {
    id: "lighting",
    name: "Lighting",
    image: "/services/index/cards/card-04.jpg",
    href: "/services/lighting",
  },
  {
    id: "staging",
    name: "Staging",
    image: "/services/index/cards/card-05.jpg",
    href: "/services/staging",
  },
  {
    id: "design-decor",
    name: "Design & Decor",
    image: "/services/index/cards/card-06.jpg",
    href: "/services/design-decor",
  },
  {
    id: "themes",
    name: "Themes",
    image: "/services/index/cards/card-07.jpg",
    href: "/services/themes",
  },
  {
    id: "props",
    name: "Props",
    image: "/services/index/cards/card-08.jpg",
    href: "/services/props",
  },
  {
    id: "rentals",
    name: "Rentals",
    image: "/services/index/cards/card-09.jpg",
    href: "/services/rentals",
  },
  {
    id: "musical-entertainment",
    name: "Musical Entertainment",
    image: "/services/index/cards/card-10.jpg",
    href: "/services/musical-entertainment",
  },
  {
    id: "entertainment",
    name: "Entertainment",
    image: "/services/index/cards/card-11.jpg",
    href: "/services/entertainment",
  },
  {
    id: "specialty-entertainment",
    name: "Specialty Entertainment",
    image: "/services/index/cards/card-12.jpg",
    href: "/services/specialty-entertainment",
  },
  {
    id: "logistics",
    name: "Logistics",
    image: "/services/index/cards/card-13.jpg",
    href: "/services/logistics",
  },
];

export const clientLogos: ClientLogo[] = [
  {
    id: "50-50-women-on-boards",
    name: "50/50 Women on Boards",
    alt: "50/50 Women on Boards logo, nonprofit advocacy organization and MME Worldwide client",
    src: "/home/client-logos/logo-01.webp",
  },
  {
    id: "asics",
    name: "ASICS",
    alt: "ASICS logo, athletic footwear and apparel brand and MME Worldwide client",
    src: "/home/client-logos/logo-02.png",
  },
  {
    id: "atandt",
    name: "AT&T",
    alt: "AT&T logo, telecommunications company and MME Worldwide client",
    src: "/home/client-logos/logo-03.png",
  },
  {
    id: "aande",
    name: "A&E",
    alt: "A&E logo, television network and MME Worldwide client",
    src: "/home/client-logos/logo-04.png",
  },
  {
    id: "the-webby-awards",
    name: "The Webby Awards",
    alt: "The Webby Awards logo, internet awards program and MME Worldwide client",
    src: "/home/client-logos/logo-05.png",
  },
  {
    id: "samsung",
    name: "Samsung",
    alt: "Samsung logo, consumer electronics company and MME Worldwide client",
    src: "/home/client-logos/logo-06.png",
  },
  {
    id: "antwerp-world-diamond-centre",
    name: "Antwerp World Diamond Centre",
    alt: "Antwerp World Diamond Centre logo, diamond industry organization and MME Worldwide client",
    src: "/home/client-logos/logo-07.png",
  },
  {
    id: "emarketer",
    name: "EMARKETER",
    alt: "EMARKETER logo, market research and business intelligence firm and MME Worldwide client",
    src: "/home/client-logos/logo-08.png",
  },
  {
    id: "adidas",
    name: "adidas",
    alt: "adidas logo, sportswear brand and MME Worldwide client",
    src: "/home/client-logos/logo-09.png",
  },
  {
    id: "gazprom",
    name: "Gazprom",
    alt: "Gazprom logo, energy company and MME Worldwide client",
    src: "/home/client-logos/logo-10.png",
  },
  {
    id: "northwell-huntington-hospital",
    name: "Northwell Huntington Hospital",
    alt: "Northwell Huntington Hospital logo, healthcare provider and MME Worldwide client",
    src: "/home/client-logos/logo-11.png",
  },
  {
    id: "james-beard-foundation",
    name: "James Beard Foundation",
    alt: "James Beard Foundation logo, culinary nonprofit organization and MME Worldwide client",
    src: "/home/client-logos/logo-12.png",
  },
  {
    id: "standard-chartered",
    name: "Standard Chartered",
    alt: "Standard Chartered logo, international bank and MME Worldwide client",
    src: "/home/client-logos/logo-13.png",
  },
  {
    id: "ibm",
    name: "IBM",
    alt: "IBM logo, technology company and MME Worldwide client",
    src: "/home/client-logos/logo-14.png",
  },
  {
    id: "ocean-drive",
    name: "Ocean Drive",
    alt: "Ocean Drive logo, lifestyle magazine and MME Worldwide client",
    src: "/home/client-logos/logo-15.png",
  },
  {
    id: "cond-nast",
    name: "Condé Nast",
    alt: "Condé Nast logo, media and publishing company and MME Worldwide client",
    src: "/home/client-logos/logo-16.png",
  },
  {
    id: "google",
    name: "Google",
    alt: "Google logo, technology company and MME Worldwide client",
    src: "/home/client-logos/logo-17.png",
  },
  {
    id: "visit-m-xico",
    name: "Visit México",
    alt: "Visit México logo, national tourism board and MME Worldwide client",
    src: "/home/client-logos/logo-18.png",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    alt: "Salesforce logo, enterprise software company and MME Worldwide client",
    src: "/home/client-logos/logo-19.png",
  },
  {
    id: "ropes-and-gray",
    name: "Ropes & Gray",
    alt: "Ropes & Gray logo, international law firm and MME Worldwide client",
    src: "/home/client-logos/logo-20.png",
  },
  {
    id: "clase-azul-m-xico",
    name: "Clase Azul México",
    alt: "Clase Azul México logo, luxury tequila brand and MME Worldwide client",
    src: "/home/client-logos/logo-21.png",
  },
  {
    id: "simpson-thacher",
    name: "Simpson Thacher",
    alt: "Simpson Thacher logo, international law firm and MME Worldwide client",
    src: "/home/client-logos/logo-22.png",
  },
  {
    id: "the-est-e-lauder-companies",
    name: "The Estée Lauder Companies",
    alt: "The Estée Lauder Companies logo, beauty and cosmetics company and MME Worldwide client",
    src: "/home/client-logos/logo-23.png",
  },
  {
    id: "michelob-ultra",
    name: "Michelob Ultra",
    alt: "Michelob Ultra logo, beer brand and MME Worldwide client",
    src: "/home/client-logos/logo-24.png",
  },
  {
    id: "rolling-rock",
    name: "Rolling Rock",
    alt: "Rolling Rock logo, beer brand and MME Worldwide client",
    src: "/home/client-logos/logo-25.png",
  },
  {
    id: "us-foods",
    name: "US Foods",
    alt: "US Foods logo, foodservice distributor and MME Worldwide client",
    src: "/home/client-logos/logo-26.png",
  },
  {
    id: "sweet-n-low",
    name: "Sweet'N Low",
    alt: "Sweet'N Low logo, consumer food brand and MME Worldwide client",
    src: "/home/client-logos/logo-27.png",
  },
  {
    id: "opentext",
    name: "OpenText",
    alt: "OpenText logo, enterprise software company and MME Worldwide client",
    src: "/home/client-logos/logo-28.png",
  },
  {
    id: "skullcandy",
    name: "Skullcandy",
    alt: "Skullcandy logo, audio products brand and MME Worldwide client",
    src: "/home/client-logos/logo-29.png",
  },
  {
    id: "tommy-hilfiger",
    name: "Tommy Hilfiger",
    alt: "Tommy Hilfiger logo, fashion brand and MME Worldwide client",
    src: "/home/client-logos/logo-30.png",
  },
  {
    id: "swiss-re",
    name: "Swiss Re",
    alt: "Swiss Re logo, reinsurance company and MME Worldwide client",
    src: "/home/client-logos/logo-31.png",
  },
  {
    id: "havas-media",
    name: "Havas Media",
    alt: "Havas Media logo, global media agency and MME Worldwide client",
    src: "/home/client-logos/logo-32.png",
  },
];

/**
 * The About page's partner wall.
 *
 * Kept separate from `clientLogos` (the home page strip) because the two walls
 * are curated for different jobs: the home strip is a short recognisable set,
 * this one is the fuller roster. The artwork is the raw brand drop with its
 * background keyed out, so every file sits on transparency and the tile behind
 * it supplies the white.
 */
export const brandPartnerLogos: ClientLogo[] = [
  {
    id: "jpmorganchase",
    name: "JPMorganChase",
    alt: "JPMorganChase logo, global financial services firm and MME Worldwide client",
    src: "/about/client-logos/jpmorganchase.png",
  },
  {
    id: "estee-lauder",
    name: "The Estée Lauder Companies",
    alt: "The Estée Lauder Companies logo, global beauty group and MME Worldwide client",
    src: "/about/client-logos/estee-lauder.png",
  },
  {
    id: "samsung",
    name: "Samsung",
    alt: "Samsung logo, consumer electronics company and MME Worldwide client",
    src: "/about/client-logos/samsung.png",
  },
  {
    id: "lenovo",
    name: "Lenovo",
    alt: "Lenovo logo, technology company and MME Worldwide client",
    src: "/about/client-logos/lenovo.png",
  },
  {
    id: "jordan",
    name: "Jordan Brand",
    alt: "Jordan Brand Jumpman logo, Nike athletic brand and MME Worldwide client",
    src: "/about/client-logos/jordan.png",
  },
  {
    id: "lebron-james",
    name: "LeBron James",
    alt: "LeBron James logo, athlete brand and MME Worldwide client",
    src: "/about/client-logos/lebron-james.png",
  },
  {
    id: "universal-television",
    name: "Universal Television",
    alt: "Universal Television logo, television studio and MME Worldwide client",
    src: "/about/client-logos/universal-television.png",
  },
  {
    id: "nyu",
    name: "New York University",
    alt: "New York University logo, university and MME Worldwide client",
    src: "/about/client-logos/nyu.png",
  },
  {
    id: "carnegie-mellon",
    name: "Carnegie Mellon University",
    alt: "Carnegie Mellon University logo, university and MME Worldwide client",
    src: "/about/client-logos/carnegie-mellon.png",
  },
  {
    id: "ropes-gray",
    name: "Ropes & Gray",
    alt: "Ropes & Gray logo, international law firm and MME Worldwide client",
    src: "/about/client-logos/ropes-gray.png",
  },
  {
    id: "arnold-porter",
    name: "Arnold & Porter",
    alt: "Arnold & Porter logo, international law firm and MME Worldwide client",
    src: "/about/client-logos/arnold-porter.png",
  },
  {
    id: "friedman-kaplan",
    name: "Friedman Kaplan",
    alt: "Friedman Kaplan logo, litigation law firm and MME Worldwide client",
    src: "/about/client-logos/friedman-kaplan.png",
  },
  {
    id: "clase-azul",
    name: "Clase Azul México",
    alt: "Clase Azul México logo, luxury tequila brand and MME Worldwide client",
    src: "/about/client-logos/clase-azul.png",
  },
  {
    id: "rhum-barbancourt",
    name: "Rhum Barbancourt",
    alt: "Rhum Barbancourt logo, Haitian rum distillery and MME Worldwide client",
    src: "/about/client-logos/rhum-barbancourt.png",
  },
  {
    id: "crillon-importers",
    name: "Crillon Importers",
    alt: "Crillon Importers logo, spirits importer and MME Worldwide client",
    src: "/about/client-logos/crillon-importers.png",
  },
  {
    id: "national",
    name: "National",
    alt: "National logo, consumer foods brand and MME Worldwide client",
    src: "/about/client-logos/national.png",
  },
  {
    id: "birthright-israel",
    name: "Taglit Birthright Israel",
    alt: "Taglit Birthright Israel logo, educational travel nonprofit and MME Worldwide client",
    src: "/about/client-logos/birthright-israel.png",
  },
  {
    id: "radial",
    name: "Radial",
    alt: "Radial logo, commerce and fulfillment company and MME Worldwide client",
    src: "/about/client-logos/radial.png",
  },
  {
    id: "civil-regime",
    name: "Civil Regime",
    alt: "Civil Regime logo, streetwear label and MME Worldwide client",
    src: "/about/client-logos/civil-regime.png",
  },
  {
    id: "rock-shrimp",
    name: "Rock Shrimp Productions",
    alt: "Rock Shrimp Productions logo, television production company and MME Worldwide client",
    src: "/about/client-logos/rock-shrimp.png",
  },
  {
    id: "money-channel",
    name: "Money Channel New York",
    alt: "Money Channel New York logo, financial media network and MME Worldwide client",
    src: "/about/client-logos/money-channel.png",
  },
  {
    id: "jcp-downtown",
    name: "JCP Downtown",
    alt: "JCP Downtown logo, downtown development partnership and MME Worldwide client",
    src: "/about/client-logos/jcp-downtown.png",
  },
  {
    id: "fpm-us",
    name: "FPM.US",
    alt: "FPM.US logo, Fellows of Politecnico di Milano association and MME Worldwide client",
    src: "/about/client-logos/fpm-us.png",
  },
];

/** Copy for the About page partner wall. */
export const brandPartners = {
  label: "Trusted by Leading Brands",
  title: "Where Iconic Brands Meet",
  titleHighlight: "Exceptional Experiences",
  intro: [
    "For more than 30 years, MME Worldwide has partnered with leading brands, corporations, agencies, and organizations to create extraordinary experiences that leave a lasting impression.",
    "From intimate executive gatherings to large-scale corporate events, brand activations, product launches, experiential environments, and custom productions, our team brings together creativity, innovation, and flawless execution.",
  ],
  pullQuote: "Our experience helps",
  pullQuoteHighlight: "create yours.",
  wallLabel: "Proud to have partnered with",
};

export const team = [
  {
    id: 1,
    name: "Denise Tardi",
    role: "President",
    bio: "Founder of MME Worldwide. For more than 30 years she has built the company around creativity, personalized service, and production capability under one roof.",
    avatar: "/about/team/denise-tardi.webp",
    linkedin: "#",
    email: "dtardi@mmeink.com",
  },
  {
    id: 2,
    name: "Michael Tardi",
    role: "Managing Partner",
    bio: "Visionary leader with 30 years of experience transforming events into unforgettable experiences.",
    avatar: "/about/team/michael-tardi.jpg",
    linkedin: "https://www.linkedin.com/in/michael-tardi-1788672a/",
    email: "mtardi@mmeink.com",
  },
  {
    id: 3,
    name: "Lauren Leuci",
    role: "Director of Events",
    bio: "Award winning designer specializing in immersive event experiences and brand activations.",
    avatar: "/about/team/lauren-leuci.webp",
    linkedin: "https://www.linkedin.com/in/lauren-leuci-a47075242/",
    email: "lleuci@mmeink.com",
  },
  {
    id: 4,
    name: "Andrew Heaton",
    role: "Director of Operations",
    bio: "Technical expert ensuring flawless execution of complex events with precision and care.",
    avatar: "/about/team/andrew-heaton.webp",
    linkedin: "#",
    email: "aheaton@mmeink.com",
  },
  {
    id: 5,
    name: "Juan Fuentes",
    role: "Director of Events & Production",
    bio: "Dedicated to building lasting partnerships and exceeding client expectations every time.",
    avatar: "/about/team/juan-fuentes.webp",
    linkedin: "#",
    email: "jfuentes@mmeink.com",
  },
  {
    id: 6,
    name: "Andrea Palacio",
    role: "Manager of Events & Production",
    bio: "Keeps events on schedule and on spec, managing production details from planning through load out.",
    avatar: "/about/team/andrea-palacio.webp",
    linkedin: "#",
    email: "apalacio@mmeink.com",
  },
  {
    id: 7,
    name: "Herberto Deleon",
    role: "Director of Creative Fabrication",
    bio: "Builds the sets, scenic, and custom pieces that turn a rendering into something guests can walk into.",
    avatar: "/about/team/herberto-deleon.webp",
    linkedin: "#",
    email: "herberto@mmeink.com",
  },
];

/* ------------------------------------------------------------------ */
/* About hero                                                          */
/* ------------------------------------------------------------------ */

/**
 * The /about header. The brief calls for a looping showcase reel cutting
 * across design, custom fabrication, printing, audio visual, lighting,
 * staging, musical entertainment, props, rentals, themes and logistics.
 *
 * `videoSrc` stays undefined until that cut is delivered. The hero falls back
 * to the still, which doubles as the video's poster frame, so the page is
 * never pointing at a file that is not there. Drop the MP4 at the path below
 * and set `videoSrc` to it and the loop takes over with no other change.
 */
export const aboutHero = {
  videoSrc: undefined as string | undefined,
  // videoSrc: "/about/hero/hero-video.mp4",
  poster: "/about/hero/hero.webp",
  posterAlt:
    "A cinematic view from behind the audience toward an illuminated stage at an MME Worldwide production",
  title: "Three Decades of Creating",
  titleHighlight: "Exceptional Experiences",
  titleTail: "for the World's Leading Brands",
  subtitle:
    "Transforming Bold Visions into Iconic Experiences, Driven by Creativity, Expertise and Three Decades of Excellence.",
};

/* ------------------------------------------------------------------ */
/* Our Journey                                                         */
/* ------------------------------------------------------------------ */

/** Section copy above the timeline on /about. */
export const ourJourney = {
  label: "Our Journey",
  title: "A Legacy of Extraordinary Experiences",
  subtitle: "Built on Passion. Defined by Excellence. Driven by Innovation.",
  intro:
    "For more than 30 years, MME Worldwide has evolved from a creative vision into a full-service event production company, delivering exceptional experiences for clients and brands across the country and around the world.",
  closing: "30+ Years of Experience. One Worldwide Creative Partner.",
};

export const timeline = [
  {
    year: "1995",
    label: "The Beginning",
    title: "A Vision Takes Shape",
    description:
      "Founded by Denise Tardi, MME began with a vision to transform the event and production industry through creativity, personalized service, and innovative production capabilities. What started in New York would become the foundation for decades of growth, creativity, and unforgettable experiences.",
    icon: <Award className="w-6 h-6" />,
    /**
     * The original Floral Park address. Left undefined until the photograph
     * lands; the card renders the caption on its own rather than pointing at
     * a file that is not there yet.
     */
    image: undefined as string | undefined,
    imageCaption: "40 Woodbine Court, Floral Park, New York" as
      | string
      | undefined,
  },
  {
    year: "2005",
    label: "Expanding Our Production Capabilities",
    title: "The Next Chapter of Growth",
    description:
      "As demand continued to grow, MME expanded its New York operations with enhanced production and warehouse capabilities. This expansion allowed our team to provide clients with a broader range of in-house creative services, event production, custom fabrication, decor, entertainment, staging, lighting, and logistical support.",
    icon: <TrendingUp className="w-6 h-6" />,
    image: undefined as string | undefined,
    imageCaption: undefined as string | undefined,
  },
  {
    year: "2015",
    label: "MME South Opens",
    title: "Expanding Our Reach",
    description:
      "MME continued its growth with the opening of MME South, establishing additional warehouse and production capabilities in South Florida. This expansion strengthened our ability to service events throughout Florida, the Caribbean, and destination markets, while providing clients with the same level of creativity, service, and execution that defined our New York operations.",
    icon: <MapPin className="w-6 h-6" />,
    image: undefined as string | undefined,
    imageCaption: undefined as string | undefined,
  },
  {
    year: "2026",
    label: "MME Worldwide",
    title: "From New York Roots to Worldwide Experiences",
    description:
      "Today, MME Worldwide has evolved into a multifaceted creative and event production company with an expanding network of production, warehouse, and operational capabilities across the East Coast, West Coast, and key destination markets. With capabilities spanning New York, Long Island, South Florida, South Carolina, Los Angeles, the Caribbean, and beyond, MME brings together creativity, production, fabrication, technology, entertainment, and logistics under one vision.",
    icon: <Globe className="w-6 h-6" />,
    image: undefined as string | undefined,
    imageCaption: undefined as string | undefined,
  },
];

/* ------------------------------------------------------------------ */
/* Founder                                                             */
/* ------------------------------------------------------------------ */

/** Denise Tardi's executive profile, between the timeline and the team grid. */
export const founder = {
  label: "Leadership",
  name: "Denise Tardi",
  role: "President",
  subtitle: "Founder & Owner | MME Worldwide",
  disciplines: [
    "Entrepreneur",
    "Executive Producer",
    "Event Production & Experiential Design Leader",
  ],
  portrait: "/about/founder/denise-tardi.webp",
  portraitAlt: "Denise Tardi, President and founder of MME Worldwide",
  profileTitle: "Executive Profile",
  profile: [
    "Denise Tardi is the Founder and Owner of MME Worldwide, an event production, creative services, entertainment, fabrication, and experiential company whose history dates to 1995.",
    "With more than three decades of experience, Denise has built MME around a vision of combining creativity, production expertise, personalized service, and innovative capabilities to deliver memorable experiences for corporate, luxury, social, nonprofit, and institutional clients.",
    "Beginning with the company's New York roots, Denise guided MME through multiple stages of expansion, from its early creative and production operations to expanded New York production capabilities, the development of MME South in Florida, and today's broader MME Worldwide platform.",
    "Under her leadership, MME has developed capabilities encompassing event production, creative design, custom fabrication, decor, entertainment, staging, lighting, audiovisual production, rentals, installation, logistics, and brand experiences.",
  ],
  pullQuote:
    "Build lasting relationships, continually innovate, and deliver every experience with creativity, passion, and excellence.",
};

export const locations = [
  {
    city: "New York",
    address: "Creative, production & client services",
    image: "/about/locations/new-york.jpg",
  },
  {
    city: "Long Island",
    address: "Production & operations support",
    image: "/about/locations/long-island.jpg",
  },
  {
    city: "South Florida",
    address: "MME South production & warehouse",
    image: "/about/locations/south-florida.jpg",
  },
  {
    city: "South Carolina",
    address: "Production & operations support",
    image: "/about/locations/south-carolina.jpg",
  },
  {
    city: "Los Angeles",
    address: "West Coast production",
    image: "/about/locations/los-angeles.jpg",
  },
  // COMMENTED OUT SINCE THE CARIBBEAN LOCATION IS NOT BEING USED
  // { 
  //   city: "Caribbean",
  //   address: "Destination event production",
  //   image: "/about/locations/caribbean.jpg",
  // },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "5050 Women on Boards Global Summit",
    venue: "48 Wall St, NYC",
    eventType: "Conference",
    category: "conference",
    image: "/work/projects/5050-women-on-boards/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "2",
    title: "Buckley School Nonprofit Events",
    venue: "The Artistry Museum",
    eventType: "Nonprofit Events",
    category: "non-profit-events",
    image: "/work/projects/buckley-school/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "3",
    title: "Builders Risk & Construction",
    venue: "48 Wall St, NYC",
    eventType: "Corporate",
    category: "Corporate Event",
    image: "/work/projects/builders-risk-and-constrution/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "4",
    title: "Carnegie Melon 30th Anniversary Celebration",
    venue: "48 Wall St, NYC",
    eventType: "conference",
    category: "conference",
    image: "/work/projects/carnegie-melon/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "5",
    title: "DTA Annual Holiday Dinner",
    venue: "60 Pine",
    eventType: "Corporate",
    category: "corporate",
    image: "/work/projects/dta/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "6",
    title: "F Suite CFO Strategy Summit",
    venue: "Hybrid Platform",
    eventType: "conference",
    category: "conference",
    image: "/work/projects/f-suite/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "7",
    title: "Friedman & Kaplan Holiday Party 2025",
    venue: "Friedman and Kaplan Office",
    eventType: "Holiday Event",
    category: "holiday-event",
    image: "/work/projects/friedman-and-kaplan/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "8",
    title: "Ikebana",
    venue: "60 Pine",
    eventType: "Conference",
    category: "conference",
    image: "/work/projects/ikebana/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "9",
    title: "International College Reunion 2025",
    venue: "60 Pine",
    eventType: "Reunion Party",
    category: "reunion-party",
    image: "/work/projects/international-college-reunion/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "10",
    title: "Maxim Growth Summit 2025",
    venue: "The Venue",
    eventType: "Corporate",
    category: "corporate",
    image: "/work/projects/maxim-group/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "11",
    title: "Morgan Stanley Gala",
    venue: "The Artistry Museum",
    eventType: "Galas",
    category: "galas",
    image: "/work/projects/morgan-stanley/cover.jpg",
    href: "/work/work-details",
  },
  {
    id: "12",
    title: "Nest+m Masquerade Gala",
    venue: "Fidi Banking Hall",
    eventType: "Galas",
    category: "galas",
    image: "/work/projects/nest-m/cover.jpg",
    href: "/work/work-details",
  },
];

/* ------------------------------------------------------------------ */
/* Per page views of the twelve client projects                        */
/* ------------------------------------------------------------------ */

/**
 * The Our Work page shows each client project at its cover crop. The three
 * showcases below show the same twelve projects at different crops, so each
 * one holds its own copy of the artwork under its own folder, and each takes a
 * different frame from the same client shoot so no two pages repeat a picture.
 *
 * Titles, venues and links stay shared, so renaming a project is still one
 * edit. The paths are written out in full rather than generated, so the link
 * and orphan checkers can verify every one of them.
 */
const withArtwork = (images: string[]) =>
  projects.map((project, index) => ({ ...project, image: images[index] }));

/** Scrolling band on the home page, headed Our Event Productions. */
export const homeMarqueeProjects = withArtwork([
  "/home/work-marquee/marquee-01.jpg",
  "/home/work-marquee/marquee-02.jpg",
  "/home/work-marquee/marquee-03.jpg",
  "/home/work-marquee/marquee-04.jpg",
  "/home/work-marquee/marquee-05.jpg",
  "/home/work-marquee/marquee-06.jpg",
  "/home/work-marquee/marquee-07.jpg",
  "/home/work-marquee/marquee-08.jpg",
  "/home/work-marquee/marquee-09.jpg",
  "/home/work-marquee/marquee-10.jpg",
  "/home/work-marquee/marquee-11.jpg",
  "/home/work-marquee/marquee-12.jpg",
]);

/** Scrolling band on the events overview page. */
export const eventsMarqueeProjects = withArtwork([
  "/events/work-marquee/marquee-01.jpg",
  "/events/work-marquee/marquee-02.jpg",
  "/events/work-marquee/marquee-03.jpg",
  "/events/work-marquee/marquee-04.jpg",
  "/events/work-marquee/marquee-05.jpg",
  "/events/work-marquee/marquee-06.jpg",
  "/events/work-marquee/marquee-07.jpg",
  "/events/work-marquee/marquee-08.jpg",
  "/events/work-marquee/marquee-09.jpg",
  "/events/work-marquee/marquee-10.jpg",
  "/events/work-marquee/marquee-11.jpg",
  "/events/work-marquee/marquee-12.jpg",
]);

/** Rotating showcase at the foot of the services overview page. */
export const servicesFeaturedProjects = withArtwork([
  "/services/featured-projects/project-01.jpg",
  "/services/featured-projects/project-02.jpg",
  "/services/featured-projects/project-03.jpg",
  "/services/featured-projects/project-04.jpg",
  "/services/featured-projects/project-05.jpg",
  "/services/featured-projects/project-06.jpg",
  "/services/featured-projects/project-07.jpg",
  "/services/featured-projects/project-08.jpg",
  "/services/featured-projects/project-09.jpg",
  "/services/featured-projects/project-10.jpg",
  "/services/featured-projects/project-11.jpg",
  "/services/featured-projects/project-12.jpg",
]);

export const steps: Step[] = [
  {
    id: "discover",
    title: "Discover",
    subtitle: "We listen and strategize",
    image: "/about/process/discover.webp",
  },
  {
    id: "design",
    title: "Design",
    subtitle: "Creative concepts that wow",
    image: "/about/process/design.webp",
  },
  {
    id: "produce",
    title: "Produce",
    subtitle: "Flawless execution",
    image: "/about/process/produce.webp",
  },
  {
    id: "deliver",
    title: "Deliver",
    subtitle: "Memorable experiences",
    image: "/about/process/deliver.png",
  },
];

export const faqs = [
  {
    question: "What services does MMEink provide?",
    answer:
      "MMEink offers comprehensive event production services including audio visual solutions, lighting design, stage production, event management, and technical support. We handle everything from corporate conferences to large scale galas.",
  },
  {
    question: "How far in advance should I book your services?",
    answer:
      "We recommend booking at least 3-6 months in advance for major events. However, we understand that some events come up quickly, and we'll do our best to accommodate shorter timelines based on availability.",
  },
  {
    question:
      "Do you provide equipment rentals only, or full event production?",
    answer:
      "We offer both! You can rent individual equipment pieces, or we can provide complete turnkey event production services including planning, setup, execution, and breakdown. Our team works with you to create a customized solution.",
  },
  {
    question:
      "What makes MMEink different from other event production companies?",
    answer:
      "With 30 years of expertise, in house capabilities, and 24/7 support, we offer unmatched reliability and quality. Our team handles every detail from concept to completion, ensuring seamless execution for your event.",
  },
  {
    question: "Do you work with events outside of New York?",
    answer:
      "Yes! While we're based in New York, we provide event production services nationwide. Our experienced team travels to deliver the same high quality service regardless of location.",
  },
  {
    question: "What is your cancellation and refund policy?",
    answer:
      "Our cancellation policy varies depending on the scope and timing of your event. We work with clients to find fair solutions. Contact us directly to discuss specific terms for your event.",
  },
];

export const homeFaqs = [
  {
    question: "What does an event production company do?",
    answer:
      "An event production company turns an event plan into the real thing. It handles design, staging, lighting, sound, video, fabrication, rentals, crew, and the run of show, then takes everything down. MME Worldwide offers all of these under one roof.",
  },
  {
    question: "What affects the cost of event production?",
    answer:
      "Scope affects the cost more than anything else: guest count, venue, event length, staging and AV, custom builds, entertainment, and crew hours. Using existing inventory and starting early both help keep it down. Send us your date, venue, and brief and we will reply with a line item budget.",
  },
  {
    question: "What is the difference between event planning and event production?",
    answer:
      "Event planning covers the schedule, budget, venue, vendors, and guest details. Event production covers what is built and run on the day: staging, lighting, sound, video, décor, and crew. MME Worldwide does both.",
  },
  {
    question: "Where does MME Worldwide produce events?",
    answer:
      "MME Worldwide is based in New York and produces events in New York City, Long Island, Miami, New Jersey, and Connecticut, as well as nationwide and worldwide.",
  },
  {
    question: "Can I hire MME Worldwide for one service only?",
    answer:
      "Yes. You can book a single service, such as printing, lighting, or furniture rental, or have one team handle the whole event.",
  },
];

export const eventsFaqs = [
  {
    question: "What types of events does MME Worldwide produce?",
    answer:
      "MME Worldwide produces brand activations, product launches, trade shows and exhibitions, corporate events and conferences, galas, themed events, holiday and seasonal events, and virtual and hybrid events.",
  },
  {
    question: "How far in advance should I book an event production company?",
    answer:
      "Allow 3 to 6 months for a gala or a major event, 8 to 12 weeks for a conference, 10 to 16 weeks for a custom trade show booth, and 4 to 6 weeks for a virtual or hybrid event. For a December holiday party, start in late summer. Shorter timelines are often possible, so ask.",
  },
  {
    question: "Does MME Worldwide plan events or only produce them?",
    answer:
      "Both. We can plan the event with you from the first site visit, or step in as the production team for an event that is already planned.",
  },
  {
    question: "Who runs the event on the day?",
    answer:
      "An MME event manager runs it on site with our crew. They call the show, manage the vendors, and supervise the load in and load out, so you have one person to speak to.",
  },
  {
    question: "Do you produce events outside New York City?",
    answer:
      "Yes. We produce events on Long Island, in Miami, and nationwide. Our team travels, and builds can be shipped from one city to the next.",
  },
];

export const aboutFaqs = [
  {
    question: "Is MMEink the same company as MME Worldwide?",
    answer:
      "Yes. MMEink, MME Ink, and MME Worldwide are the same company, an event production and experiential marketing agency founded in 1995.",
  },
  {
    question: "Who founded MME Worldwide?",
    answer:
      "Denise Tardi founded MME Worldwide in 1995. She is the owner and president.",
  },
  {
    question: "Where is MME Worldwide located?",
    answer:
      "MME Worldwide is headquartered at 140 Florida St, Farmingdale, NY 11735, on Long Island, and works across New York City, South Florida, and other markets.",
  },
];

export const contactFaqs = [
  {
    question: "What should I send to get an event production quote?",
    answer:
      "Send the date, the venue, and the brief. A guest count and any floor plans or reference images help too. We will come back with an approach, a realistic budget, and the team who would run it.",
  },
  {
    question: "How soon will MME Worldwide reply?",
    answer:
      "We reply within 24 hours. If your date is close, call 1-877-885-0705.",
  },
  {
    question: "Can you take on an event at short notice?",
    answer:
      "Often, yes. It depends on the scope and what is available on your date, so tell us the deadline first and we will tell you honestly what fits.",
  },
];

export const venuesFaqs = [
  {
    question: "Which event venues does MME Worldwide work with in New York City?",
    answer:
      "Our New York City venue partners are 48 Wall Street, 30 Wall Street, One Hanover, FiDi Mezzanine, and 60 Pine in Lower Manhattan, and The Loft, the Corporate Conference Center, and Studios in Midtown.",
  },
  {
    question: "Does MME Worldwide have venues outside New York City?",
    answer:
      "Yes. Our partners include Artistry on Long Island, The 1912 in Poughkeepsie in the Hudson Valley, and Midtown Veranda, an open air rooftop in Miami.",
  },
  {
    question: "What does venue production include?",
    answer:
      "It includes event logistics, AV, lighting, and staging. From load in through strike, our team coordinates the crew, the equipment, and the technical details.",
  },
];

export const testimonials = [
  {
    id: "1",
    name: "Hannah Young",
    quote:
      "An unforgettable wedding experience with a stunning, elegant venue, an exceptionally professional and caring team, and outstanding food and service. Every detail was handled flawlessly, bringing the couple’s vision to life and creating a truly magical day.",
  },
  {
    id: "2",
    name: "Kathleen Agaton",
    quote:
      "An outstanding end of year celebration hosted at 48 Wall Street, marked by exceptional service, professionalism, and attention to detail from start to finish. The venue is stunning, the staff attentive and gracious, and the experience created a memorable and meaningful evening that made employees feel truly appreciated. Highly recommended, with hopes to work together again.",
  },
  {
    id: "3",
    name: "Beth Gilchrist",
    quote:
      "A fantastic experience working with Michael, Lauren, and the MMEink team over the past two years. They are highly professional, responsive, creative, and a joy to collaborate with, consistently delivering outstanding events of any size. Strongly recommended, with great enthusiasm for continuing the partnership in the years ahead.",
  },
  {
    id: "4",
    name: "Robert Iodice",
    quote:
      "Michael and team are a godsend. After venue cancelled on me 2 weeks before an event for 160+ people, Michael went out of his way to make it work for us on short notice and at an extremely reasonable price. Not only that but day of he and his team were on top of EVERYTHING. Truly, they are magic. I couldn’t recommend them enough.",
  },
  {
    id: "5",
    name: "Valerie Goldstein",
    quote:
      "A truly magical Bar Mitzvah celebration at the Nassau County Museum of Art, flawlessly executed by the MMEink team. From décor and food to entertainment, every detail was perfectly planned, creating a beautiful and unforgettable event that guests described as one of the best and most fun they’ve attended.",
  },
  {
    id: "6",
    name: "Alex Price",
    quote:
      "A beautifully executed celebration of life held at the Nassau County Museum of Art, made seamless by the MMEink team’s professionalism, flexibility, and thoughtful guidance. From planning the layout, menu, and AV to flawless execution on the day of the event, every detail was handled with care, allowing the family to focus on honoring their loved one and supporting their guests. Feedback on the venue, service, food, and program was overwhelmingly positive.",
  },
];

export const featuredSlides: EventDetailsImageSlider[] = [
  {
    id: "1",
    image: "/work/project-details/slides/slide-01.png",
    alt: "Conference Setup",
  },
  {
    id: "2",
    image: "/work/project-details/slides/slide-02.png",
    alt: "Event Production",
  },
  {
    id: "3",
    image: "/work/project-details/slides/slide-03.png",
    alt: "Stage Design",
  },
  {
    id: "4",
    image: "/work/project-details/slides/slide-04.png",
    alt: "Event Decor",
  },
  {
    id: "5",
    image: "/work/project-details/slides/slide-05.png",
    alt: "Gala Setup",
  },
];

export const RelatedProject = [
  {
    id: "1",
    title: "Spotify Brand Experience",
    category: "Brand Activation",
    image: "/work/project-details/related/project-01.png",
    href: "/work/work-details",
  },
  {
    id: "2",
    title: "Tech Innovation Summit",
    category: "Corporate | Conferences",
    image: "/work/project-details/related/project-02.png",
    href: "/work/work-details",
  },
  {
    id: "3",
    title: "Fashion Week Gala",
    category: "Private Events",
    image: "/work/project-details/related/project-03.png",
    href: "/work/work-details",
  },
];

export const ProductLaunchesEventTypeOfferings = [
  {
    id: "1",
    icon: Sparkles,
    headline: "Product Reveal Events",
    description:
      "Create anticipation and excitement with impactful product reveal experiences. We design immersive environments, stage moments, and visual storytelling that highlight your product’s features and value.",
    image: "/events/product-launches/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: Users,
    headline: "Media & Influencer Launches",
    description:
      "Engage media and influencers with visually compelling launch events designed for coverage, content creation, and social sharing. Every detail is crafted to maximize exposure and brand reach.",
    image: "/events/product-launches/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Presentation,
    headline: "Corporate Product Announcements",
    description:
      "Deliver polished, professional product announcements for internal teams, partners, or clients. We manage staging, AV, and production to ensure your message is clear, confident, and impactful.",
    image: "/events/product-launches/what-we-do/offering-03.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Experiential Launch Activations",
    description:
      "Transform your launch into an interactive experience. From hands on demos to immersive brand environments, we create activations that drive engagement and lasting impressions.",
    image: "/events/product-launches/what-we-do/offering-04.jpg",
  },
];

export const ProductLaunchesCaseStudiesData = [
  {
    id: "1",
    clientName: "Adidas",
    projectTitle: "Adidas Experiential Product Launch",
    challenge:
      "Adidas needed a high impact product launch that could showcase new footwear in an immersive, on brand environment while engaging guests through interaction, movement, and visual storytelling within a temporary event space.",
    solution:
      "We transformed the venue into a fully branded experiential environment featuring custom fabrication, illuminated product displays, branded courts, interactive stations, and dynamic lighting to reinforce Adidas’ performance driven identity.",
    impact:
      "The activation delivered strong guest engagement, increased product interaction, and elevated brand visibility. Attendees spent extended time exploring the space, creating social content and leaving with a memorable hands on brand experience.",
    gallery: [
      "/events/product-launches/case-study/case-study-01.jpg",
      "/events/product-launches/case-study/case-study-02.jpg",
      "/events/product-launches/case-study/case-study-03.jpg",
      "/events/product-launches/case-study/case-study-04.jpg",
      "/events/product-launches/case-study/case-study-05.jpg",
      "/events/product-launches/case-study/case-study-06.jpg",
    ],
  },
];

export const ProductLaunchesImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/product-launches/gallery/gallery-01.jpg",
    alt: "Immersive product launch event experience",
  },
  {
    id: "2",
    src: "/events/product-launches/gallery/gallery-02.jpg",
    alt: "Branded product reveal with stage lighting",
  },
  {
    id: "3",
    src: "/events/product-launches/gallery/gallery-03.jpg",
    alt: "Corporate product launch presentation stage",
  },
  {
    id: "4",
    src: "/events/product-launches/gallery/gallery-04.jpg",
    alt: "Luxury product unveiling event setup",
  },
  {
    id: "5",
    src: "/events/product-launches/gallery/gallery-05.jpg",
    alt: "Interactive product demonstration area",
  },
  {
    id: "6",
    src: "/events/product-launches/gallery/gallery-06.jpg",
    alt: "Large scale product launch with LED screens",
  },
  {
    id: "7",
    src: "/events/product-launches/gallery/gallery-07.jpg",
    alt: "Modern product launch stage design",
  },
  {
    id: "8",
    src: "/events/product-launches/gallery/gallery-08.jpg",
    alt: "Product launch event with audience engagement",
  },
  {
    id: "9",
    src: "/events/product-launches/gallery/gallery-09.jpg",
    alt: "High impact brand reveal at product launch",
  },
  {
    id: "10",
    src: "/events/product-launches/gallery/gallery-10.jpg",
    alt: "Product launch lighting and scenic design",
  },
  {
    id: "11",
    src: "/events/product-launches/gallery/gallery-11.jpg",
    alt: "Executive product announcement event",
  },
  {
    id: "12",
    src: "/events/product-launches/gallery/gallery-12.jpg",
    alt: "Product launch event with custom branding",
  },
  {
    id: "13",
    src: "/events/product-launches/gallery/gallery-13.jpg",
    alt: "Immersive brand storytelling at product launch",
  },
  {
    id: "14",
    src: "/events/product-launches/gallery/gallery-14.jpg",
    alt: "Product launch experience with multimedia displays",
  },
  {
    id: "15",
    src: "/events/product-launches/gallery/gallery-15.jpg",
    alt: "Premium product launch environment design",
  },
  {
    id: "16",
    src: "/events/product-launches/gallery/gallery-16.jpg",
    alt: "Technology focused product launch presentation",
  },
  {
    id: "17",
    src: "/events/product-launches/gallery/gallery-17.jpg",
    alt: "Product launch event with keynote speaker",
  },
  {
    id: "18",
    src: "/events/product-launches/gallery/gallery-18.jpg",
    alt: "Branded product showcase installation",
  },
  {
    id: "19",
    src: "/events/product-launches/gallery/gallery-19.jpg",
    alt: "Product launch stage with dramatic lighting",
  },
  {
    id: "20",
    src: "/events/product-launches/gallery/gallery-20.jpg",
    alt: "Corporate product launch audience experience",
  },
  {
    id: "21",
    src: "/events/product-launches/gallery/gallery-21.jpg",
    alt: "Product launch activation with custom visuals",
  },
  {
    id: "22",
    src: "/events/product-launches/gallery/gallery-22.jpg",
    alt: "High end product reveal event production",
  },
  {
    id: "23",
    src: "/events/product-launches/gallery/gallery-23.jpg",
    alt: "Product launch environment with branded elements",
  },
  {
    id: "24",
    src: "/events/product-launches/gallery/gallery-24.jpg",
    alt: "Immersive launch event with experiential design",
  },
  {
    id: "25",
    src: "/events/product-launches/gallery/gallery-25.jpg",
    alt: "Product launch experience with lighting and staging",
  },
  {
    id: "26",
    src: "/events/product-launches/gallery/gallery-26.jpg",
    alt: "Corporate brand product launch event setup",
  },
  {
    id: "27",
    src: "/events/product-launches/gallery/gallery-27.jpg",
    alt: "Large scale product launch production and staging",
  },
];

export const ProductLaunchesFaqs = [
  {
    question: "What are some good product launch event ideas?",
    answer:
      "A staged reveal, a hands on demo area, a press and influencer preview, and a branded pop up are four formats that work well. For an Adidas launch, MME combined illuminated product displays, branded courts, and interactive stations in one space.",
  },
  {
    question: "What types of product launches do you produce?",
    answer:
      "We produce product launches across technology, consumer goods, beauty, lifestyle, and corporate sectors, delivering experiences tailored to each brand and audience.",
  },
  {
    question: "Do you handle both design and production for launches?",
    answer:
      "Yes. We manage the full product launch process including creative concepting, event design, production, audio visual, staging, and on site execution.",
  },
  {
    question: "Can product launches be customized to our brand?",
    answer:
      "Absolutely. Every launch is custom designed to align with your brand identity, messaging, and campaign goals.",
  },
  {
    question: "Do you support media and influencer focused launches?",
    answer:
      "Yes. We design launches that attract media and influencers, creating visually compelling moments that encourage coverage and social sharing.",
  },
  {
    question: "Can you manage short timelines or last minute launches?",
    answer:
      "Yes. Our in house production capabilities allow us to support accelerated timelines based on scope, availability, and technical requirements.",
  },
  {
    question: "Do you produce product launches outside of New York?",
    answer:
      "Yes. We produce product launches nationwide, delivering the same level of quality and execution regardless of location.",
  },
];
// Product Launches Event Data End

// Exhibitions & Trade Shows Event Data Start
export const ExhibitsTradeShowsEventTypeOfferings = [
  {
    id: "1",
    icon: Presentation,
    headline: "Exhibit & Exhibition Design",
    description:
      "Island, peninsula, and inline trade show booths, plus brand exhibitions and showrooms people walk through rather than past. Concept, engineering, scenic build, graphics, and lighting are developed together in our own shop.",
    image: "/events/exhibits-trade-shows/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: ClipboardCheck,
    headline: "Show Services & Compliance",
    description:
      "Booth drawings, exhibitor kits, electrical and rigging orders, drayage, and union labour coordination, all handled against the organiser's deadlines rather than yours.",
    image: "/events/exhibits-trade-shows/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Users,
    headline: "Visitor Flow & Engagement",
    description:
      "We plan the route before we build the walls. Entrance moments, demo stations, hospitality bars, and presentation theatres are laid out so visitors move at the pace the story needs and stay long enough to start a conversation.",
    image: "/events/exhibits-trade-shows/what-we-do/offering-03.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Touring & Long Run Exhibitions",
    description:
      "Exhibitions engineered to travel and to survive months of public traffic. Reusable crating, hard wearing finishes, refreshable graphics, warehousing between cities, and the same install plan in every venue.",
    image: "/events/exhibits-trade-shows/what-we-do/offering-04.jpg",
  },
];

export const ExhibitsTradeShowsCaseStudiesData = [
  {
    id: "1",
    clientName: "Formula E",
    projectTitle: "Formula E Brooklyn Experience",
    challenge:
      "Formula E required a high impact event environment that could support racing operations, sponsor visibility, and large crowds in a waterfront urban setting. The experience needed to balance safety, branding, and guest engagement while maintaining seamless flow across multiple activation zones.",
    solution:
      "We delivered a fully integrated event build featuring branded installations, modular structures, lighting, and experiential zones designed for both spectators and partners. Our team managed layout planning, on site coordination, and technical execution to ensure a cohesive and polished experience throughout the venue.",
    impact:
      "The event successfully engaged thousands of attendees while providing strong brand exposure for sponsors and partners. The environment enhanced the overall race experience, supported smooth event operations, and reinforced Formula E’s presence as a premier global motorsport brand in New York City.",
    gallery: [
      "/events/exhibits-trade-shows/case-study/case-study-01.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-02.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-03.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-04.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-05.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-06.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-07.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-08.jpg",
      "/events/exhibits-trade-shows/case-study/case-study-09.jpg",
    ],
  },
];

export const ExhibitsTradeShowsImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/exhibits-trade-shows/gallery/gallery-01.jpg",
    alt: "Custom trade show exhibit with branded booth design",
  },
  {
    id: "2",
    src: "/events/exhibits-trade-shows/gallery/gallery-02.jpg",
    alt: "Modern exhibition booth with integrated lighting and graphics",
  },
  {
    id: "3",
    src: "/events/exhibits-trade-shows/gallery/gallery-03.jpg",
    alt: "Trade show floor with large scale branded exhibits",
  },
  {
    id: "4",
    src: "/events/exhibits-trade-shows/gallery/gallery-04.jpg",
    alt: "Custom exhibit fabrication for corporate trade show",
  },
  {
    id: "5",
    src: "/events/exhibits-trade-shows/gallery/gallery-05.jpg",
    alt: "Interactive trade show booth attracting attendees",
  },
  {
    id: "7",
    src: "/events/exhibits-trade-shows/gallery/gallery-06.jpg",
    alt: "Branded trade show display with clean architectural design",
  },
  {
    id: "8",
    src: "/events/exhibits-trade-shows/gallery/gallery-07.jpg",
    alt: "Trade show exhibit showcasing product demonstrations",
  },
  {
    id: "9",
    src: "/events/exhibits-trade-shows/gallery/gallery-08.jpg",
    alt: "Exhibition hall with multiple custom built booths",
  },
  {
    id: "10",
    src: "/events/exhibits-trade-shows/gallery/gallery-09.jpg",
    alt: "High impact trade show booth with bold brand graphics",
  },
  {
    id: "11",
    src: "/events/exhibits-trade-shows/gallery/gallery-10.jpg",
    alt: "Corporate exhibit featuring interactive brand elements",
  },
  {
    id: "12",
    src: "/events/exhibits-trade-shows/gallery/gallery-11.jpg",
    alt: "Trade show booth with custom counters and signage",
  },
  {
    id: "13",
    src: "/events/exhibits-trade-shows/gallery/gallery-12.jpg",
    alt: "Exhibit space designed for attendee engagement",
  },
  {
    id: "14",
    src: "/events/exhibits-trade-shows/gallery/gallery-13.jpg",
    alt: "Large scale trade show installation with lighting design",
  },
  {
    id: "15",
    src: "/events/exhibits-trade-shows/gallery/gallery-14.jpg",
    alt: "Minimalist exhibition booth with premium finishes",
  },
  {
    id: "16",
    src: "/events/exhibits-trade-shows/gallery/gallery-15.jpg",
    alt: "Trade show display highlighting product branding",
  },
  {
    id: "17",
    src: "/events/exhibits-trade-shows/gallery/gallery-16.jpg",
    alt: "Custom trade show booth designed for networking",
  },
  {
    id: "18",
    src: "/events/exhibits-trade-shows/gallery/gallery-17.jpg",
    alt: "Exhibit booth with immersive brand experience elements",
  },
  {
    id: "19",
    src: "/events/exhibits-trade-shows/gallery/gallery-18.jpg",
    alt: "Trade show environment with coordinated booth layout",
  },
  {
    id: "20",
    src: "/events/exhibits-trade-shows/gallery/gallery-19.jpg",
    alt: "Exhibition booth featuring branded lighting and displays",
  },
  {
    id: "21",
    src: "/events/exhibits-trade-shows/gallery/gallery-20.jpg",
    alt: "Corporate trade show exhibit with custom fabrication",
  },
  {
    id: "22",
    src: "/events/exhibits-trade-shows/gallery/gallery-21.jpg",
    alt: "Trade show booth setup prior to event opening",
  },
  {
    id: "23",
    src: "/events/exhibits-trade-shows/gallery/gallery-22.jpg",
    alt: "Exhibit hall showcasing premium brand activations",
  },
  {
    id: "25",
    src: "/events/exhibits-trade-shows/gallery/gallery-23.jpg",
    alt: "Custom built exhibition booth with strong brand presence",
  },
  {
    id: "26",
    src: "/events/exhibits-trade-shows/gallery/gallery-24.jpg",
    alt: "Exhibition backwall combining scenic build, graphics, and integrated lighting",
  },

  {
    id: "27",
    src: "/events/exhibits-trade-shows/gallery/gallery-25.jpg",
    alt: "Showroom environment with custom casework and product plinths",
  },
  {
    id: "28",
    src: "/events/exhibits-trade-shows/gallery/gallery-26.jpg",
    alt: "Immersive exhibition room built around a single brand story",
  },
  {
    id: "29",
    src: "/events/exhibits-trade-shows/gallery/gallery-27.jpg",
    alt: "Visitor route laid out through a branded exhibition space",
  },
  {
    id: "30",
    src: "/events/exhibits-trade-shows/gallery/gallery-28.jpg",
    alt: "Interactive station built into an exhibition wall",
  },
  {
    id: "31",
    src: "/events/exhibits-trade-shows/gallery/gallery-29.jpg",
    alt: "Exhibition graphics printed and installed by the MME print floor",
  },
  {
    id: "32",
    src: "/events/exhibits-trade-shows/gallery/gallery-30.jpg",
    alt: "Touring exhibition components crated for the next city",
  },
  {
    id: "33",
    src: "/events/exhibits-trade-shows/gallery/gallery-31.jpg",
    alt: "Exhibition lighting picking out product displays after dark",
  },
  {
    id: "34",
    src: "/events/exhibits-trade-shows/gallery/gallery-32.jpg",
    alt: "Public brand installation built for a long run in a busy venue",
  },
  {
    id: "35",
    src: "/events/exhibits-trade-shows/gallery/gallery-33.jpg",
    alt: "Finished exhibition space photographed before opening",
  },
];

export const ExhibitsTradeShowsFaqs = [
  {
    question: "Do you design and build trade show booths in New York?",
    answer:
      "Yes. MME Worldwide designs, engineers, and builds trade show booths in New York, then ships and installs them at shows across the country. We build island, peninsula, and inline booths.",
  },
  {
    question: "What does MME Worldwide handle on an exhibit or an exhibition?",
    answer:
      "We take it from concept and storyline through design, engineering, scenic fabrication, graphics, lighting, audio visual, show services paperwork, install, and strike. Because the shop and the print floor are ours, the thing that gets built is the thing that was drawn.",
  },
  {
    question: "Do you handle union labour and drayage on the show floor?",
    answer:
      "We do. Our team coordinates general contractor orders, union labour calls, material handling, and drayage, and our supervisors stay on the floor through set up and tear down.",
  },
  {
    question: "Do you handle installation and strike?",
    answer:
      "We do. Our crews deliver, install, stay on site through opening, and strike at the end of the run, then store or dispose of the build as agreed.",
  },
  {
    question: "Can you work within a venue's rules and safety requirements?",
    answer:
      "Yes. We work to venue regulations, fire ratings, load limits, accessibility requirements, and union rules, and we supply the drawings and documentation a venue or municipality asks for before install.",
  },
  {
    question: "Can the same build travel to more than one show or city?",
    answer:
      "Yes, and it is usually the cheaper path. We engineer travelling exhibits to pack into reusable crates, warehouse them between shows, refresh graphics as the messaging changes, and follow the same install plan at every stop.",
  },
  {
    question: "How far in advance should we start?",
    answer:
      "Ten to sixteen weeks suits a custom island booth, because booth drawings, rigging approvals, and electrical orders carry show deadlines weeks before the doors open. A full exhibition is closer to three to six months. Inline and modular builds move considerably faster, so tell us the date and we will tell you honestly what fits.",
  },
];
// Exhibitions & Trade Shows Event Data End

// Brand Activation Event Data Start
export const BrandActivationEventTypeOfferings = [
  {
    id: "1",
    icon: Presentation,
    headline: "Experiential Brand Activations",
    description:
      "We design immersive brand activations that transform messaging into real world experiences. From pop ups to interactive installations, our team brings your brand story to life through thoughtful design, strategic production, and flawless execution.",
    image: "/events/brand-activations/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: Users,
    headline: "Consumer Engagement Experiences",
    description:
      "Create meaningful connections with your audience through interactive, share worthy experiences. We craft activations that invite participation, encourage social engagement, and leave a lasting impression long after the event ends.",
    image: "/events/brand-activations/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Sparkles,
    headline: "Product Launch Activations",
    description:
      "Launch your product with impact. We produce visually compelling activations that generate buzz, attract media attention, and showcase your product through immersive environments and curated brand moments.",
    image: "/events/brand-activations/what-we-do/offering-03.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Corporate Brand Experiences",
    description:
      "Elevate your brand presence with polished, high impact experiences designed for corporate audiences. From internal brand moments to large scale activations, we deliver experiences that align with your brand values and business goals.",
    image: "/events/brand-activations/what-we-do/offering-04.jpg",
  },
];

export const BrandActivationCaseStudiesData = [
  {
    id: "1",
    clientName: "OpenText",
    projectTitle: "OpenText Summit 2024",
    challenge:
      "OpenText needed a large scale brand activation that would engage a senior audience while clearly presenting key messages, maintaining strong brand visibility, and supporting multiple presentations within a refined conference environment.",
    solution:
      "We produced a fully branded summit experience featuring custom stage design, large format LED displays, integrated lighting, and cohesive brand elements that supported keynote sessions, panels, and seamless audience engagement.",
    impact:
      "The activation delivered a polished, immersive experience that elevated brand presence, enhanced audience engagement, and reinforced OpenText’s leadership position through consistent messaging and high quality production.",
    gallery: [
      "/events/brand-activations/case-study/case-study-01.jpg",
      "/events/brand-activations/case-study/case-study-02.jpg",
      "/events/brand-activations/case-study/case-study-03.jpg",
      "/events/brand-activations/case-study/case-study-04.jpg",
      "/events/brand-activations/case-study/case-study-05.jpg",
      "/events/brand-activations/case-study/case-study-06.jpg",
      "/events/brand-activations/case-study/case-study-07.jpg",
      "/events/brand-activations/case-study/case-study-08.jpg",
      "/events/brand-activations/case-study/case-study-09.jpg",
    ],
  },
];

export const BrandActivationImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/brand-activations/gallery/gallery-01.jpg",
    alt: "Immersive brand activation event experience",
  },
  {
    id: "2",
    src: "/events/brand-activations/gallery/gallery-02.jpg",
    alt: "Custom branded event environment",
  },
  {
    id: "3",
    src: "/events/brand-activations/gallery/gallery-03.jpg",
    alt: "Interactive brand showcase installation",
  },
  {
    id: "4",
    src: "/events/brand-activations/gallery/gallery-04.jpg",
    alt: "Live brand engagement experience",
  },
  {
    id: "5",
    src: "/events/brand-activations/gallery/gallery-05.jpg",
    alt: "Experiential marketing event setup",
  },
  {
    id: "6",
    src: "/events/brand-activations/gallery/gallery-06.jpg",
    alt: "Audience interaction at brand activation",
  },
  {
    id: "7",
    src: "/events/brand-activations/gallery/gallery-07.jpg",
    alt: "Creative branded pop up environment",
  },
  {
    id: "8",
    src: "/events/brand-activations/gallery/gallery-08.jpg",
    alt: "Product focused brand activation design",
  },
  {
    id: "9",
    src: "/events/brand-activations/gallery/gallery-09.jpg",
    alt: "High impact experiential brand moment",
  },
  {
    id: "10",
    src: "/events/brand-activations/gallery/gallery-10.jpg",
    alt: "Custom event branding and lighting",
  },

  {
    id: "11",
    src: "/events/brand-activations/gallery/gallery-11.jpg",
    alt: "Interactive brand storytelling experience",
  },
  {
    id: "12",
    src: "/events/brand-activations/gallery/gallery-12.jpg",
    alt: "Corporate brand activation setup",
  },
  {
    id: "13",
    src: "/events/brand-activations/gallery/gallery-13.jpg",
    alt: "Branded experiential marketing space",
  },
  {
    id: "14",
    src: "/events/brand-activations/gallery/gallery-14.jpg",
    alt: "Modern brand engagement event",
  },
  {
    id: "15",
    src: "/events/brand-activations/gallery/gallery-15.jpg",
    alt: "Immersive product launch activation",
  },
  {
    id: "16",
    src: "/events/brand-activations/gallery/gallery-16.jpg",
    alt: "Branded installation with custom decor",
  },
  {
    id: "17",
    src: "/events/brand-activations/gallery/gallery-17.jpg",
    alt: "Consumer focused brand experience",
  },
  {
    id: "18",
    src: "/events/brand-activations/gallery/gallery-18.jpg",
    alt: "Creative brand activation environment",
  },
  {
    id: "19",
    src: "/events/brand-activations/gallery/gallery-19.jpg",
    alt: "Engaging brand pop up activation",
  },
  {
    id: "20",
    src: "/events/brand-activations/gallery/gallery-20.jpg",
    alt: "Experiential brand marketing display",
  },

  {
    id: "21",
    src: "/events/brand-activations/gallery/gallery-21.jpg",
    alt: "Branded event space design",
  },
  {
    id: "22",
    src: "/events/brand-activations/gallery/gallery-22.jpg",
    alt: "Interactive brand activation booth",
  },
  {
    id: "23",
    src: "/events/brand-activations/gallery/gallery-23.jpg",
    alt: "Live audience engagement experience",
  },
  {
    id: "24",
    src: "/events/brand-activations/gallery/gallery-24.jpg",
    alt: "Custom experiential brand setup",
  },
  {
    id: "25",
    src: "/events/brand-activations/gallery/gallery-25.jpg",
    alt: "Brand driven event activation moment",
  },
  {
    id: "26",
    src: "/events/brand-activations/gallery/gallery-26.jpg",
    alt: "Immersive branded event environment",
  },
  {
    id: "27",
    src: "/events/brand-activations/gallery/gallery-27.jpg",
    alt: "High energy brand activation experience",
  },
  {
    id: "28",
    src: "/events/brand-activations/gallery/gallery-28.jpg",
    alt: "Creative experiential marketing design",
  },
  {
    id: "29",
    src: "/events/brand-activations/gallery/gallery-29.jpg",
    alt: "Custom brand engagement installation",
  },
  {
    id: "30",
    src: "/events/brand-activations/gallery/gallery-30.jpg",
    alt: "Branded interactive event experience",
  },
  {
    id: "32",
    src: "/events/brand-activations/gallery/gallery-31.jpg",
    alt: "Audience centered brand experience",
  },
  {
    id: "33",
    src: "/events/brand-activations/gallery/gallery-32.jpg",
    alt: "Branded environment with custom lighting",
  },
  {
    id: "34",
    src: "/events/brand-activations/gallery/gallery-33.jpg",
    alt: "Engaging experiential brand moment",
  },
  {
    id: "35",
    src: "/events/brand-activations/gallery/gallery-34.jpg",
    alt: "Brand activation with immersive design",
  },
  {
    id: "36",
    src: "/events/brand-activations/gallery/gallery-35.jpg",
    alt: "Creative branded pop up experience",
  },
  {
    id: "37",
    src: "/events/brand-activations/gallery/gallery-36.jpg",
    alt: "Experiential event branding execution",
  },
  {
    id: "38",
    src: "/events/brand-activations/gallery/gallery-37.jpg",
    alt: "Live brand engagement activation",
  },
  {
    id: "40",
    src: "/events/brand-activations/gallery/gallery-38.jpg",
    alt: "Branded marketing activation space",
  },

  {
    id: "41",
    src: "/events/brand-activations/gallery/gallery-39.jpg",
    alt: "Immersive brand storytelling environment",
  },
  {
    id: "42",
    src: "/events/brand-activations/gallery/gallery-40.jpg",
    alt: "Creative brand activation concept",
  },
  {
    id: "44",
    src: "/events/brand-activations/gallery/gallery-41.jpg",
    alt: "High impact brand engagement design",
  },
  {
    id: "45",
    src: "/events/brand-activations/gallery/gallery-42.jpg",
    alt: "Branded experiential event moment",
  },
  {
    id: "46",
    src: "/events/brand-activations/gallery/gallery-43.jpg",
    alt: "Interactive consumer brand activation",
  },
  {
    id: "48",
    src: "/events/brand-activations/gallery/gallery-44.jpg",
    alt: "Creative branded environment design",
  },
  {
    id: "49",
    src: "/events/brand-activations/gallery/gallery-45.jpg",
    alt: "Live experiential brand interaction",
  },
  {
    id: "50",
    src: "/events/brand-activations/gallery/gallery-46.jpg",
    alt: "Custom brand activation experience",
  },

  {
    id: "51",
    src: "/events/brand-activations/gallery/gallery-47.jpg",
    alt: "Immersive experiential brand display",
  },
  {
    id: "52",
    src: "/events/brand-activations/gallery/gallery-48.jpg",
    alt: "Branded event activation execution",
  },
  {
    id: "53",
    src: "/events/brand-activations/gallery/gallery-49.jpg",
    alt: "Audience driven brand engagement experience",
  },
  {
    id: "54",
    src: "/events/brand-activations/gallery/gallery-50.jpg",
    alt: "Signature experiential brand activation",
  },
];

export const BrandActivationfaqs = [
  {
    question: "What does an experiential marketing agency do?",
    answer:
      "An experiential marketing agency creates live experiences that let people see, touch, and use a brand, such as pop ups, demos, and interactive installations. MME designs the idea, fabricates it in house, and runs it on site.",
  },
  {
    question: "What are some brand activation examples?",
    answer:
      "Examples from our work include a Persol pop up kiosk on the Brooklyn waterfront, an outdoor tasting bar for Clase Azul, and an illuminated arch installation for Skullcandy.",
  },
  {
    question: "Do you design and build pop up shops in NYC?",
    answer:
      "Yes. We design, fabricate, and install pop up shops and retail activations in New York City, including counters, displays, signage, and lighting.",
  },
  {
    question: "What is a brand activation?",
    answer:
      "A brand activation is an experiential marketing initiative designed to engage audiences, build emotional connections, and bring your brand to life through immersive, interactive experiences.",
  },
  {
    question: "What types of brand activations do you produce?",
    answer:
      "We produce pop ups, product launches, experiential installations, trade show activations, corporate brand experiences, and custom interactive environments.",
  },
  {
    question: "Can you customize the activation to match our brand?",
    answer:
      "Yes. Every activation is fully customized to align with your brand identity, messaging, color palette, and campaign objectives while maintaining brand consistency.",
  },
  {
    question: "Do you handle both design and execution?",
    answer:
      "Absolutely. We manage the entire process from concept and design through fabrication, installation, on site management, and breakdown.",
  },
  {
    question: "Can you support short timelines or last minute activations?",
    answer:
      "Yes. While advanced planning is ideal, our in house capabilities allow us to support accelerated timelines based on scope and availability.",
  },
  {
    question: "Do you manage activations outside of New York?",
    answer:
      "Yes. We produce brand activations nationwide, delivering the same level of quality, execution, and attention to detail across all locations.",
  },
];
// Brand Activation Event Data End

// Gala Event Data Start
export const GalasEventTypeOfferings = [
  {
    id: "1",
    icon: Sparkles,
    headline: "Black Tie Galas",
    description:
      "We produce sophisticated black tie galas with thoughtful design, elevated décor, and seamless production. From lighting and staging to guest flow and ambiance, every detail is crafted to reflect elegance and prestige.",
    image: "/events/galas/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: Users,
    headline: "Fundraising & Benefit Events",
    description:
      "Our team designs and executes fundraising galas that inspire generosity while maintaining a refined guest experience. We balance storytelling, donor engagement, and production excellence to support your cause.",
    image: "/events/galas/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Presentation,
    headline: "Awards & Recognition Nights",
    description:
      "Celebrate achievements with polished award ceremonies and recognition events. We manage staging, lighting, audio visuals, and run of show to ensure a smooth, memorable evening.",
    image: "/events/galas/what-we-do/offering-03.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Private Celebrations",
    description:
      "From milestone celebrations to invitation only evenings, we create intimate yet impactful gala experiences. Our approach blends custom design with flawless execution for truly unforgettable events.",
    image: "/events/galas/what-we-do/offering-04.jpg",
  },
];

export const GalasCaseStudiesData = [
  {
    id: "1",
    clientName: "FPM (Fellows of Politecnico di Milano)",
    projectTitle: "FPM Annual Corporate Gala",
    challenge:
      "FPM required an elegant corporate gala that reflected its global academic prestige while accommodating a large guest list, formal programming, sponsor visibility, and a refined guest experience within a historic New York City venue.",
    solution:
      "We delivered a fully produced gala experience featuring custom stage design, branded LED screens, architectural lighting, elegant table layouts, and seamless AV integration to support speeches, dining, and sponsor recognition throughout the evening.",
    impact:
      "The gala achieved a polished, immersive atmosphere that elevated brand presence, enhanced guest engagement, and reinforced FPM’s institutional identity, resulting in a memorable evening that balanced sophistication, storytelling, and flawless execution.",
    gallery: [
      "/events/galas/case-study/case-study-01.jpg",
      "/events/galas/case-study/case-study-02.jpg",
      "/events/galas/case-study/case-study-03.jpg",
      "/events/galas/case-study/case-study-04.jpg",
      "/events/galas/case-study/case-study-05.jpg",
      "/events/galas/case-study/case-study-06.jpg",
      "/events/galas/case-study/case-study-07.jpg",
      "/events/galas/case-study/case-study-08.jpg",
      "/events/galas/case-study/case-study-09.jpg",
      "/events/galas/case-study/case-study-10.jpg",
      "/events/galas/case-study/case-study-11.jpg",
    ],
  },
];

export const GalasImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/galas/gallery/gallery-01.jpg",
    alt: "Elegant private gala with formal table settings and ambient lighting",
  },
  {
    id: "2",
    src: "/events/galas/gallery/gallery-02.jpg",
    alt: "Black tie gala event with dramatic lighting and décor",
  },
  {
    id: "3",
    src: "/events/galas/gallery/gallery-03.jpg",
    alt: "Luxury gala dinner setup with candlelit tables",
  },
  {
    id: "4",
    src: "/events/galas/gallery/gallery-04.jpg",
    alt: "Formal gala reception with sophisticated floral arrangements",
  },
  {
    id: "5",
    src: "/events/galas/gallery/gallery-05.jpg",
    alt: "Upscale gala event featuring elegant stage and lighting design",
  },
  {
    id: "6",
    src: "/events/galas/gallery/gallery-06.jpg",
    alt: "Grand ballroom gala with chandeliers and refined décor",
  },
  {
    id: "7",
    src: "/events/galas/gallery/gallery-07.jpg",
    alt: "Private gala celebration with immersive lighting ambiance",
  },
  {
    id: "8",
    src: "/events/galas/gallery/gallery-08.jpg",
    alt: "Luxury gala event with custom tablescapes and linens",
  },
  {
    id: "9",
    src: "/events/galas/gallery/gallery-09.jpg",
    alt: "Formal gala dinner with stage presentation and seating",
  },
  {
    id: "10",
    src: "/events/galas/gallery/gallery-10.jpg",
    alt: "Evening gala event with elegant uplighting and décor accents",
  },
  {
    id: "11",
    src: "/events/galas/gallery/gallery-11.jpg",
    alt: "High end gala reception with refined event styling",
  },
  {
    id: "12",
    src: "/events/galas/gallery/gallery-12.jpg",
    alt: "Black tie gala featuring luxurious event design",
  },
  {
    id: "13",
    src: "/events/galas/gallery/gallery-13.jpg",
    alt: "Formal gala environment with dramatic lighting effects",
  },
  {
    id: "14",
    src: "/events/galas/gallery/gallery-14.jpg",
    alt: "Elegant gala dinner showcasing premium event décor",
  },
  {
    id: "15",
    src: "/events/galas/gallery/gallery-15.jpg",
    alt: "Private gala event with polished table décor and lighting",
  },
  {
    id: "16",
    src: "/events/galas/gallery/gallery-16.jpg",
    alt: "Sophisticated gala setting designed for formal celebrations",
  },
  {
    id: "17",
    src: "/events/galas/gallery/gallery-17.jpg",
    alt: "Luxury gala night with ambient lighting and elegant finishes",
  },
  {
    id: "18",
    src: "/events/galas/gallery/gallery-18.jpg",
    alt: "Grand gala event featuring elevated décor and staging",
  },
  {
    id: "19",
    src: "/events/galas/gallery/gallery-19.jpg",
    alt: "Formal gala reception with refined lighting design",
  },
  {
    id: "20",
    src: "/events/galas/gallery/gallery-20.jpg",
    alt: "Elegant gala celebration with custom event styling",
  },
  {
    id: "21",
    src: "/events/galas/gallery/gallery-21.jpg",
    alt: "Black tie gala environment with immersive atmosphere",
  },
  {
    id: "22",
    src: "/events/galas/gallery/gallery-22.jpg",
    alt: "Luxury gala event featuring premium décor elements",
  },
  {
    id: "23",
    src: "/events/galas/gallery/gallery-23.jpg",
    alt: "Sophisticated gala setup with coordinated lighting and décor",
  },
  {
    id: "24",
    src: "/events/galas/gallery/gallery-24.jpg",
    alt: "Formal gala evening with elegant event production",
  },
  {
    id: "25",
    src: "/events/galas/gallery/gallery-25.jpg",
    alt: "Private gala celebration showcasing refined design details",
  },
  {
    id: "26",
    src: "/events/galas/gallery/gallery-26.jpg",
    alt: "Upscale gala event with dramatic ambiance lighting",
  },
  {
    id: "27",
    src: "/events/galas/gallery/gallery-27.jpg",
    alt: "Luxury gala dinner experience with polished presentation",
  },
  {
    id: "28",
    src: "/events/galas/gallery/gallery-28.jpg",
    alt: "Formal gala environment designed for high profile guests",
  },
  {
    id: "29",
    src: "/events/galas/gallery/gallery-29.jpg",
    alt: "Elegant gala reception highlighting premium décor and lighting",
  },
  {
    id: "30",
    src: "/events/galas/gallery/gallery-30.jpg",
    alt: "Sophisticated private gala with refined event styling",
  },
];

export const Galasfaqs = [
  {
    question: "What does a gala production company do?",
    answer:
      "A gala production company designs the evening and runs it: décor, lighting, sound, stage, entertainment, and the run of show. MME produces black tie dinners, nonprofit benefits, and award nights, and stays on site through breakdown.",
  },
  {
    question: "What types of galas do you produce?",
    answer:
      "We produce private, corporate, and nonprofit galas including black tie dinners, fundraising events, award ceremonies, and formal celebrations.",
  },
  {
    question: "Can you customize the design and theme of a gala?",
    answer:
      "Yes. Every gala is custom designed to reflect your vision, brand, and event objectives while maintaining a refined and elegant atmosphere.",
  },
  {
    question: "Do you provide full service gala production?",
    answer:
      "Absolutely. We manage all aspects of gala production including design, décor, lighting, audio visual, staging, entertainment coordination, and on site execution.",
  },
  {
    question: "Can you handle high profile or VIP guest events?",
    answer:
      "Yes. Our team is experienced in producing events for VIP guests, executives, and high profile attendees, ensuring discretion, professionalism, and seamless service.",
  },
  {
    question: "How far in advance should a gala be planned?",
    answer:
      "We recommend beginning planning 3 to 6 months in advance to allow time for creative development, vendor coordination, and flawless execution.",
  },
  {
    question: "Do you produce galas outside of New York City?",
    answer:
      "Yes. While we are based in New York City, we produce gala events nationwide and deliver the same level of quality and attention to detail at every location.",
  },
];
// Gala Event Data End

// Virtual and Hybrid Event Data Start
export const VirtualHyrbidEventTypeOfferings = [
  {
    id: "1",
    icon: Presentation,
    headline: "Virtual Conferences",
    description:
      "We produce fully virtual conferences that deliver clear messaging, seamless streaming, and engaging digital experiences. From keynote sessions to breakout rooms, our team manages production, platforms, and live execution.",
    image: "/events/virtual-hybrid-events/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: Users,
    headline: "Hybrid Events",
    description:
      "Connect in person and remote audiences through thoughtfully designed hybrid events. We integrate live production, streaming technology, and audience engagement tools to ensure a cohesive experience for all attendees.",
    image: "/events/virtual-hybrid-events/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Sparkles,
    headline: "Live Streaming & Broadcasts",
    description:
      "Deliver professional live streams with broadcast quality video, sound, and lighting. We support product announcements, panels, town halls, and special events with reliable streaming solutions.",
    image: "/events/virtual-hybrid-events/what-we-do/offering-03.jpeg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Digital Engagement Experiences",
    description:
      "Enhance virtual participation with interactive features such as live Q&A, polls, moderated chat, and branded digital environments designed to keep audiences engaged throughout the event.",
    image: "/events/virtual-hybrid-events/what-we-do/offering-04.jpeg",
  },
];

export const VirtualHyrbidCaseStudiesData = [
  {
    id: "1",
    clientName: "OpenText",
    projectTitle: "OpenText Summit 2024",
    challenge:
      "OpenText required a hybrid event that could connect a live executive audience with a global virtual audience while maintaining consistent branding, clear communication, and reliable technical delivery across multiple sessions and formats.",
    solution:
      "We delivered an integrated hybrid production combining live stage design, multi camera broadcasting, LED displays, and a synchronized virtual platform. In room presentations were seamlessly aligned with live streaming and interactive virtual tools.",
    impact:
      "The event successfully engaged both in person and remote audiences with consistent messaging and high production quality. Smooth session transitions and reliable streaming reinforced OpenText’s leadership and delivered a polished global experience.",
    gallery: [
      "/events/virtual-hybrid-events/case-study/case-study-01.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-02.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-03.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-04.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-05.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-06.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-07.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-08.jpg",
      "/events/virtual-hybrid-events/case-study/case-study-09.jpg",
    ],
  },
];

export const VirtualHyrbidImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/virtual-hybrid-events/gallery/gallery-01.jpeg",
    alt: "DJ booth beside a costumed superhero on a themed studio set",
  },
  {
    id: "2",
    src: "/events/virtual-hybrid-events/gallery/gallery-02.jpeg",
    alt: "Green screen studio with presenters and a camera crew",
  },
  {
    id: "3",
    src: "/events/virtual-hybrid-events/gallery/gallery-03.jpeg",
    alt: "Full ballroom watching a keynote on a large screen",
  },
  {
    id: "4",
    src: "/events/virtual-hybrid-events/gallery/gallery-04.jpeg",
    alt: "Studio camera and monitors in front of a fitness themed backdrop",
  },
  {
    id: "5",
    src: "/events/virtual-hybrid-events/gallery/gallery-05.jpeg",
    alt: "Operator running a live broadcast from a studio desk",
  },
  {
    id: "6",
    src: "/events/virtual-hybrid-events/gallery/gallery-06.jpeg",
    alt: "Underwater themed set with a live streaming control table",
  },
  {
    id: "7",
    src: "/events/virtual-hybrid-events/gallery/gallery-07.jpeg",
    alt: "Keynote speaker on an LED wall in front of a seated audience",
  },
  {
    id: "8",
    src: "/events/virtual-hybrid-events/gallery/gallery-08.jpeg",
    alt: "Camera crew filming a mermaid performer on an undersea set",
  },
  {
    id: "9",
    src: "/events/virtual-hybrid-events/gallery/gallery-09.jpeg",
    alt: "Broadcast camera covering a ballroom general session",
  },
  {
    id: "10",
    src: "/events/virtual-hybrid-events/gallery/gallery-10.jpeg",
    alt: "Small studio with a camera, lights and a whiteboard for remote presenters",
  },
  {
    id: "11",
    src: "/events/virtual-hybrid-events/gallery/gallery-11.jpeg",
    alt: "Presenter rehearsing on a studio set surrounded by cameras",
  },
  {
    id: "12",
    src: "/events/virtual-hybrid-events/gallery/gallery-12.jpeg",
    alt: "Technician running live graphics beside a costumed performer",
  },
  {
    id: "13",
    src: "/events/virtual-hybrid-events/gallery/gallery-13.jpeg",
    alt: "Two camera studio set ready for a live broadcast",
  },
  {
    id: "14",
    src: "/events/virtual-hybrid-events/gallery/gallery-14.jpeg",
    alt: "Host on set beside a screen for a virtual birthday celebration",
  },
  {
    id: "15",
    src: "/events/virtual-hybrid-events/gallery/gallery-15.jpeg",
    alt: "Presenter at a podium while an operator runs the stream",
  },
];

export const VirtualHyrbidfaqs = [
  {
    question: "What does a hybrid event production company do?",
    answer:
      "A hybrid event production company runs one event for two audiences, the guests in the room and the people watching online. MME handles the cameras, streaming, sound, lighting, and staging, plus live Q&A and polls for the remote audience.",
  },
  {
    question: "What is the difference between virtual and hybrid events?",
    answer:
      "Virtual events are hosted entirely online, while hybrid events combine an in person experience with a live virtual component. Hybrid events allow you to engage both on site and remote audiences simultaneously.",
  },
  {
    question: "What platforms do you support for virtual and hybrid events?",
    answer:
      "We support a wide range of platforms including Zoom, Microsoft Teams, Webex, Vimeo, and custom streaming solutions. Our team helps select and configure the best platform based on your event goals.",
  },
  {
    question: "Can you manage both the technical setup and live production?",
    answer:
      "Yes. We handle full production including live streaming, audio visual setup, lighting, camera operation, content playback, and real time technical support for a seamless experience.",
  },
  {
    question: "How do you ensure audience engagement for virtual attendees?",
    answer:
      "We incorporate interactive features such as live Q&A, polls, chat moderation, breakout rooms, and branded digital experiences to keep remote audiences actively engaged.",
  },
  {
    question: "Do you provide recording and post event content?",
    answer:
      "Absolutely. We offer high quality event recordings, edited highlight reels, and on demand playback options so your content continues to deliver value after the event ends.",
  },
  {
    question: "How far in advance should we plan a virtual or hybrid event?",
    answer:
      "We recommend planning at least 4 to 6 weeks in advance for complex events. However, we can accommodate shorter timelines depending on scope and technical requirements.",
  },
];
// Virtual and Hybrid Data End

// Conference Event Data Start
export const ConferenceEventTypeOfferings = [
  {
    id: "1",
    icon: Presentation,
    headline: "Conference Production",
    description:
      "As New York City’s number one choice for event production, our full service event and production team is able to assist you with all of your event needs. Our capabilities are extensive; we offer the very best in: lighting, AV & staging, musical entertainment, custom fabrication, design, and event planning services. Our in house resources make us your most valued partner when planning your next company holiday party, gala, marketing event, or milestone celebration.",
    image: "/events/corporate-events/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: Users,
    headline: "Meetings & Conferences",
    description:
      "When planning your next company meeting, summit, fundraiser, or trade show, partner with a team you can trust. With over 20 years of experience, MMEink specializes in corporate meetings and events across New York City, bringing your vision to life while staying mindful of your budget. From venue selection to event design and on site management, we create programs tailored to your needs. We look forward to collaborating on your next event.",
    image: "/events/corporate-events/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Sparkles,
    headline: "Event Planning",
    description:
      "The MMEink event production and management team is a group of experienced and dedicated individuals who dedicate themselves to making the planning and execution of your special event an exciting process. Our team will seamlessly orchestrate your corporate event or meeting from start to finish, allowing you to be involved in the exciting aspects while remaining isolated from the stresses associated with putting on an elaborate affair. From event design to development and on site coordination, we are devoted to producing an event that will exceed your every expectation.",
    image: "/events/corporate-events/what-we-do/offering-03.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Event Management",
    description:
      "MMEink provides event management services that are delivered with seamless integration and precision. With a full time team of experienced planners and on site coordinators, we ensure that your event runs smoothly from start to finish. Our team will be with you every step of the way, from the initial event design and planning, to on site registration, our team will provide you with the right choice in management to effectively plan and execute your next meeting or event.",
    image: "/events/corporate-events/what-we-do/offering-04.jpg",
  },
];

export const ConferenceCaseStudiesData = [
  {
    id: "1",
    clientName: "NYCOMS",
    projectTitle: "NYCOMS Annual Summit 2023",
    challenge:
      "NYCOMS needed a professional conference environment that supported a large audience while ensuring clear sightlines, strong audio, and smooth attendee flow within a historic venue. The event required precise technical execution without disrupting the venue’s architectural character.",
    solution:
      "We designed and delivered a fully integrated conference setup, including large format screens, optimized sound reinforcement, and dynamic stage lighting. Custom staging, scenic draping, and branded registration areas ensured clarity, cohesion, and seamless transitions throughout the program.",
    impact:
      "The conference was executed flawlessly, delivering a focused and engaging experience for speakers and attendees alike. Clear visuals, consistent audio, and smooth pacing elevated the event’s professionalism and reinforced NYCOMS’ reputation for high quality programming.",
    gallery: [
      "/events/corporate-events/case-study/case-study-01.jpg",
      "/events/corporate-events/case-study/case-study-02.jpg",
      "/events/corporate-events/case-study/case-study-03.jpg",
      "/events/corporate-events/case-study/case-study-04.jpg",
      "/events/corporate-events/case-study/case-study-05.jpg",
    ],
  },
];

export const ConferenceImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/corporate-events/gallery/gallery-01.jpg",
    alt: "Elegant table setup with floral centerpieces at a conference event",
  },
  {
    id: "2",
    src: "/events/corporate-events/gallery/gallery-02.jpg",
    alt: "Large conference crowd seated at round tables in an ornate ballroom",
  },
  {
    id: "3",
    src: "/events/corporate-events/gallery/gallery-03.jpg",
    alt: "Conference stage setup with a giant 'C' logo display and rows of chairs",
  },
  {
    id: "4",
    src: "/events/corporate-events/gallery/gallery-04.jpg",
    alt: "Conference stage with 'eMarketer attention' display screen and chairs",
  },
  {
    id: "5",
    src: "/events/corporate-events/gallery/gallery-05.jpg",
    alt: "Drive banner displays in an arched conference venue space",
  },
  {
    id: "6",
    src: "/events/corporate-events/gallery/gallery-06.jpg",
    alt: "Conference hall with bright lighting and rows of chairs facing a stage",
  },
  {
    id: "7",
    src: "/events/corporate-events/gallery/gallery-07.jpg",
    alt: "Large conference crowd watching presentations on stage with a heart logo display",
  },
  {
    id: "8",
    src: "/events/corporate-events/gallery/gallery-08.jpg",
    alt: "Elegant banquet table setup for a conference event dinner",
  },
  {
    id: "9",
    src: "/events/corporate-events/gallery/gallery-09.jpg",
    alt: "Conference stage with red carpet and 'engagement' logo display",
  },
  {
    id: "10",
    src: "/events/corporate-events/gallery/gallery-10.jpg",
    alt: "Conference setup with tables, chairs, and colorful lighting under arched ceilings",
  },
  {
    id: "11",
    src: "/events/corporate-events/gallery/gallery-11.jpg",
    alt: "Welcome sign and tables at a conference check in area",
  },
  {
    id: "12",
    src: "/events/corporate-events/gallery/gallery-12.jpg",
    alt: "Overhead view of a conference hall with round tables and a lit up stage",
  },
  {
    id: "13",
    src: "/events/corporate-events/gallery/gallery-13.jpg",
    alt: "Conference hall with arched ceilings lit up in purple and a large chandelier",
  },
  {
    id: "14",
    src: "/events/corporate-events/gallery/gallery-14.jpg",
    alt: "Close up of a 'We Are VML' display at a conference",
  },
  {
    id: "15",
    src: "/events/corporate-events/gallery/gallery-15.jpg",
    alt: "Banquet tables with candles and a stage with a ParentChild+ logo display",
  },
  {
    id: "16",
    src: "/events/corporate-events/gallery/gallery-16.jpg",
    alt: "Conference hall setup with round tables and colorful ParentChild+ branding",
  },
  {
    id: "17",
    src: "/events/corporate-events/gallery/gallery-17.jpg",
    alt: "Conference hall entryway with Success Academy branding",
  },
  {
    id: "18",
    src: "/events/corporate-events/gallery/gallery-18.jpg",
    alt: "Close up of a Success Academy logo display on stage at a conference",
  },
  {
    id: "19",
    src: "/events/corporate-events/gallery/gallery-19.jpg",
    alt: "Wide view of a large conference crowd and stage in an ornate hall",
  },
  {
    id: "20",
    src: "/events/corporate-events/gallery/gallery-20.jpg",
    alt: "Close up of an elegant table setting at a conference event",
  },
  {
    id: "21",
    src: "/events/corporate-events/gallery/gallery-21.jpg",
    alt: "Conference audience seated at round tables in a modern event space",
  },
  {
    id: "22",
    src: "/events/corporate-events/gallery/gallery-22.jpg",
    alt: "Speaker panel on stage with a giant '50' logo display in the background",
  },
  {
    id: "23",
    src: "/events/corporate-events/gallery/gallery-23.jpg",
    alt: "Conference stage setup with 'Empowering the Financial World' branding",
  },
  {
    id: "24",
    src: "/events/corporate-events/gallery/gallery-24.jpg",
    alt: "Wide view of a grand ballroom set up for a conference with rows of chairs",
  },
  {
    id: "25",
    src: "/events/corporate-events/gallery/gallery-25.jpg",
    alt: "Close up of a 'nest' branded display on stage at a conference",
  },
  {
    id: "26",
    src: "/events/corporate-events/gallery/gallery-26.jpg",
    alt: "Conference stage setup with 'Digital Disruption' text and city graphics",
  },
  {
    id: "27",
    src: "/events/corporate-events/gallery/gallery-27.jpg",
    alt: "Rows of chairs set up facing a stage in a dimly lit conference hall",
  },
  {
    id: "28",
    src: "/events/corporate-events/gallery/gallery-28.jpg",
    alt: "Conference hall with purple lighting and a stage setup for a panel discussion",
  },
  {
    id: "29",
    src: "/events/corporate-events/gallery/gallery-29.jpg",
    alt: "Crowded conference audience watching presentations on multiple screens",
  },
  {
    id: "30",
    src: "/events/corporate-events/gallery/gallery-30.jpg",
    alt: "Rows of black chairs set up in a conference space with a podium on stage",
  },
];

export const ConferenceEventFAQ = [
  {
    question: "What does a corporate event production company do?",
    answer:
      "A corporate event production company handles the creative and technical side of a business event: staging, audio visual, lighting, signage, schedule, and crew. MME also offers planning and on site management, so one team carries the event from brief to breakdown.",
  },
  {
    question: "What types of conferences do you support?",
    answer:
      "We support corporate conferences, executive meetings, annual summits, panel discussions, and multi day events across a wide range of industries.",
  },
  {
    question: "Do you manage conferences from planning to execution?",
    answer:
      "Yes. Our team provides end to end conference support including planning, logistics, production, audio visual coordination, and on site management.",
  },
  {
    question: "Can you handle large scale or multi day conferences?",
    answer:
      "Absolutely. We manage conferences of all sizes, from single day meetings to large, multi day events with complex schedules and multiple sessions.",
  },
  {
    question: "Do you provide audio visual and technical production?",
    answer:
      "Yes. We deliver full audio visual production including sound, lighting, video, staging, and technical support to ensure seamless presentations.",
  },
  {
    question: "Can conferences be customized to match our brand?",
    answer:
      "Yes. We tailor conference design, staging, signage, and attendee experience to align with your brand identity and event objectives.",
  },
  {
    question: "How far in advance should we start planning a conference?",
    answer:
      "We recommend starting conference planning 8-12 weeks in advance to allow time for venue coordination, speaker scheduling, and production planning.",
  },
];
// Conference Event Data End

// Audio Visual Service Data Start
export const AudioVisualData = {
  title: "What We Offer",
  subtitle: "Comprehensive Audio Visual Solutions",
  topRow: [
    {
      id: "1",
      title: "Stage & Set Design",
      image: "/services/audio-visual/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Stage Lighting",
      image: "/services/audio-visual/what-we-offer/images/offer-02.jpg",
      width: "md" as const,
    },
    {
      id: "3",
      title: "LED Video Walls",
      image: "/services/audio-visual/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Video Wall Displays",
      image: "/services/audio-visual/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Live Event Production",
      image: "/services/audio-visual/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Gala Screens & Sound",
      image: "/services/audio-visual/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
  ],
  bottomRow: [
    {
      id: "7",
      title: "Full Venue Production",
      image: "/services/audio-visual/what-we-offer/gifs/offer-07.mp4",
      width: "md" as const,
    },
    {
      id: "8",
      title: "Wireless Microphones",
      image: "/services/audio-visual/what-we-offer/images/offer-08.jpg",
      width: "sm" as const,
    },
    {
      id: "9",
      title: "DJ Equipment",
      image: "/services/audio-visual/what-we-offer/gifs/offer-09.mp4",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Video Production",
      image: "/services/audio-visual/what-we-offer/images/offer-10.jpg",
      width: "xl" as const,
    },
    {
      id: "11",
      title: "Stage Rigging & Install",
      image: "/services/audio-visual/what-we-offer/gifs/offer-11.mp4",
      width: "md" as const,
    },
    {
      id: "12",
      title: "Truss & Rigging",
      image: "/services/audio-visual/what-we-offer/images/offer-12.jpg",
      width: "lg" as const,
    },
  ],
};

export const AudioVisualCaseStudiesData = [
  {
    id: "1",
    clientName: "Corporate Client",
    projectTitle: "Executive Conference & Live Presentation",
    challenge:
      "The client required a reliable audio visual setup to support keynote presentations, panel discussions, and video content in a large venue with complex technical requirements.",
    solution:
      "MMEink delivered a fully integrated AV solution including professional sound reinforcement, stage lighting, projection, and on site technical management to ensure seamless execution.",
    impact:
      "The event ran smoothly with clear audio, strong visuals, and consistent production quality, allowing speakers to present confidently and attendees to stay fully engaged.",
    gallery: [
      "/services/audio-visual/case-study/case-study-01.jpg",
      "/services/audio-visual/case-study/case-study-02.jpg",
      "/services/audio-visual/case-study/case-study-03.jpg",
      "/services/audio-visual/case-study/case-study-04.jpg",
      "/services/audio-visual/case-study/case-study-05.jpg",
    ],
  },
];

export const AudioVisualImageGallery = [
  {
    id: "1",
    src: "/services/audio-visual/gallery/gallery-01.jpg",
    alt: "Professional audio visual setup with stage lighting and sound system for corporate event",
  },
  {
    id: "2",
    src: "/services/audio-visual/gallery/gallery-02.jpg",
    alt: "Live event production featuring LED screens, stage lighting, and AV control systems",
  },
  {
    id: "3",
    src: "/services/audio-visual/gallery/gallery-03.jpg",
    alt: "Conference audio visual setup with large projection screens and professional sound",
  },
  {
    id: "4",
    src: "/services/audio-visual/gallery/gallery-04.jpg",
    alt: "Stage lighting design with truss structures and color changing LED fixtures",
  },
  {
    id: "5",
    src: "/services/audio-visual/gallery/gallery-05.jpg",
    alt: "Audio visual control booth managing sound, lighting, and video for live event",
  },
  {
    id: "6",
    src: "/services/audio-visual/gallery/gallery-06.jpg",
    alt: "Corporate presentation setup with microphones, screens, and professional lighting",
  },
  {
    id: "7",
    src: "/services/audio-visual/gallery/gallery-07.jpg",
    alt: "Event stage with dynamic lighting effects and integrated video displays",
  },
  {
    id: "8",
    src: "/services/audio-visual/gallery/gallery-08.jpg",
    alt: "Live panel discussion supported by professional audio and video equipment",
  },
  {
    id: "9",
    src: "/services/audio-visual/gallery/gallery-09.jpg",
    alt: "Hybrid event production with cameras, lighting, and live streaming setup",
  },
  {
    id: "10",
    src: "/services/audio-visual/gallery/gallery-10.jpg",
    alt: "LED wall installation with synchronized lighting for branded event experience",
  },
  {
    id: "11",
    src: "/services/audio-visual/gallery/gallery-11.jpg",
    alt: "Sound system setup with speakers and mixing console for indoor event",
  },
  {
    id: "12",
    src: "/services/audio-visual/gallery/gallery-12.jpg",
    alt: "Event lighting design highlighting stage and audience areas",
  },
  {
    id: "13",
    src: "/services/audio-visual/gallery/gallery-13.jpg",
    alt: "Professional camera setup for live event recording and streaming",
  },
  {
    id: "14",
    src: "/services/audio-visual/gallery/gallery-14.jpg",
    alt: "Corporate keynote stage with projection screens and theatrical lighting",
  },
  {
    id: "15",
    src: "/services/audio-visual/gallery/gallery-15.jpg",
    alt: "Audio visual equipment setup during event rehearsal and sound check",
  },
  {
    id: "16",
    src: "/services/audio-visual/gallery/gallery-16.jpg",
    alt: "Lighting truss and rigging installation for large scale event production",
  },
  {
    id: "17",
    src: "/services/audio-visual/gallery/gallery-17.jpg",
    alt: "Event production team managing live audio and video during presentation",
  },
  {
    id: "18",
    src: "/services/audio-visual/gallery/gallery-18.jpg",
    alt: "Stage wash lighting and accent lights creating immersive event atmosphere",
  },
  {
    id: "19",
    src: "/services/audio-visual/gallery/gallery-19.jpg",
    alt: "Multi camera setup capturing speakers and audience at corporate event",
  },
  {
    id: "20",
    src: "/services/audio-visual/gallery/gallery-20.jpg",
    alt: "Complete audio visual production with lighting, sound, and video integration",
  },
];

export const AudioVisualFAQ = [
  {
    question: "Can I rent an LED video wall in NYC?",
    answer:
      "Yes. MME Worldwide rents LED video walls for events in New York City, along with projection, sound systems, and wireless microphones. We plan the wall around your venue and audience size, then our technicians install it, run it, and take it down.",
  },
  {
    question: "What affects the cost of an LED wall rental?",
    answer:
      "The size of the wall, the number of days, the venue's load in and power, and whether you need technicians and content playback. Send us the date, the venue, and the stage layout and we will price it as its own line item.",
  },
  {
    question: "What audio visual services do you provide?",
    answer:
      "We provide full service audio visual support including sound systems, lighting, video displays, staging, and technical production for corporate and social events.",
  },
  {
    question: "Do you support corporate meetings and conferences?",
    answer:
      "Yes. Our AV team supports meetings, conferences, panels, and presentations with reliable equipment and experienced technical staff.",
  },
  {
    question: "Can you handle hybrid or live streamed events?",
    answer:
      "Absolutely. We offer live streaming and hybrid event solutions, including cameras, switching, audio mixing, and virtual audience integration.",
  },
  {
    question: "Do you provide on site technical support during events?",
    answer:
      "Yes. Our technicians manage setup, rehearsals, live operation, and breakdown to ensure smooth and uninterrupted event execution.",
  },
  {
    question: "Can AV solutions be customized to the venue?",
    answer:
      "Yes. We design AV systems tailored to your venue layout, audience size, and event goals for optimal sound, visuals, and lighting.",
  },
  {
    question: "How far in advance should AV services be booked?",
    answer:
      "We recommend booking audio visual services 3 to 6 weeks in advance, especially for complex or large scale events.",
  },
];
// Audio Visual Service Data End

// Custom Fabrication Service Data Start
export const CustomFabricationData = {
  title: "What We Offer",
  subtitle: "Custom built environments, fabricated and installed end to end",
  topRow: [
    {
      id: "1",
      title: "Custom Wood Work and Finishing",
      image: "/services/custom-fabrication/what-we-offer/gifs/wood-work.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Themed Scenic Backdrops",
      image: "/services/custom-fabrication/what-we-offer/images/gallery-17.jpg",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Stage and Set Installation",
      image: "/services/custom-fabrication/what-we-offer/gifs/stage.mp4",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Custom Branded Carts",
      image:
        "/services/custom-fabrication/what-we-offer/gifs/champagne-snack.mp4",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Large Format Art Walls",
      image: "/services/custom-fabrication/what-we-offer/images/gallery-09.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Dimensional Letter Fabrication",
      image: "/services/custom-fabrication/what-we-offer/gifs/ausa.mp4",
      width: "md" as const,
    },
  ],
  bottomRow: [
    {
      id: "7",
      title: "Branded Signage and Graphics",
      image:
        "/services/custom-fabrication/what-we-offer/gifs/banana-republic.mp4",
      width: "md" as const,
    },
    {
      id: "8",
      title: "Custom Set Builds",
      image: "/services/custom-fabrication/what-we-offer/images/gallery-21.jpg",
      width: "sm" as const,
    },
    {
      id: "9",
      title: "Scenic Arches and Backdrops",
      image:
        "/services/custom-fabrication/what-we-offer/gifs/more-fabrication.mp4",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Immersive Event Environments",
      image:
        "/services/custom-fabrication/what-we-offer/gifs/texas-candy-4.mp4",
      width: "xl" as const,
    },
    {
      id: "11",
      title: "Branded Stage Environments",
      image: "/services/custom-fabrication/what-we-offer/images/gallery-24.jpg",
      width: "md" as const,
    },
    {
      id: "12",
      title: "Branded Bars and Decor",
      image:
        "/services/custom-fabrication/what-we-offer/gifs/additional-decorations.mp4",
      width: "lg" as const,
    },
  ],
};
export const CustomFabricationCaseStudiesData = [
  {
    id: "1",
    clientName: "Estée Lauder",
    projectTitle: "The Estée Edit Experiential Pop Up",
    challenge:
      "Estée Lauder needed a fully branded pop up environment to present The Estée Edit collection while engaging guests in a high traffic setting with limited space and strict brand standards.",
    solution:
      "MMEink designed and fabricated a custom modular pop up with illuminated branding, integrated screens, and bespoke product displays optimized for guest flow and hands on interaction.",
    impact:
      "The activation increased guest engagement, encouraged product interaction, and delivered a premium brand experience that supported live demos and strong social sharing.",
    gallery: [
      "/services/custom-fabrication/case-study/case-study-01.jpg",
      "/services/custom-fabrication/case-study/case-study-02.jpg",
      "/services/custom-fabrication/case-study/case-study-03.jpg",
      "/services/custom-fabrication/case-study/case-study-04.jpg",
      "/services/custom-fabrication/case-study/case-study-05.jpg",
      "/services/custom-fabrication/case-study/case-study-06.jpg",
    ],
  },
];

export const CustomFabricationImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/custom-fabrication/gallery/gallery-01.jpg",
    alt: "Mezcal Union custom wood bar wall with dimensional red lettering and vinyl record display",
  },
  {
    id: "2",
    src: "/services/custom-fabrication/gallery/gallery-02.jpg",
    alt: "Music City themed hospitality booth with custom facade, framed guitars, and marquee bar sign",
  },
  {
    id: "3",
    src: "/services/custom-fabrication/gallery/gallery-03.jpg",
    alt: "Custom die cut mixologist signage and white bar counter with gold geometric base",
  },
  {
    id: "4",
    src: "/services/custom-fabrication/gallery/gallery-04.jpg",
    alt: "Barneys New York garden activation with custom hedge archway and sculptural mannequin",
  },
  {
    id: "5",
    src: "/services/custom-fabrication/gallery/gallery-05.jpg",
    alt: "Custom arched stage backdrop panels with world map graphics and lounge seating",
  },
  {
    id: "6",
    src: "/services/custom-fabrication/gallery/gallery-06.jpg",
    alt: "Champagne wall with custom greenery panels, glassware shelving, and neon Cheers sign",
  },
  {
    id: "7",
    src: "/services/custom-fabrication/gallery/gallery-07.jpg",
    alt: "Rum Bar facade with illuminated marquee lettering on reclaimed wood arch",
  },
  {
    id: "8",
    src: "/services/custom-fabrication/gallery/gallery-08.jpg",
    alt: "Spotify Fit Check activation with LED lit mirror fitting stations and branded platform",
  },
  {
    id: "9",
    src: "/services/custom-fabrication/gallery/gallery-09.jpg",
    alt: "AICGS awards dinner with large scale custom art mural wall and illuminated base",
  },
  {
    id: "10",
    src: "/services/custom-fabrication/gallery/gallery-10.jpg",
    alt: "Gala stage design with oversized illuminated head sculptures and banquet seating",
  },
  {
    id: "11",
    src: "/services/custom-fabrication/gallery/gallery-11.jpg",
    alt: "Tented 50th celebration with floral number wall, disco balls, and custom cocktail tables",
  },
  {
    id: "12",
    src: "/services/custom-fabrication/gallery/gallery-12.jpg",
    alt: "Banana Republic and Magnolia Bakery custom green kiosk with scalloped awning and dessert display",
  },
  {
    id: "13",
    src: "/services/custom-fabrication/gallery/gallery-13.jpg",
    alt: "National Share Food Share Love trade show booth with custom shelving and seating area",
  },
  {
    id: "14",
    src: "/services/custom-fabrication/gallery/gallery-14.jpg",
    alt: "Philadelphia basketball themed photo backdrop wall with custom graphics and event lighting",
  },
  {
    id: "15",
    src: "/services/custom-fabrication/gallery/gallery-15.jpg",
    alt: "Immersive light tunnel installation with colorful strip lighting, arches, and palm trees",
  },
  {
    id: "16",
    src: "/services/custom-fabrication/gallery/gallery-16.jpg",
    alt: "The Estee Edit beauty kiosk with illuminated graphic panels and custom product display",
  },
  {
    id: "17",
    src: "/services/custom-fabrication/gallery/gallery-17.jpg",
    alt: "Havana Nights tropical scenic backdrop with custom lettering and layered foliage",
  },
  {
    id: "18",
    src: "/services/custom-fabrication/gallery/gallery-18.jpg",
    alt: "Wimbledon and Barclays branded vending cart with custom umbrella on turf activation",
  },
  {
    id: "19",
    src: "/services/custom-fabrication/gallery/gallery-19.jpg",
    alt: "Volkswagen street activation with custom market stall kiosk and vehicle display platform",
  },
  {
    id: "20",
    src: "/services/custom-fabrication/gallery/gallery-20.jpg",
    alt: "Mezcal Union mobile reclaimed wood bar with dimensional red lettering for outdoor events",
  },
  {
    id: "21",
    src: "/services/custom-fabrication/gallery/gallery-21.jpg",
    alt: "Indoor set build with custom cabin facade, teepee, campfire, and landscaped turf",
  },
  {
    id: "22",
    src: "/services/custom-fabrication/gallery/gallery-22.jpg",
    alt: "Camus cognac bar display with custom branded signage and luxury barware",
  },
  {
    id: "23",
    src: "/services/custom-fabrication/gallery/gallery-23.jpg",
    alt: "Marie Claire MC30 red kiosk in the fabrication shop before brand activation",
  },
  {
    id: "24",
    src: "/services/custom-fabrication/gallery/gallery-24.jpg",
    alt: "Womenterprise Summit stage set with custom arched backdrop panels and lounge seating",
  },
  {
    id: "25",
    src: "/services/custom-fabrication/gallery/gallery-25.jpg",
    alt: "Persol waterfront kiosk with custom directional signpost and display shelving",
  },
  {
    id: "26",
    src: "/services/custom-fabrication/gallery/gallery-26.jpg",
    alt: "Colorful custom candy wall installation with cylindrical containers for guest interaction",
  },
  {
    id: "27",
    src: "/services/custom-fabrication/gallery/gallery-27.jpg",
    alt: "Suspended sneaker display installation on acrylic shelves with truss structure",
  },
  {
    id: "28",
    src: "/services/custom-fabrication/gallery/gallery-28.jpg",
    alt: "ASICS product launch stage with custom truss platform and branded graphic panels",
  },
  {
    id: "29",
    src: "/services/custom-fabrication/gallery/gallery-29.jpg",
    alt: "Macy’s Tommy Girl retail pop up fitting room structures with custom branding",
  },
  {
    id: "30",
    src: "/services/custom-fabrication/gallery/gallery-30.jpg",
    alt: "Skullcandy tunnel entrance installation with illuminated light rays and check in kiosk",
  },
];

export const CustomFabricationFAQ = [
  {
    question: "Do you fabricate custom props in NYC?",
    answer:
      "Yes. Our shop builds custom props, scenic pieces, dimensional letters, branded bars, and kiosks for events in New York. Our print team can finish them with your artwork.",
  },
  {
    question: "What is event fabrication?",
    answer:
      "Event fabrication is the design and building of physical pieces made for an event, such as stages, booths, bars, props, and photo moments. It differs from renting because each piece is made to your size, brand, and venue.",
  },
  {
    question: "What does MMEink offer in custom fabrication?",
    answer:
      "MMEink designs and fabricates custom built environments including brand activations, pop ups, kiosks, stages, scenic backdrops, and experiential installations tailored to each client’s vision.",
  },
  {
    question: "Do you handle both design and fabrication?",
    answer:
      "Yes. We provide full service support from creative design and fabrication to logistics, installation, and on site execution.",
  },
  {
    question: "What types of events use MMEink custom fabrication?",
    answer:
      "Our custom fabrication supports corporate events, brand activations, retail pop ups, product launches, conferences, galas, and experiential marketing campaigns.",
  },
  {
    question: "Can MMEink build fully branded and immersive installations?",
    answer:
      "Absolutely. Every fabrication is customized to match your brand guidelines, including colors, materials, logos, lighting, and finishes.",
  },
  {
    question: "Do you fabricate for indoor and outdoor events?",
    answer:
      "Yes. We build custom structures for both indoor and outdoor environments using materials appropriate for durability, safety, and visual impact.",
  },
  {
    question: "How far in advance should I plan a custom fabrication project?",
    answer:
      "We recommend contacting MMEink 4-8 weeks in advance, depending on project scope and complexity.",
  },
];
// Custom Fabrication Service Data End

// Rentals Data Start
export const RentalData = {
  title: "What We Offer",
  subtitle: "Professional Event Equipment & AV Rentals",
  topRow: [
    {
      id: "1",
      title: "Casino Tables",
      image: "/services/rentals/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Stage Lighting",
      image: "/services/rentals/what-we-offer/images/offer-02.jpg",
      width: "md" as const,
    },
    {
      id: "3",
      title: "LED Video Walls",
      image: "/services/rentals/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Roulette Wheels",
      image: "/services/rentals/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Live Event Production",
      image: "/services/rentals/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Poker Tournament Setups",
      image: "/services/rentals/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
  ],
  bottomRow: [
    {
      id: "7",
      title: "Arcade Games",
      image: "/services/rentals/what-we-offer/gifs/offer-07.mp4",
      width: "md" as const,
    },
    {
      id: "8",
      title: "Wireless Microphones",
      image: "/services/rentals/what-we-offer/images/offer-08.jpg",
      width: "sm" as const,
    },
    {
      id: "9",
      title: "Giant Lawn Games",
      image: "/services/rentals/what-we-offer/gifs/offer-09.mp4",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Video Production",
      image: "/services/rentals/what-we-offer/images/offer-10.jpg",
      width: "xl" as const,
    },
    {
      id: "11",
      title: "Tents & Seating",
      image: "/services/rentals/what-we-offer/gifs/offer-11.mp4",
      width: "md" as const,
    },
    {
      id: "12",
      title: "Truss & Rigging",
      image: "/services/rentals/what-we-offer/images/offer-12.jpg",
      width: "lg" as const,
    },
  ],
};

export const RentalCaseStudiesData = [
  {
    id: "1",
    clientName: "Joan Creative Carnival",
    projectTitle: "Halloween Celebration",
    challenge:
      "Joan Creative Carnival needed a Halloween event that felt immersive and playful while remaining polished and well executed within a professional event venue in Lower Manhattan.",
    solution:
      "We provided a curated rental package including lighting, staging elements, atmospheric effects, and themed production support to transform the space while maintaining seamless setup and flow.",
    impact:
      "The event delivered a high energy Halloween experience that encouraged guest interaction and visual impact, showcasing how strategic rentals can elevate themed events within a corporate venue.",
    gallery: [
      "/services/rentals/case-study/case-study-01.jpg",
      "/services/rentals/case-study/case-study-02.jpg",
      "/services/rentals/case-study/case-study-03.jpg",
      "/services/rentals/case-study/case-study-04.jpg",
      "/services/rentals/case-study/case-study-05.jpg",
      "/services/rentals/case-study/case-study-06.jpg",
      "/services/rentals/case-study/case-study-07.jpg",
    ],
  },
];

export const RentalImageGallery = [
  {
    id: "1",
    src: "/services/rentals/gallery/gallery-01.jpg",
    alt: "Professional event audio equipment rental setup",
  },
  {
    id: "2",
    src: "/services/rentals/gallery/gallery-02.jpg",
    alt: "Stage lighting rental with truss and uplighting",
  },
  {
    id: "3",
    src: "/services/rentals/gallery/gallery-03.jpg",
    alt: "LED video wall rental for corporate events",
  },
  {
    id: "4",
    src: "/services/rentals/gallery/gallery-04.jpg",
    alt: "Projection equipment rental for live presentations",
  },
  {
    id: "5",
    src: "/services/rentals/gallery/gallery-05.jpg",
    alt: "Live event production equipment rental setup",
  },
  {
    id: "6",
    src: "/services/rentals/gallery/gallery-06.jpg",
    alt: "Concert sound system rental with speakers and mixing console",
  },
  {
    id: "7",
    src: "/services/rentals/gallery/gallery-07.jpg",
    alt: "Live streaming equipment rental for hybrid events",
  },
  {
    id: "8",
    src: "/services/rentals/gallery/gallery-08.jpg",
    alt: "Wireless microphone rental for conferences and panels",
  },
  {
    id: "9",
    src: "/services/rentals/gallery/gallery-09.jpg",
    alt: "DJ equipment rental including mixers and turntables",
  },
  {
    id: "10",
    src: "/services/rentals/gallery/gallery-10.jpg",
    alt: "Professional video production equipment rental",
  },
  {
    id: "11",
    src: "/services/rentals/gallery/gallery-11.jpg",
    alt: "Moving head light rental for dynamic stage lighting",
  },
  {
    id: "12",
    src: "/services/rentals/gallery/gallery-12.jpg",
    alt: "Truss and rigging rental for event production",
  },
  {
    id: "13",
    src: "/services/rentals/gallery/gallery-13.jpg",
    alt: "Event lighting rental with color changing LED fixtures",
  },
  {
    id: "14",
    src: "/services/rentals/gallery/gallery-14.jpg",
    alt: "Audio speaker rental for indoor and outdoor events",
  },
  {
    id: "15",
    src: "/services/rentals/gallery/gallery-15.jpg",
    alt: "Stage platform rental for live performances",
  },
  {
    id: "16",
    src: "/services/rentals/gallery/gallery-16.jpg",
    alt: "Large scale LED screen rental for event backdrops",
  },
  {
    id: "17",
    src: "/services/rentals/gallery/gallery-17.jpg",
    alt: "Lighting control console rental for event production",
  },
  {
    id: "18",
    src: "/services/rentals/gallery/gallery-18.jpg",
    alt: "Camera and broadcast equipment rental for live events",
  },
  {
    id: "19",
    src: "/services/rentals/gallery/gallery-19.jpg",
    alt: "Event power distribution and cabling rental",
  },
  {
    id: "20",
    src: "/services/rentals/gallery/gallery-20.jpg",
    alt: "Professional microphone and audio accessory rental",
  },
  {
    id: "21",
    src: "/services/rentals/gallery/gallery-21.jpg",
    alt: "Event staging and riser rental setup",
  },
  {
    id: "22",
    src: "/services/rentals/gallery/gallery-22.jpg",
    alt: "Lighting truss rental with suspended fixtures",
  },
  {
    id: "23",
    src: "/services/rentals/gallery/gallery-23.jpg",
    alt: "Portable sound system rental for small events",
  },
  {
    id: "24",
    src: "/services/rentals/gallery/gallery-24.jpg",
    alt: "Video switcher and control equipment rental",
  },
  {
    id: "25",
    src: "/services/rentals/gallery/gallery-25.jpg",
    alt: "Event lighting package rental for corporate functions",
  },
  {
    id: "26",
    src: "/services/rentals/gallery/gallery-26.jpg",
    alt: "Professional speaker stack rental for concerts",
  },
  {
    id: "27",
    src: "/services/rentals/gallery/gallery-27.jpg",
    alt: "Stage backdrop and scenic rental for events",
  },
  {
    id: "28",
    src: "/services/rentals/gallery/gallery-28.jpg",
    alt: "AV equipment rental for conferences and meetings",
  },
  {
    id: "29",
    src: "/services/rentals/gallery/gallery-29.jpg",
    alt: "Lighting and audio rental setup during event load in",
  },
  {
    id: "30",
    src: "/services/rentals/gallery/gallery-30.jpg",
    alt: "Event production rental equipment in use on site",
  },
  {
    id: "31",
    src: "/services/rentals/gallery/gallery-31.jpg",
    alt: "High quality event rental equipment prepared for setup",
  },
  {
    id: "32",
    src: "/services/rentals/gallery/gallery-32.jpg",
    alt: "Complete AV rental solution for large scale events",
  },
  {
    id: "33",
    src: "/services/rentals/gallery/gallery-33.jpg",
    alt: "Professional lighting and staging rental configuration",
  },
  {
    id: "34",
    src: "/services/rentals/gallery/gallery-34.jpg",
    alt: "Reliable event rental equipment supporting live production",
  },
];

export const RentalFAQ = [
  {
    question: "Do you rent event furniture in NYC?",
    answer:
      "Yes. We rent lounge furniture, sofas, chairs, bars, bar stools, cocktail tables, and dining tables for events in New York City. Linens, red carpets, stanchions, and backdrops can go on the same order.",
  },
  {
    question: "Do you rent casino tables and games?",
    answer:
      "Yes. We rent casino tables, roulette wheels, poker setups, arcade games, and giant lawn games. Professional dealers can be added for a full casino night.",
  },
  {
    question: "What types of equipment do you offer for rent?",
    answer:
      "We offer a wide range of professional event rentals including audio systems, lighting, LED video walls, staging, truss and rigging, DJ equipment, and live streaming solutions.",
  },
  {
    question: "Do your rentals include delivery and setup?",
    answer:
      "Yes. Our rental services can include delivery, setup, on site support, and breakdown depending on your event needs and rental package.",
  },
  {
    question: "Can I rent equipment only, without full event production?",
    answer:
      "Absolutely. We offer both equipment only rentals and full service rental packages with technical support to match your event requirements.",
  },
  {
    question: "Do you provide technical support during the event?",
    answer:
      "Yes. Our experienced technicians are available to manage setup, operation, and troubleshooting to ensure reliable performance throughout your event.",
  },
  {
    question: "How far in advance should rental equipment be booked?",
    answer:
      "We recommend booking rental equipment 2 to 4 weeks in advance, especially for larger events or high demand items.",
  },
  {
    question: "Do you offer rentals for events outside of New York?",
    answer:
      "Yes. We provide rental services both locally and nationwide, depending on equipment availability and event logistics.",
  },
];

// Rentals Data End

// Design & Decor Service Data Start
export const DesignDecorData = {
  title: "What We Offer",
  subtitle: "Comprehensive Design & Decor Solutions",
  topRow: [
    {
      id: "1",
      title: "Lounge & Celebration Decor",
      image: "/services/design-decor/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Stage Lighting",
      image: "/services/design-decor/what-we-offer/images/offer-02.jpg",
      width: "md" as const,
    },
    {
      id: "3",
      title: "LED Video Walls",
      image: "/services/design-decor/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Bar Styling",
      image: "/services/design-decor/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Live Event Production",
      image: "/services/design-decor/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Venue Transformations",
      image: "/services/design-decor/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
  ],
  bottomRow: [
    {
      id: "7",
      title: "Tablescapes",
      image: "/services/design-decor/what-we-offer/gifs/offer-07.mp4",
      width: "md" as const,
    },
    {
      id: "8",
      title: "Wireless Microphones",
      image: "/services/design-decor/what-we-offer/images/offer-08.jpg",
      width: "sm" as const,
    },
    {
      id: "9",
      title: "Themed Table Decor",
      image: "/services/design-decor/what-we-offer/gifs/offer-09.mp4",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Video Production",
      image: "/services/design-decor/what-we-offer/images/offer-10.jpg",
      width: "xl" as const,
    },
    {
      id: "11",
      title: "Tent Decor",
      image: "/services/design-decor/what-we-offer/gifs/offer-11.mp4",
      width: "md" as const,
    },
    {
      id: "12",
      title: "Truss & Rigging",
      image: "/services/design-decor/what-we-offer/images/offer-12.jpg",
      width: "lg" as const,
    },
  ],
};

export const DesignDecorCaseStudiesData = [
  {
    id: "1",
    clientName: "Friedman and Kaplan",
    projectTitle: "Corporate Halloween Celebration",
    challenge:
      "Friedman & Kaplan sought a Halloween celebration that felt festive and immersive while maintaining a refined, professional atmosphere appropriate for a corporate legal environment.",
    solution:
      "MME developed a custom Halloween design and décor concept using dramatic lighting, themed installations, and tailored styling elements that elevated the space without compromising sophistication.",
    impact:
      "The event delivered a memorable guest experience that encouraged engagement and interaction, reinforcing company culture while maintaining the firm’s polished brand identity.",
    gallery: [
      "/services/design-decor/case-study/case-study-01.jpg",
      "/services/design-decor/case-study/case-study-02.jpg",
      "/services/design-decor/case-study/case-study-03.jpg",
      "/services/design-decor/case-study/case-study-04.jpg",
      "/services/design-decor/case-study/case-study-05.jpg",
      "/services/design-decor/case-study/case-study-06.jpg",
    ],
  },
];

export const DesignDecorImageGallery = [
  {
    id: "1",
    src: "/services/design-decor/gallery/gallery-01.jpg",
    alt: "Elegant crystal candle centerpieces on modern event dining tables",
  },
  {
    id: "2",
    src: "/services/design-decor/gallery/gallery-02.jpg",
    alt: "Modern lounge furniture setup with illuminated cocktail tables",
  },
  {
    id: "3",
    src: "/services/design-decor/gallery/gallery-03.jpg",
    alt: "Themed event tablescape with custom signage and warm ambient lighting",
  },
  {
    id: "4",
    src: "/services/design-decor/gallery/gallery-04.jpg",
    alt: "Cathedral style event space with dramatic blue uplighting and banquet seating",
  },
  {
    id: "5",
    src: "/services/design-decor/gallery/gallery-05.jpg",
    alt: "Romantic wedding reception decor with floral centerpieces and soft draping",
  },
  {
    id: "6",
    src: "/services/design-decor/gallery/gallery-06.jpg",
    alt: "Winter themed lounge decor with illuminated tables and seasonal accents",
  },
  {
    id: "7",
    src: "/services/design-decor/gallery/gallery-07.jpg",
    alt: "Green hedge wall backdrop with event branding and styled seating",
  },
  {
    id: "8",
    src: "/services/design-decor/gallery/gallery-08.jpg",
    alt: "Indoor garden inspired event decor with floral installations and lighting",
  },
  {
    id: "9",
    src: "/services/design-decor/gallery/gallery-09.jpg",
    alt: "Upscale indoor cafe style seating with umbrellas and bistro tables",
  },
  {
    id: "10",
    src: "/services/design-decor/gallery/gallery-10.jpg",
    alt: "Luxury banquet setup with tall floral arrangements and chandeliers",
  },
  {
    id: "11",
    src: "/services/design-decor/gallery/gallery-11.jpg",
    alt: "Modern lounge vignette with white seating and ambient accent lighting",
  },
  {
    id: "12",
    src: "/services/design-decor/gallery/gallery-12.jpg",
    alt: "Contemporary event space with magenta lighting and modular lounge seating",
  },
  {
    id: "13",
    src: "/services/design-decor/gallery/gallery-13.jpg",
    alt: "Floral garden entrance installation with greenery and decorative archways",
  },
  {
    id: "14",
    src: "/services/design-decor/gallery/gallery-14.jpg",
    alt: "Grand ballroom reception with warm uplighting and elegant table settings",
  },
  {
    id: "15",
    src: "/services/design-decor/gallery/gallery-15.jpg",
    alt: "Modern mirrored wall installation with ambient purple event lighting",
  },
  {
    id: "16",
    src: "/services/design-decor/gallery/gallery-16.jpg",
    alt: "Stylish bar and lounge setup with hanging decor and mood lighting",
  },
  {
    id: "17",
    src: "/services/design-decor/gallery/gallery-17.jpg",
    alt: "Branded dessert display with floral accents and curated table styling",
  },
  {
    id: "18",
    src: "/services/design-decor/gallery/gallery-18.jpg",
    alt: "Tent style event decor with chandeliers, cocktail tables, and greenery",
  },
  {
    id: "19",
    src: "/services/design-decor/gallery/gallery-19.jpg",
    alt: "Long banquet table with floral runner and gold accented place settings",
  },
  {
    id: "20",
    src: "/services/design-decor/gallery/gallery-20.jpg",
    alt: "Colorful candy wall display as part of playful event decor installation",
  },
  {
    id: "21",
    src: "/services/design-decor/gallery/gallery-21.jpg",
    alt: "Custom designed event lounge with soft seating and accent lighting",
  },
  {
    id: "22",
    src: "/services/design-decor/gallery/gallery-22.jpg",
    alt: "Luxury event decor featuring layered lighting and modern furniture",
  },
  {
    id: "23",
    src: "/services/design-decor/gallery/gallery-23.jpg",
    alt: "Elegant corporate event setup with neutral tones and floral accents",
  },
  {
    id: "24",
    src: "/services/design-decor/gallery/gallery-24.jpg",
    alt: "Chic cocktail reception decor with illuminated furniture and bar styling",
  },
  {
    id: "25",
    src: "/services/design-decor/gallery/gallery-25.jpg",
    alt: "Romantic event tablescape with candles, florals, and refined linens",
  },
  {
    id: "26",
    src: "/services/design-decor/gallery/gallery-26.jpg",
    alt: "Modern event design with clean lines, ambient lighting, and lounge seating",
  },
  {
    id: "27",
    src: "/services/design-decor/gallery/gallery-27.jpg",
    alt: "Upscale indoor event decor with custom lighting and contemporary furnishings",
  },
  {
    id: "28",
    src: "/services/design-decor/gallery/gallery-28.jpg",
    alt: "Stylish social event environment with coordinated decor and lighting design",
  },
  {
    id: "29",
    src: "/services/design-decor/gallery/gallery-29.jpg",
    alt: "Premium event space styling with dramatic lighting and curated furniture",
  },
  {
    id: "30",
    src: "/services/design-decor/gallery/gallery-30.jpg",
    alt: "Sophisticated event lounge area designed for guest comfort and flow",
  },
  {
    id: "31",
    src: "/services/design-decor/gallery/gallery-31.jpg",
    alt: "Elegant evening event decor with warm lighting and refined finishes",
  },
  {
    id: "32",
    src: "/services/design-decor/gallery/gallery-32.jpg",
    alt: "Contemporary event atmosphere created through lighting and decor styling",
  },
  {
    id: "33",
    src: "/services/design-decor/gallery/gallery-33.jpg",
    alt: "High end event design featuring layered textures and ambient illumination",
  },
  {
    id: "34",
    src: "/services/design-decor/gallery/gallery-34.jpg",
    alt: "Timeless event decor setup blending modern elements with classic elegance",
  },
];

export const DesignAndDecorFAQ = [
  {
    question: "What does an event design company do?",
    answer:
      "An event design company decides how an event will look and feel, then makes it happen. MME covers the concept, mood boards, furniture, florals, lighting, draping, and installation, so one team carries the idea into the room.",
  },
  {
    question: "How is event design different from event planning?",
    answer:
      "Event design covers the look of the space. Event planning covers the schedule, budget, vendors, and guest logistics. MME does both, and you can hire us for one or the other.",
  },
  {
    question: "What does your design and décor service include?",
    answer:
      "Our design and décor services include concept development, space styling, furniture selection, lighting design, floral accents, and cohesive visual theming tailored to your event.",
  },
  {
    question: "Do you create custom décor concepts for corporate events?",
    answer:
      "Yes. We design custom décor concepts that align with corporate branding, event objectives, and venue requirements while maintaining a polished, professional aesthetic.",
  },
  {
    question: "Can you handle both small and large scale events?",
    answer:
      "Absolutely. We design and execute décor for events of all sizes, from intimate gatherings to large scale corporate celebrations and galas.",
  },
  {
    question: "Do you provide décor for different event types?",
    answer:
      "Yes. Our design and décor services support corporate events, social celebrations, weddings, brand activations, and seasonal or themed events.",
  },
  {
    question: "How early should we start planning event décor?",
    answer:
      "We recommend beginning décor planning 4 to 6 weeks in advance to allow time for concept development, customization, and seamless execution.",
  },
  {
    question: "Can your team work within an existing venue or theme?",
    answer:
      "Yes. We collaborate closely with clients and venues to enhance existing spaces or themes while ensuring a cohesive and elevated final design.",
  },
];
// Design & Decor Service Data End

// Logistics Service Data Start
export const LogisticsData = {
  title: "What We Offer",
  subtitle: "End to End Event Logistics & Operations",
  topRow: [
    {
      id: "1",
      title: "Venue Sourcing & Coordination",
      image: "/services/logistics/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Load In & Load Out Management",
      image: "/services/logistics/what-we-offer/gifs/offer-02.mp4",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Event Staffing & Crew",
      image: "/services/logistics/what-we-offer/gifs/offer-03.mp4",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Transportation & Freight",
      image: "/services/logistics/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Permitting & Compliance",
      image: "/services/logistics/what-we-offer/gifs/offer-05.mp4",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Venue Setup & Breakdown",
      image: "/services/logistics/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
  ],
  bottomRow: [
    {
      id: "7",
      title: "On Site Production Management",
      image: "/services/logistics/what-we-offer/gifs/offer-07.mp4",
      width: "md" as const,
    },
    {
      id: "8",
      title: "Timeline & Run of Show",
      image: "/services/logistics/what-we-offer/gifs/offer-08.mp4",
      width: "sm" as const,
    },
    {
      id: "9",
      title: "Warehouse & Storage",
      image: "/services/logistics/what-we-offer/gifs/offer-09.mp4",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Budget & Cost Management",
      image: "/services/logistics/what-we-offer/images/offer-10-tablet.jpg",
      width: "xl" as const,
    },
    {
      id: "11",
      title: "Equipment Prep & Inventory",
      image: "/services/logistics/what-we-offer/gifs/offer-11.mp4",
      width: "md" as const,
    },
    {
      id: "12",
      title: "Post Event Reporting",
      image: "/services/logistics/what-we-offer/gifs/offer-12.mp4",
      width: "lg" as const,
    },
  ],
};

export const LogisticsCaseStudiesData = [
  {
    id: "1",
    clientName: "Fortune 500 Corporation",
    projectTitle: "Multi City National Conference Tour",
    challenge:
      "A Fortune 500 client needed seamless coordination of a six city national conference tour, managing freight logistics, crew deployment, venue coordination, and production timelines across multiple states within a compressed 10-day window.",
    solution:
      "MMEink deployed a dedicated logistics team to manage all production freight, local vendor sourcing, permitting, and on site crew across all six markets. A centralized run of show and real time coordination protocol kept every city on schedule.",
    impact:
      "All six events executed on time and within budget. The client received a unified brand experience across every market, with zero production delays and full post event reporting delivered within 48 hours.",
    gallery: [
      "/services/logistics/case-study/case-study-01.png",
      "/services/logistics/case-study/case-study-02.png",
      "/services/logistics/case-study/case-study-03.png",
      "/services/logistics/case-study/case-study-04.png",
      "/services/logistics/case-study/case-study-05.png",
    ],
  },
];

export const LogisticsImageGallery = [
  {
    id: "1",
    src: "/services/logistics/gallery/gallery-11.jpg",
    alt: "Crew building truss and an LED wall inside an arena",
  },
  {
    id: "2",
    src: "/services/logistics/gallery/gallery-12.jpg",
    alt: "Crew member rolling a labeled lighting case",
  },
  {
    id: "3",
    src: "/services/logistics/gallery/gallery-13.jpg",
    alt: "Crew assembling a custom pub set inside an event tent",
  },
  {
    id: "4",
    src: "/services/logistics/gallery/gallery-14.jpg",
    alt: "Lounge and bar areas set before doors open at a historic venue",
  },
  {
    id: "5",
    src: "/services/logistics/gallery/gallery-15.jpg",
    alt: "MME trucks lined up inside the garage",
  },
  {
    id: "6",
    src: "/services/logistics/gallery/gallery-06.jpg",
    alt: "MME truck parked outside 48 Wall Street",
  },
  {
    id: "7",
    src: "/services/logistics/gallery/gallery-07.jpg",
    alt: "MME truck making a midtown delivery",
  },
  {
    id: "8",
    src: "/services/logistics/gallery/gallery-16.jpg",
    alt: "Team setting a long dinner table inside a tent",
  },
  {
    id: "9",
    src: "/services/logistics/gallery/gallery-17.jpg",
    alt: "Light frames being tested in the warehouse before an event",
  },
  {
    id: "10",
    src: "/services/logistics/gallery/gallery-18.jpg",
    alt: "Street closure with a fire truck outside an annual gala",
  },
];

export const LogisticsFAQ = [
  {
    question: "What does an event management company do?",
    answer:
      "An event management company runs the whole event: the schedule, budget, venue, vendors, permits, floor plan, and crew. At MME one event manager owns that plan from the first site visit to the final load out.",
  },
  {
    question: "What does your logistics service include?",
    answer:
      "Our logistics services cover venue sourcing, freight and transportation, load in/load out management, crew staffing, vendor coordination, permitting, on site production management, and post event reporting.",
  },
  {
    question: "Do you manage multi city or touring events?",
    answer:
      "Yes. We specialize in coordinating multi city tours and national events, managing production logistics, crew deployment, and vendor relationships across multiple markets simultaneously.",
  },
  {
    question: "Can you handle permitting and compliance for events?",
    answer:
      "Absolutely. Our team manages all necessary permits, insurance requirements, and local compliance regulations to ensure your event runs without any administrative issues.",
  },
  {
    question: "Do you provide on site production management?",
    answer:
      "Yes. Our logistics managers are on site throughout your event, overseeing crew, managing timelines, coordinating vendors, and resolving any production challenges in real time.",
  },
  {
    question: "How do you manage event budgets and costs?",
    answer:
      "We provide transparent budget planning, vendor cost negotiation, and ongoing cost tracking throughout the production cycle, with full post event financial reporting.",
  },
  {
    question: "How far in advance should logistics be planned?",
    answer:
      "For large scale or multi city events, we recommend engaging our logistics team 6 to 8 weeks in advance. Smaller events can typically be coordinated with 2 to 4 weeks of lead time.",
  },
];
// Logistics Service Data End

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Consultation",
    description:
      "Understanding your vision to create the perfect event experience",
  },
  {
    number: 2,
    title: "Design & Planning",
    description:
      "Crafting detailed plans and designs tailored to your specific needs",
  },
  {
    number: 3,
    title: "Execution",
    description:
      "Bringing your event to life with precision and professional expertise",
  },
  {
    number: 4,
    title: "Breakdown & Support",
    description:
      "Ensuring seamless teardown and continued support after your event",
  },
];

export const VISIBILITY_CONFIG = {
  canvasOpacity: 0.8,

  particleSize: 3.5,
  particleOpacity: 1,
  particleCount: 80,

  lineOpacity: 0.6,
  lineWidth: 1.5,
  maxConnectionDistance: 140,

  mouseLineOpacity: 0.9,
  mouseLineWidth: 2,
  mouseCursorSize: 5,
  mouseCursorOpacity: 1,
  mouseConnectionDistance: 180,

  gradientOpacity: 0.2,
};

// ─────────────────────────────────────────────────────────────
// NEW SERVICE PAGES: see COPY_AUDIT.md (copy pending client review)
// ─────────────────────────────────────────────────────────────

export const PrintingData = {
  title: "What We Offer",
  subtitle: "Large Format & Custom Event Printing",
  topRow: [
    {
      id: "1",
      title: "Brand Walls",
      image: "/services/printing/what-we-offer/images/offer-01.jpg",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Sponsor Recognition Walls",
      image: "/services/printing/what-we-offer/images/offer-02.jpg",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Step & Repeat Backdrops",
      image: "/services/printing/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Wrapped Counters & Furniture",
      image: "/services/printing/what-we-offer/images/offer-04.jpg",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Column Wraps",
      image: "/services/printing/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Large Format Murals",
      image: "/services/printing/what-we-offer/images/offer-06.jpg",
      width: "md" as const,
    },
    {
      id: "7",
      title: "Trade Show Graphics",
      image: "/services/printing/what-we-offer/images/offer-07.jpg",
      width: "xl" as const,
    },
    {
      id: "8",
      title: "Registration & Check In",
      image: "/services/printing/what-we-offer/images/offer-18.jpg",
      width: "sm" as const,
    },
  ],
  bottomRow: [
    {
      id: "9",
      title: "Banners & Signage",
      image: "/services/printing/what-we-offer/images/offer-09.jpg",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Window Graphics",
      image: "/services/printing/what-we-offer/images/offer-10.jpg",
      width: "md" as const,
    },
    {
      id: "11",
      title: "Red Carpet Backdrops",
      image: "/services/printing/what-we-offer/images/offer-11.jpg",
      width: "xl" as const,
    },
    {
      id: "12",
      title: "Hanging Banners",
      image: "/services/printing/what-we-offer/gifs/offer-12.mp4",
      width: "sm" as const,
    },
    {
      id: "13",
      title: "Branded Environments",
      image: "/services/printing/what-we-offer/gifs/offer-13.mp4",
      width: "lg" as const,
    },
    {
      id: "14",
      title: "Logo Walls",
      image: "/services/printing/what-we-offer/gifs/offer-14.mp4",
      width: "md" as const,
    },
    {
      id: "15",
      title: "Retail Activation Graphics",
      image: "/services/printing/what-we-offer/images/offer-15.jpg",
      width: "xl" as const,
    },
    {
      id: "16",
      title: "Pop Up Shop Graphics",
      image: "/services/printing/what-we-offer/images/offer-16.jpg",
      width: "sm" as const,
    },
    {
      id: "17",
      title: "Custom Photo Backdrops",
      image: "/services/printing/what-we-offer/gifs/offer-17.mp4",
      width: "lg" as const,
    },
  ],
};

export const PrintingCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Printing Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/printing/case-study/case-study-01.png",
      "/services/printing/case-study/case-study-02.png",
      "/services/printing/case-study/case-study-03.png",
      "/services/printing/case-study/case-study-04.png",
      "/services/printing/case-study/case-study-05.png",
    ],
  },
];

export const PrintingImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/printing/gallery/gallery-01.jpg",
    alt: "Rhum Barbancourt branded booth with printed tropical wall graphics and hedge display",
  },
  {
    id: "2",
    src: "/services/printing/gallery/gallery-02.jpg",
    alt: "Printed vertical event banners in a marble rotunda with green uplighting",
  },
  {
    id: "3",
    src: "/services/printing/gallery/gallery-03.jpg",
    alt: "Step and repeat backdrop with red carpet and stanchions for a premiere event",
  },
  {
    id: "4",
    src: "/services/printing/gallery/gallery-04.jpg",
    alt: "Printed window graphics for IBM Watson Financial Services at a conference",
  },
  {
    id: "5",
    src: "/services/printing/gallery/gallery-05.jpg",
    alt: "White Walker by Johnnie Walker window graphics with Game of Thrones artwork",
  },
  {
    id: "6",
    src: "/services/printing/gallery/gallery-06.jpg",
    alt: "Market Movers Investor Summit registration desk with printed panels and banners",
  },
  {
    id: "7",
    src: "/services/printing/gallery/gallery-07.jpg",
    alt: "OpenText Summit registration desk with printed facade panels and pull up banners",
  },
  {
    id: "8",
    src: "/services/printing/gallery/gallery-08.jpg",
    alt: "Large format printed mural wall for a Philadelphia youth basketball program",
  },
  {
    id: "9",
    src: "/services/printing/gallery/gallery-09.jpg",
    alt: "Rolling Rock printed column wrap at a stadium concourse activation",
  },
  {
    id: "10",
    src: "/services/printing/gallery/gallery-10.jpg",
    alt: "Sephora Next Big Thing retail display with printed counter graphics",
  },
  {
    id: "11",
    src: "/services/printing/gallery/gallery-11.jpg",
    alt: "KX branded step and repeat backdrop for a corporate press event",
  },
  {
    id: "12",
    src: "/services/printing/gallery/gallery-12.jpg",
    alt: "Illuminated sponsor wall with printed logos in a custom architectural frame",
  },
  {
    id: "13",
    src: "/services/printing/gallery/gallery-13.jpg",
    alt: "YSL Beauté printed brand wall with product display plinths",
  },
];

export const PrintingFAQ = [
  {
    question: "Do you print step and repeat backdrops in NYC?",
    answer:
      "Yes. MME Worldwide prints step and repeat backdrops for events in New York City, then delivers and installs them at the venue. Our crew can also take them down when the event ends.",
  },
  {
    question: "What is a step and repeat?",
    answer:
      "A step and repeat is a printed backdrop with logos repeated in a pattern, so every photo taken in front of it shows the brand. You will see them at red carpets, galas, press events, and sponsor entrances.",
  },
  {
    question: "What printing services do you offer in house?",
    answer:
      "We produce large format graphics, vinyl wraps, step and repeat backdrops, banners, rigid signage, fabric prints, and floor and window graphics, all printed and finished in our own facility.",
  },
  {
    question: "What file formats do you need for print?",
    answer:
      "We prefer vector files (AI, EPS, PDF) or high resolution raster files at 150 DPI at final output size. Our team reviews every file and will flag anything that needs adjusting before production.",
  },
  {
    question: "How quickly can you turn around a print job?",
    answer:
      "Standard jobs ship within 3 to 5 business days. Rush production is available for time sensitive activations. Contact us with your deadline and we will confirm feasibility.",
  },
  {
    question: "Can you install the graphics on site?",
    answer:
      "Yes. Our installation crews handle on site application for wraps, wall graphics, and rigging, coordinated with your overall production schedule.",
  },
];

export const LightingData = {
  title: "What We Offer",
  subtitle: "Architectural & Production Lighting Design",
  topRow: [
    {
      id: "1",
      title: "Ambient & Mood Washes",
      image: "/services/lighting/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Pin Spotting",
      image: "/services/lighting/what-we-offer/gifs/offer-02.mp4",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Custom Gobo Projection",
      image: "/services/lighting/what-we-offer/gifs/offer-03.mp4",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Seasonal Gobo Effects",
      image: "/services/lighting/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Truss & Rigging",
      image: "/services/lighting/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Intelligent & Moving Head",
      image: "/services/lighting/what-we-offer/images/offer-06.jpg",
      width: "md" as const,
    },
    {
      id: "7",
      title: "Themed Colour Design",
      image: "/services/lighting/what-we-offer/images/offer-07.jpg",
      width: "xl" as const,
    },
    {
      id: "8",
      title: "Architectural Uplighting",
      image: "/services/lighting/what-we-offer/images/offer-08.jpg",
      width: "sm" as const,
    },
  ],
  bottomRow: [
    {
      id: "9",
      title: "Backdrop & Signage Lighting",
      image: "/services/lighting/what-we-offer/images/offer-09.jpg",
      width: "lg" as const,
    },
    {
      id: "10",
      title: "Gala Dinner Lighting",
      image: "/services/lighting/what-we-offer/images/offer-10.jpg",
      width: "md" as const,
    },
    {
      id: "11",
      title: "Warm Ballroom Lighting",
      image: "/services/lighting/what-we-offer/images/offer-11.jpg",
      width: "xl" as const,
    },
    {
      id: "12",
      title: "Table Lighting",
      image: "/services/lighting/what-we-offer/images/offer-12.jpg",
      width: "sm" as const,
    },
    {
      id: "13",
      title: "Foliage Gobo Patterns",
      image: "/services/lighting/what-we-offer/images/offer-13.jpg",
      width: "lg" as const,
    },
    {
      id: "14",
      title: "LED Colour Systems",
      image: "/services/lighting/what-we-offer/images/offer-14.jpg",
      width: "md" as const,
    },
    {
      id: "15",
      title: "Lounge Lighting",
      image: "/services/lighting/what-we-offer/images/offer-15.jpg",
      width: "xl" as const,
    },
  ],
};

export const LightingCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Lighting Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/lighting/case-study/case-study-01.png",
      "/services/lighting/case-study/case-study-02.png",
      "/services/lighting/case-study/case-study-03.png",
      "/services/lighting/case-study/case-study-04.png",
      "/services/lighting/case-study/case-study-05.png",
    ],
  },
];

export const LightingImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/lighting/gallery/gallery-01.jpg",
    alt: "Concert lighting over a packed ballroom at a Samsung Smart TV event",
  },
  {
    id: "2",
    src: "/services/lighting/gallery/gallery-02.jpg",
    alt: "ASICS logo projection and spotlit truss stage in a warehouse",
  },
  {
    id: "3",
    src: "/services/lighting/gallery/gallery-03.jpg",
    alt: "Moving heads and green lasers over a dance floor",
  },
  {
    id: "4",
    src: "/services/lighting/gallery/gallery-04.jpg",
    alt: "Palm trees and pool deck lit for an evening event",
  },
  {
    id: "5",
    src: "/services/lighting/gallery/gallery-05.jpg",
    alt: "Michelob Ultra logo projection above a DJ booth with blue uplighting",
  },
  {
    id: "6",
    src: "/services/lighting/gallery/gallery-06.jpg",
    alt: "Pink and amber uplighting for a gala inside a historic church",
  },
  {
    id: "7",
    src: "/services/lighting/gallery/gallery-07.jpg",
    alt: "Blue stage lighting for a conference in a grand hall",
  },
  {
    id: "8",
    src: "/services/lighting/gallery/gallery-08.jpg",
    alt: "Pink and teal drape lighting around glowing lounge furniture",
  },
];

export const LightingFAQ = [
  {
    question: "What does an event lighting company do?",
    answer:
      "An event lighting company plans how a room is lit, supplies the fixtures, and runs them during the event. At MME that means a lighting plot and cue list, installation, programming, a technician on site, and strike.",
  },
  {
    question: "Do you rent uplighting in NYC?",
    answer:
      "Yes. We rent uplighting, moving lights, LED fixtures, and stage lighting for events in New York City. Our crew delivers, places, and programs the fixtures, and the color can be set to match your brand.",
  },
  {
    question: "Do you provide lighting design or just equipment?",
    answer:
      "Both. Our designers develop a full lighting plot and cue list tailored to your venue and programme, then our crew installs, programmes, and operates it on site.",
  },
  {
    question: "Can you work with a venue’s existing lighting?",
    answer:
      "Yes. We routinely integrate with house rigs, supplementing them with our own fixtures where the design calls for more coverage, colour, or control.",
  },
  {
    question: "Do you offer custom gobos?",
    answer:
      "We do. Custom gobos are produced from your logo or artwork and are a cost effective way to brand a space with light.",
  },
  {
    question: "Is a lighting technician included on event day?",
    answer:
      "For any programmed or dynamic design, yes. A technician remains on site to run cues and handle adjustments throughout the event.",
  },
];

export const StagingData = {
  title: "What We Offer",
  subtitle: "Custom Staging & Scenic Structures",
  topRow: [
    {
      id: "1",
      title: "Custom Stage Builds",
      image: "/services/staging/what-we-offer/images/offer-01.jpg",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Ceremony Stages",
      image: "/services/staging/what-we-offer/gifs/offer-02.mp4",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Conference & Panel Stages",
      image: "/services/staging/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Dance Floors",
      image: "/services/staging/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
  ],
  bottomRow: [
    {
      id: "5",
      title: "Scenic Backdrops",
      image: "/services/staging/what-we-offer/gifs/offer-05.mp4",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Modular Decking & Risers",
      image: "/services/staging/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
    {
      id: "7",
      title: "LED Wall Stages",
      image: "/services/staging/what-we-offer/images/offer-07.jpg",
      width: "xl" as const,
    },
  ],
};

export const StagingCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Staging Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/staging/case-study/case-study-01.png",
      "/services/staging/case-study/case-study-02.png",
      "/services/staging/case-study/case-study-03.png",
      "/services/staging/case-study/case-study-04.png",
      "/services/staging/case-study/case-study-05.png",
    ],
  },
];

export const StagingImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/staging/gallery/gallery-01.jpg",
    alt: "ESPN stage with a lit arch, lounge seating and guest tables",
  },
  {
    id: "2",
    src: "/services/staging/gallery/gallery-02.jpg",
    alt: "Conference set in a historic banking hall with red screens and rows of chairs",
  },
  {
    id: "3",
    src: "/services/staging/gallery/gallery-03.jpg",
    alt: "Swiss Re 150 Years round stage with giant illuminated mesh heads",
  },
  {
    id: "4",
    src: "/services/staging/gallery/gallery-04.jpg",
    alt: "Band stage with red and blue lighting at a Samsung Smart TV event",
  },
  {
    id: "5",
    src: "/services/staging/gallery/gallery-05.jpg",
    alt: "KPMG Inside the Huddle lounge set with leather chairs",
  },
  {
    id: "6",
    src: "/services/staging/gallery/gallery-06.jpg",
    alt: "DJ booth with a neon fox sign on a greenery wall",
  },
  {
    id: "7",
    src: "/services/staging/gallery/gallery-07.jpg",
    alt: "Builder Nights stage with neon sign and green chairs",
  },
  {
    id: "8",
    src: "/services/staging/gallery/gallery-08.jpg",
    alt: "Hedge wall and red carpet built for the Artist Project",
  },
  {
    id: "9",
    src: "/services/staging/gallery/gallery-09.jpg",
    alt: "Lounge sofas arranged on a checkered stage",
  },
  {
    id: "10",
    src: "/services/staging/gallery/gallery-10.jpg",
    alt: "Leading Women Defined stage with a dinner table set",
  },
  {
    id: "11",
    src: "/services/staging/gallery/gallery-11.jpg",
    alt: "Lounge stage with branded screens for Virtusity Digital",
  },
  {
    id: "12",
    src: "/services/staging/gallery/gallery-12.jpg",
    alt: "Interview set with two white chairs for Chime and For Oak Cliff",
  },
];

export const StagingFAQ = [
  {
    question: "Can I rent a stage in NYC?",
    answer:
      "Yes. MME Worldwide rents stages in New York City, from a single riser to multi level stages and runways. Our crew handles delivery, installation, ramps, railings, and strike.",
  },
  {
    question: "What affects stage rental cost?",
    answer:
      "Size, height, ramps and railings, surface finishes, scenic pieces, and how long the crew has to load in. A standard platform is the simplest option. Builds that need engineering documents or extra install time cost more.",
  },
  {
    question: "What size stages can you build?",
    answer:
      "Anything from a single 8-foot riser to multi level stages and runways spanning a full ballroom. Our team engineers each build for the specific room and load requirements.",
  },
  {
    question: "Are your stages ADA accessible?",
    answer:
      "Yes. We supply compliant ramps and handrails, and we plan accessible access routes into every stage design as standard.",
  },
  {
    question: "Do you handle the engineering sign off?",
    answer:
      "For builds that require it, we provide load calculations and engineering documentation to satisfy venue and municipal requirements.",
  },
  {
    question: "How long does stage installation take?",
    answer:
      "Most standard builds install in a single load in day. Complex multi level or scenic builds may require additional time, which we confirm during planning.",
  },
];

export const ThemesData = {
  title: "What We Offer",
  subtitle: "Concept Development & Themed Environments",
  topRow: [
    {
      id: "1",
      title: "Themed Environments",
      image: "/services/themes/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Costumed Characters",
      image: "/services/themes/what-we-offer/images/offer-02.jpg",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Immersive Installations",
      image: "/services/themes/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "City Inspired Themes",
      image: "/services/themes/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
  ],
  bottomRow: [
    {
      id: "5",
      title: "Themed Bars",
      image: "/services/themes/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Themed Food Carts",
      image: "/services/themes/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
    {
      id: "7",
      title: "Signature Theme Signage",
      image: "/services/themes/what-we-offer/images/offer-07.jpg",
      width: "xl" as const,
    },
    {
      id: "8",
      title: "Seasonal Concepts",
      image: "/services/themes/what-we-offer/gifs/offer-08.mp4",
      width: "sm" as const,
    },
  ],
};

export const ThemesCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Themes Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/themes/case-study/case-study-01.png",
      "/services/themes/case-study/case-study-02.png",
      "/services/themes/case-study/case-study-03.png",
      "/services/themes/case-study/case-study-04.png",
      "/services/themes/case-study/case-study-05.png",
    ],
  },
];

export const ThemesImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/themes/gallery/gallery-01.jpg",
    alt: "Walk through tunnel lined with LED tubes for a rock and roll theme",
  },
  {
    id: "2",
    src: "/services/themes/gallery/gallery-02.jpg",
    alt: "Oversized masquerade mask mounted on a black marble wall",
  },
  {
    id: "3",
    src: "/services/themes/gallery/gallery-03.jpg",
    alt: "Vintage ice cream cart with sundae toppings",
  },
  {
    id: "4",
    src: "/services/themes/gallery/gallery-04.jpg",
    alt: "Rustic lemonade stand with fresh lemons and pink flowers",
  },
  {
    id: "5",
    src: "/services/themes/gallery/gallery-05.jpg",
    alt: "Wood paneled mansion styled for a 1920s party",
  },
  {
    id: "6",
    src: "/services/themes/gallery/gallery-06.jpg",
    alt: "Flapper hostess with a bathtub full of champagne",
  },
  {
    id: "7",
    src: "/services/themes/gallery/gallery-07.jpg",
    alt: "Pirate themed table with skulls, black candles and a Jolly Roger flag",
  },
  {
    id: "8",
    src: "/services/themes/gallery/gallery-08.jpg",
    alt: "New York hot dog cart at a corporate holiday party",
  },
  {
    id: "9",
    src: "/services/themes/gallery/gallery-09.jpg",
    alt: "Havana Nights welcome scene with palms, lanterns and a guitar",
  },
  {
    id: "10",
    src: "/services/themes/gallery/gallery-10.jpg",
    alt: "Cuban market cart stocked with straw hats",
  },
  {
    id: "11",
    src: "/services/themes/gallery/gallery-11.jpg",
    alt: "Speakeasy street scene with brick walls, barrels and a crystal chandelier",
  },
  {
    id: "12",
    src: "/services/themes/gallery/gallery-12.jpg",
    alt: "Bank vault backdrop with an open door and shelves of cash",
  },
];

export const ThemesFAQ = [
  {
    question: "What are good corporate event themes for 2026 and 2027?",
    answer:
      "Havana Nights, a 1920s speakeasy, a Venetian masquerade, an enchanted garden, a vintage circus, and a 90s lounge all suit corporate events, and MME has produced each of them. The right choice depends on your guests, your brand, and the venue.",
  },
  {
    question: "Do you develop the theme or do we bring one?",
    answer:
      "Either works. Many clients arrive with a direction and we develop it into a full design; others hand us a brief and objectives, and our team originates the concept.",
  },
  {
    question: "What do you deliver before we commit?",
    answer:
      "We provide mood boards, renderings, and a material and colour palette so you can see the concept before anything is built.",
  },
  {
    question: "Can a theme carry across multiple rooms?",
    answer:
      "Yes. We design theming that scales across entrances, main rooms, breakouts, and photo moments so the experience stays consistent throughout the venue.",
  },
  {
    question: "How far in advance should theming be planned?",
    answer:
      "We recommend 6 to 8 weeks for fully custom themed builds, which allows time for design approval, fabrication, and installation.",
  },
];

export const PropsData = {
  title: "What We Offer",
  subtitle: "Custom Fabricated & Curated Event Props",
  topRow: [
    {
      id: "1",
      title: "Winter Wonderland Sets",
      image: "/services/props/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "Holiday Street Scenes",
      image: "/services/props/what-we-offer/gifs/offer-02.mp4",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Themed Photo Moments",
      image: "/services/props/what-we-offer/images/offer-03.jpg",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "Period & Era Props",
      image: "/services/props/what-we-offer/gifs/offer-04.mp4",
      width: "sm" as const,
    },
  ],
  bottomRow: [
    {
      id: "5",
      title: "Branded Lounge Moments",
      image: "/services/props/what-we-offer/images/offer-05.jpg",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Branded Prop Builds",
      image: "/services/props/what-we-offer/images/offer-06.jpg",
      width: "md" as const,
    },
    {
      id: "7",
      title: "Oversized Statement Pieces",
      image: "/services/props/what-we-offer/gifs/offer-07.mp4",
      width: "xl" as const,
    },
    {
      id: "8",
      title: "Seasonal Prop Inventory",
      image: "/services/props/what-we-offer/images/offer-08.jpg",
      width: "sm" as const,
    },
  ],
};

export const PropsCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Props Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/props/case-study/case-study-01.png",
      "/services/props/case-study/case-study-02.png",
      "/services/props/case-study/case-study-03.png",
      "/services/props/case-study/case-study-04.png",
      "/services/props/case-study/case-study-05.png",
    ],
  },
];

export const PropsImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/props/gallery/gallery-01.jpg",
    alt: "Mirrored reindeer in front of a winter cabin set",
  },
  {
    id: "2",
    src: "/services/props/gallery/gallery-02.jpg",
    alt: "Hot cocoa sleigh cart between holiday trees",
  },
  {
    id: "3",
    src: "/services/props/gallery/gallery-03.jpg",
    alt: "Winter lounge with a lit reindeer and arch",
  },
  {
    id: "4",
    src: "/services/props/gallery/gallery-04.jpg",
    alt: "Speakeasy set with brick walls and champagne",
  },
  {
    id: "5",
    src: "/services/props/gallery/gallery-05.jpg",
    alt: "Nutcracker and poinsettias at a holiday entrance",
  },
  {
    id: "6",
    src: "/services/props/gallery/gallery-06.jpg",
    alt: "Halloween skeleton and cobweb display",
  },
  {
    id: "7",
    src: "/services/props/gallery/gallery-07.jpg",
    alt: "Gold chaise in front of a gallery wall photo moment",
  },
  {
    id: "8",
    src: "/services/props/gallery/gallery-08.jpg",
    alt: "Havana Nights sign in tropical foliage",
  },
  {
    id: "9",
    src: "/services/props/gallery/gallery-09.jpg",
    alt: "Western set with a wagon wheel and horse",
  },
  {
    id: "10",
    src: "/services/props/gallery/gallery-10.jpg",
    alt: "Lit winter arch with a ski chair bench, snow and frosted trees",
  },
  {
    id: "11",
    src: "/services/props/gallery/gallery-11.jpg",
    alt: "Vintage circus set with a cannon, barrels, wagon wheels and a giant mallet",
  },
  {
    id: "12",
    src: "/services/props/gallery/gallery-12.jpg",
    alt: "Bronze style figure reading on a park bench beside potted palms",
  },
];

export const PropsFAQ = [
  {
    question: "Can I rent event props in NYC?",
    answer:
      "Yes. We rent event props in New York City from our own inventory, including holiday sets, oversized pieces, period props, and photo moments. If the piece you need does not exist, our shop can build it.",
  },
  {
    question: "What themes do you have props for?",
    answer:
      "Our props cover winter and holiday scenes, Havana Nights, speakeasy and 1920s, Halloween, and western themes, among others. Tell us the theme and the date and we will tell you what is available.",
  },
  {
    question: "Do you build props or rent them?",
    answer:
      "Both. We maintain a large in house prop inventory and fabricate custom pieces in our own shop when a concept calls for something specific.",
  },
  {
    question: "Can props be branded?",
    answer:
      "Yes. Our fabrication and print teams work together to produce props carrying your logo, colours, and artwork.",
  },
  {
    question: "What happens to custom props after the event?",
    answer:
      "You can purchase and keep them, or we can store them in our warehouse for reuse at future events, and many clients build a recurring prop library with us.",
  },
  {
    question: "Do you deliver and place the props on site?",
    answer:
      "Yes. Delivery, placement, and post event strike are handled by our crew as part of the production schedule.",
  },
];

export const MusicalEntertainmentData = {
  title: "What We Offer",
  subtitle: "Live Music & Musical Programming",
  topRow: [
    {
      id: "1",
      title: "Live Bands",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-01.mp4",
      width: "lg" as const,
    },
    {
      id: "2",
      title: "DJs & Open Format Sets",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-02.mp4",
      width: "md" as const,
    },
    {
      id: "3",
      title: "Jazz Ensembles",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-03.mp4",
      width: "xl" as const,
    },
    {
      id: "4",
      title: "String Quartets",
      image:
        "/services/musical-entertainment/what-we-offer/images/offer-04.jpg",
      width: "sm" as const,
    },
    {
      id: "5",
      title: "Solo Vocalists",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-05.mp4",
      width: "lg" as const,
    },
    {
      id: "6",
      title: "Pianists & Keyboardists",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-06.mp4",
      width: "md" as const,
    },
  ],
  bottomRow: [
    {
      id: "7",
      title: "Cultural & World Music",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-07.mp4",
      width: "lg" as const,
    },
    {
      id: "8",
      title: "Ceremony Musicians",
      image:
        "/services/musical-entertainment/what-we-offer/images/offer-08.jpg",
      width: "md" as const,
    },
    {
      id: "9",
      title: "Cocktail Hour Sets",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-09.mp4",
      width: "xl" as const,
    },
    {
      id: "10",
      title: "Headline Acts",
      image:
        "/services/musical-entertainment/what-we-offer/images/offer-10.jpg",
      width: "sm" as const,
    },
    {
      id: "11",
      title: "Backline & Sound Support",
      image:
        "/services/musical-entertainment/what-we-offer/gifs/offer-11.mp4",
      width: "lg" as const,
    },
    {
      id: "12",
      title: "Musical Direction",
      image:
        "/services/musical-entertainment/what-we-offer/images/offer-12.jpg",
      width: "md" as const,
    },
  ],
};

export const MusicalEntertainmentCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Musical Entertainment Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/musical-entertainment/case-study/case-study-01.png",
      "/services/musical-entertainment/case-study/case-study-02.png",
      "/services/musical-entertainment/case-study/case-study-03.png",
      "/services/musical-entertainment/case-study/case-study-04.png",
      "/services/musical-entertainment/case-study/case-study-05.png",
    ],
  },
];

export const MusicalEntertainmentImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/services/musical-entertainment/gallery/gallery-01.jpg",
    alt: "Show band with a featured vocalist on stage",
  },
  {
    id: "2",
    src: "/services/musical-entertainment/gallery/gallery-02.jpg",
    alt: "Big band horn section on MME stands",
  },
  {
    id: "3",
    src: "/services/musical-entertainment/gallery/gallery-03.jpg",
    alt: "Strings performing at an outdoor ceremony",
  },
  {
    id: "4",
    src: "/services/musical-entertainment/gallery/gallery-04.jpg",
    alt: "String ensemble with a harpist",
  },
  {
    id: "5",
    src: "/services/musical-entertainment/gallery/gallery-05.jpg",
    alt: "Vocal trio in red fronting a live band",
  },
  {
    id: "6",
    src: "/services/musical-entertainment/gallery/gallery-06.jpg",
    alt: "Party band under blue and purple lighting",
  },
  {
    id: "7",
    src: "/services/musical-entertainment/gallery/gallery-07.jpg",
    alt: "Four vocalists fronting a live band",
  },
  {
    id: "8",
    src: "/services/musical-entertainment/gallery/gallery-08.jpg",
    alt: "Featured vocalist close up",
  },
  {
    id: "9",
    src: "/services/musical-entertainment/gallery/gallery-09.jpg",
    alt: "Keyboard, saxophone and bass trio",
  },
  {
    id: "10",
    src: "/services/musical-entertainment/gallery/gallery-10.jpg",
    alt: "Harpist in a ballroom gown",
  },
  {
    id: "11",
    src: "/services/musical-entertainment/gallery/gallery-11.jpg",
    alt: "Bassist close up",
  },
  {
    id: "12",
    src: "/services/musical-entertainment/gallery/gallery-12.jpg",
    alt: "Harpist on a staircase landing",
  },
  {
    id: "13",
    src: "/services/musical-entertainment/gallery/gallery-13.jpg",
    alt: "Violinist close up",
  },
  {
    id: "14",
    src: "/services/musical-entertainment/gallery/gallery-14.jpg",
    alt: "Saxophonist performing",
  },
  {
    id: "15",
    src: "/services/musical-entertainment/gallery/gallery-15.jpg",
    alt: "Orchestra on a grand staircase",
  },
  {
    id: "16",
    src: "/services/musical-entertainment/gallery/gallery-16.jpg",
    alt: "Band in a glass walled venue",
  },
  {
    id: "17",
    src: "/services/musical-entertainment/gallery/gallery-17.jpg",
    alt: "Latin band with congas and vocalists",
  },
  {
    id: "18",
    src: "/services/musical-entertainment/gallery/gallery-18.jpg",
    alt: "Harp, cello and flute trio by a fireplace",
  },
  {
    id: "19",
    src: "/services/musical-entertainment/gallery/gallery-19.jpg",
    alt: "Headline act in front of an LED wall",
  },
  {
    id: "20",
    src: "/services/musical-entertainment/gallery/gallery-20.jpg",
    alt: "Crowd at a headline performance",
  },
  {
    id: "21",
    src: "/services/musical-entertainment/gallery/gallery-21.jpg",
    alt: "DJ decks under purple light",
  },
  {
    id: "22",
    src: "/services/musical-entertainment/gallery/gallery-22.jpg",
    alt: "DJ mixing under blue light",
  },
  {
    id: "23",
    src: "/services/musical-entertainment/gallery/gallery-23.jpg",
    alt: "DJ setup facing a gala crowd",
  },
  {
    id: "24",
    src: "/services/musical-entertainment/gallery/gallery-24.jpg",
    alt: "DJ performing at an outdoor party",
  },
  {
    id: "25",
    src: "/services/musical-entertainment/gallery/gallery-25.jpg",
    alt: "Vocalist framed by a floral arch",
  },
  {
    id: "26",
    src: "/services/musical-entertainment/gallery/gallery-26.jpg",
    alt: "Headline rapper performing live",
  },
];

export const MusicalEntertainmentFAQ = [
  {
    question: "Do you provide live bands and DJs for corporate events in NYC?",
    answer:
      "Yes. MME Worldwide books live bands, DJs, vocalists, jazz ensembles, and string quartets for corporate events in New York City. Our team also handles the contracts, sound, staging, and lighting.",
  },
  {
    question: "Do you book the talent or do we?",
    answer:
      "We handle booking end to end, sourcing, contracting, and coordinating the artists, though we are equally happy to produce around talent you have already engaged.",
  },
  {
    question: "Is sound equipment included?",
    answer:
      "Backline and sound reinforcement are quoted alongside the talent so the performance is fully supported. Our AV team handles setup and mixing.",
  },
  {
    question: "Can we hear the acts before booking?",
    answer:
      "Yes. We provide recordings and, where scheduling allows, arrange live showcases before you commit.",
  },
  {
    question: "Can musicians learn a specific song?",
    answer:
      "Most of our acts will learn a first dance or milestone song with adequate notice. We confirm this with the artist during booking.",
  },
];

/**
 * Builds a division's photo set from the numbered files on disk.
 *
 * The folders hold uneven counts (four for the magicians, fifteen for living
 * art), so the count is passed in rather than inferred. Alt text is the same
 * sentence with a position on the end, which is what a screen reader user
 * needs here: the photographs are a set, and the useful information is which
 * one of the set is open in the viewer.
 */
const divisionGallery = (
  base: string,
  id: string,
  count: number,
  altBase: string,
  /** Placeholder slots are still PNG; real photography lands as JPEG. */
  ext: "jpg" | "png" = "jpg"
) =>
  Array.from({ length: count }, (_, i) => ({
    src: `${base}/${id}/${String(i + 1).padStart(2, "0")}.${ext}`,
    alt: `${altBase}, photo ${i + 1} of ${count}`,
  }));

/** Where the Entertainment division photographs live. */
const ENTERTAINMENT_DIVISIONS = "/services/entertainment/divisions";

/**
 * The eight talent divisions behind the Entertainment page.
 *
 * Same card and modal treatment as Specialty Entertainment: the grid carries
 * the photograph and the division name, and everything a visitor searching
 * for "casino party NYC" or "brand ambassadors for a product launch" needs
 * sits in the panel as crawlable copy alongside that division's photographs.
 */
export const EntertainmentDivisionsData = [
  {
    id: "casino-experiences",
    icon: Dices,
    blurb:
      "Full size tables, a chip bank and dealers who run the room, dressed so the floor looks built in rather than rented.",
    eyebrow: "Casino Experiences",
    title: "A Casino Floor That Opens for One Night",
    paragraphs: [
      "A casino gives guests something to do with their hands and a reason to stay in the room. We bring the tables, the chips, the layouts and the dealers, then dress the floor so it sits inside your design instead of fighting it.",
      "Scale runs from three tables in a cocktail corner to a full pit with a prize structure and a tournament clock. Where the floor plan is tight or the format is standing only, roving tables worn by costumed dealers bring the game to the guest.",
    ],
    featuring: [
      "Blackjack",
      "Roulette",
      "Craps",
      "Texas hold em",
      "Big six wheel",
      "Slot machines",
      "Roving gaming tables",
      "Professional dealers",
      "Chip banks and prize structures",
    ],
    footnote:
      "Play is for entertainment only. Prize structures are built around your venue and whatever local rules apply.",
    image: `${ENTERTAINMENT_DIVISIONS}/casino-experiences/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "casino-experiences",
      8,
      "Casino experience produced by MME Worldwide"
    ),
  },
  {
    id: "photo-activations",
    icon: Camera,
    blurb:
      "Booths, green screen, 360 capture and audio guestbooks, built into a set so the content carries your brand.",
    eyebrow: "Photo Activations & Immersive Content Experiences",
    title: "Everyone Leaves With Something to Post",
    paragraphs: [
      "The photo moment is the part of the night that keeps going after everyone goes home. We build the set it sits in, the capture itself and the overlay it goes out with, so what lands on a phone looks like your event and not a booth vendor's template.",
      "Formats run from a vintage cabinet on a midway to an open air booth against a floral wall, a full green screen stage, or a rotary phone that records voice messages through the night. Prints, instant sharing and a gallery you keep afterwards all come standard.",
    ],
    featuring: [
      "Open air and enclosed booths",
      "Vintage photo cabinets",
      "360 video capture",
      "Green screen studios",
      "Branded kiosks and towers",
      "Audio guestbooks",
      "Custom backdrops and sets",
      "Overlays, prints and instant sharing",
      "Post event galleries",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/photo-activations/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "photo-activations",
      7,
      "Photo activation produced by MME Worldwide"
    ),
  },
  {
    id: "sports-competitive",
    icon: Trophy,
    blurb:
      "Pop a shot, mini golf, turf builds and full courts, run as a bracket or left open for anyone walking past.",
    eyebrow: "Sports & Competitive Experiences",
    title: "Something to Win Before Dinner",
    paragraphs: [
      "A competition gives people who do not know each other a reason to talk. We build the game, the surface it sits on and the scoreboard, then either leave it open for drop in play or run it as a bracket with a trophy at the end.",
      "The footprint bends to the space. A single basketball unit fits beside a garden bar, a nine hole mini golf course can thread a courtyard, and a sport court under clear span tent turns a parking lot into a full sized floor.",
    ],
    featuring: [
      "Basketball and pop a shot",
      "Mini golf courses",
      "Full sport courts",
      "Turf builds and field activations",
      "Batting and pitching cages",
      "Golf and driving simulators",
      "Foosball, air hockey and shuffleboard",
      "Brackets, scoring and trophies",
      "Referees and game staff",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/sports-competitive/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "sports-competitive",
      5,
      "Sports and competitive experience produced by MME Worldwide"
    ),
  },
  {
    id: "arcade-gaming",
    icon: Gamepad2,
    blurb:
      "Cabinet walls, racing rigs, giant lawn games and console lounges, every machine set to free play.",
    eyebrow: "Arcade & Gaming",
    title: "Free Play, All Night",
    paragraphs: [
      "Arcade is the easiest way to fill the hour between dinner and dancing. Every machine runs on free play, so nobody hunts for quarters and nobody queues at a change desk.",
      "We mix eras on purpose. A row of lit cabinets against a skyline window, a pair of racing rigs with wheel and pedals, a claw machine loaded with your product, and giant chess or Jenga for the guests who want a game they can talk over.",
    ],
    featuring: [
      "Classic arcade cabinets",
      "Racing and driving simulators",
      "Skee ball and air hockey",
      "Claw and prize machines",
      "Console and VR lounges",
      "Giant chess, Jenga and connect four",
      "Indoor putting greens",
      "Free play conversion",
      "Onsite attendants and technicians",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/arcade-gaming/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "arcade-gaming",
      7,
      "Arcade and gaming experience produced by MME Worldwide"
    ),
  },
  {
    id: "digital-engagement",
    icon: MonitorSmartphone,
    blurb:
      "Touch tables, product kiosks, digital towers and simulators that let guests browse, play and sign up without a queue.",
    eyebrow: "Digital Engagement & Interactive Technology",
    title: "The Quiet Half of the Guest Experience",
    paragraphs: [
      "Not every interaction needs a performer. Touch tables, kiosks and digital walls let guests explore a product, enter a draw or book a follow up on their own time, and they hand you the data afterwards.",
      "The same team covers the showpiece end. A golf simulator against a lounge wall, a branded touchscreen at the entry, or a digital tower running your reel between sessions, all skinned to your artwork and staffed by a technician who stays for the event.",
    ],
    featuring: [
      "Interactive touch tables",
      "Product and lead capture kiosks",
      "Digital towers and video walls",
      "Golf and sports simulators",
      "Branded touchscreen games",
      "Virtual and augmented reality",
      "Data capture and reporting",
      "Custom interface and artwork",
      "Onsite technical support",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/digital-engagement/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "digital-engagement",
      5,
      "Digital engagement experience produced by MME Worldwide"
    ),
  },
  {
    id: "carnival-experiences",
    icon: FerrisWheel,
    blurb:
      "Midway tents, classic games, costumed hosts and prize walls, run by staff who keep the line moving.",
    eyebrow: "Carnival Experiences",
    title: "A Midway You Can Build Indoors",
    paragraphs: [
      "Carnival games work because they are quick, loud and easy to join halfway through. We bring the striped tents, the boards, the prizes and the hosts who call people over, and we run it so a family can play three games in ten minutes.",
      "It sets up on a lawn under a ferris wheel or inside a ballroom against draping, and the same crew can put a feathered carnival cast on the dance floor later if the theme calls for it.",
    ],
    featuring: [
      "Balloon dart and ring toss",
      "Striped midway tents",
      "Prize walls and redemption",
      "Costumed game hosts",
      "Ferris wheels and rides",
      "Popcorn, cotton candy and snow cones",
      "Samba and carnival dance casts",
      "Ticketing and prize management",
      "Indoor and outdoor builds",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/carnival-experiences/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "carnival-experiences",
      4,
      "Carnival experience produced by MME Worldwide"
    ),
  },
  {
    id: "inflatable-experiences",
    icon: PartyPopper,
    blurb:
      "Bungee runs, obstacle courses, climbing walls and slides, anchored and staffed for adults or kids.",
    eyebrow: "Inflatable Experiences & Attractions",
    title: "The Attraction People Queue For",
    paragraphs: [
      "Inflatables draw a crowd before anyone explains the rules. A bungee run gets two people racing in harnesses, an obstacle course turns into a timed heat, and a climbing wall pulls a circle of spectators with phones out.",
      "Everything arrives anchored, matted and staffed. Our crew handles harnesses, rotation and the safety brief, and we size the unit to the surface you have, whether that is lawn, deck, turf or ballroom floor.",
    ],
    featuring: [
      "Bungee runs",
      "Inflatable obstacle courses",
      "Rock climbing walls",
      "Slides and bounce structures",
      "Air dancers and inflatable decor",
      "Custom branded inflatables",
      "Anchoring for hard and soft surfaces",
      "Trained attendants",
      "Indoor and outdoor rigs",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/inflatable-experiences/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "inflatable-experiences",
      5,
      "Inflatable attraction produced by MME Worldwide"
    ),
  },
  {
    id: "creative-crafts-workshops",
    icon: Palette,
    blurb:
      "Caricature artists, live painters, graffiti walls and craft stations that leave the guest holding the thing they made.",
    eyebrow: "Creative Crafts & Interactive Workshops",
    title: "Watch It Get Made, Then Take It Home",
    paragraphs: [
      "A craft station slows the room down in a good way. Guests sit, talk to the artist and walk off with something in their hand, which is a longer interaction than any photo moment buys you.",
      "Live art works the other way around. A painter starts a blank canvas at cocktails and finishes the room by dessert, or a bare wall fills with guest sprayed color across the night, and the finished piece goes home with the host.",
    ],
    featuring: [
      "Caricature artists, traditional and digital",
      "Live event painters",
      "Guest painted graffiti walls",
      "Portrait and sketch stations",
      "Cigar rolling and artisan demonstrations",
      "Candle, terrarium and scent bars",
      "Engraving and monogramming",
      "Branded take home pieces",
      "Artist coordination and setup",
    ],
    image: `${ENTERTAINMENT_DIVISIONS}/creative-crafts-workshops/01.jpg`,
    gallery: divisionGallery(
      ENTERTAINMENT_DIVISIONS,
      "creative-crafts-workshops",
      4,
      "Creative craft workshop produced by MME Worldwide"
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Musical Entertainment divisions                                      */
/* ------------------------------------------------------------------ */

/** Where the Musical Entertainment division photographs will live. */
const MUSICAL_DIVISIONS = "/services/musical-entertainment/divisions";

/**
 * The eight musical divisions behind the Musical Entertainment page.
 *
 * Same card and modal treatment as the other two entertainment pages. The
 * client supplied ten talent headings; "Pianists" and "Acoustic Performers"
 * are carried as one division, and electric violinists and harpists sit
 * inside Specialty rather than standing alone, which brings the set to the
 * eight the grid is built for without dropping anything from the list.
 *
 * Copy here is interim, written to hold the layout and give search engines
 * something real to read until client approved wording arrives. Imagery is
 * still placeholder: every slot is generated from
 * scripts/placeholder-manifest.json, so each file on disk states the size the
 * photograph should be delivered at.
 */
export const MusicalEntertainmentDivisionsData = [
  {
    id: "djs-music-curators",
    icon: Disc3,
    blurb:
      "Open format DJs who read the room, plus curated sets for the hours nobody is dancing.",
    eyebrow: "DJs & Music Curators",
    title: "The Room Read in Real Time",
    paragraphs: [
      "A good DJ is not a playlist with a person standing behind it. Ours watch the floor, read the energy and move between genres as the night turns, which is the difference between a full dance floor and a polite one.",
      "The same booking covers the quieter hours. Arrival, dinner and cocktail sets are programmed to sit under conversation, then handed over to the headline set once the room is ready for it.",
    ],
    featuring: [
      "Open format DJs",
      "Dinner and cocktail sets",
      "DJ and saxophone pairings",
      "DJ and percussion sets",
      "Custom playlist curation",
      "MC and hosting",
      "Booth design and branding",
      "Sound and lighting support",
    ],
    image: `${MUSICAL_DIVISIONS}/djs-music-curators/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "djs-music-curators",
      3,
      "DJ set produced by MME Worldwide"
    ),
  },
  {
    id: "vocalists-featured-singers",
    icon: Mic,
    blurb:
      "Soloists and featured vocalists for a ceremony, a first dance or the top of a show.",
    eyebrow: "Vocalists & Featured Singers",
    title: "One Voice, One Moment",
    paragraphs: [
      "A featured vocalist does what a track cannot. A room goes quiet for a live voice, which is why we put one on the moments that carry the most weight: an entrance, a ceremony, a toast, the opening of a show.",
      "Casting runs across genre and language, from jazz standards and soul to opera, gospel and contemporary pop, and every singer arrives rehearsed against your music direction and run of show.",
    ],
    featuring: [
      "Solo vocalists",
      "Featured singers with band",
      "Jazz and soul vocalists",
      "Opera and classical crossover",
      "Gospel soloists and choirs",
      "Multilingual repertoire",
      "Ceremony and first dance",
      "Custom arrangements",
    ],
    image: `${MUSICAL_DIVISIONS}/vocalists-featured-singers/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "vocalists-featured-singers",
      3,
      "Featured vocalist booked by MME Worldwide"
    ),
  },
  {
    id: "live-bands-orchestras",
    icon: Music,
    blurb:
      "Four piece party bands through to full orchestras, sized to the room and the run of show.",
    eyebrow: "Live Bands & Orchestras",
    title: "Scaled to the Room",
    paragraphs: [
      "A band fills a room in a way nothing else does. We size the lineup to the space and the format, from a tight four piece working a cocktail reception to a twelve piece show band with horns, or a full orchestra behind a headline moment.",
      "Repertoire is built with you rather than handed to you. Set lists, keys, medleys and walk on music are agreed in advance and rehearsed, so the band plays your night instead of their standard show.",
    ],
    featuring: [
      "Party and show bands",
      "Corporate event bands",
      "Horn sections",
      "Full and chamber orchestras",
      "Custom set lists",
      "Walk on and reveal music",
      "Musical direction",
      "Rehearsals and run of show",
    ],
    image: `${MUSICAL_DIVISIONS}/live-bands-orchestras/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "live-bands-orchestras",
      3,
      "Live band performance produced by MME Worldwide"
    ),
  },
  {
    id: "jazz-ensembles",
    icon: Drum,
    blurb:
      "Trios, quartets and swing bands for arrival, dinner and anywhere the room needs to stay conversational.",
    eyebrow: "Jazz Ensembles",
    title: "Music That Sits Under the Conversation",
    paragraphs: [
      "Jazz is the safest booking for the parts of an evening where music has to be present without taking over. A trio at arrival or a quartet through dinner lifts the room and still lets a table talk across it.",
      "The same players turn it up when the format changes. A swing or big band set moves a cocktail crowd onto the floor without changing the tone of the event.",
    ],
    featuring: [
      "Jazz trios and quartets",
      "Swing and big band",
      "Bossa nova and Latin jazz",
      "Gypsy jazz",
      "Vocal jazz",
      "Arrival and dinner sets",
      "Brass and horn features",
      "Acoustic and amplified setups",
    ],
    image: `${MUSICAL_DIVISIONS}/jazz-ensembles/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "jazz-ensembles",
      3,
      "Jazz ensemble booked by MME Worldwide"
    ),
  },
  {
    id: "string-quartets-classical",
    icon: Music4,
    blurb:
      "Quartets, trios and chamber groups for ceremonies, arrivals and the formal half of an evening.",
    eyebrow: "String Quartets & Classical Ensembles",
    title: "The Formal Hours, Properly Scored",
    paragraphs: [
      "A string quartet does the work of a room full of decor. It tells guests the evening is a considered one, from the moment they walk in through the ceremony and the receiving line.",
      "Repertoire is not limited to the classical canon. Our arrangers write contemporary songs for strings, so a processional or a brand moment can be scored to music the audience actually recognises.",
    ],
    featuring: [
      "String quartets",
      "String trios and duos",
      "Harp and strings",
      "Chamber ensembles",
      "Ceremony and processional",
      "Contemporary songs arranged for strings",
      "Custom arrangements",
      "Amplification for outdoor settings",
    ],
    image: `${MUSICAL_DIVISIONS}/string-quartets-classical/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "string-quartets-classical",
      3,
      "String ensemble booked by MME Worldwide"
    ),
  },
  {
    id: "pianists-acoustic",
    icon: Piano,
    blurb:
      "Solo pianists, guitarists and acoustic duos for the hours that call for one performer and nothing more.",
    eyebrow: "Pianists & Acoustic Performers",
    title: "One Performer, Room to Breathe",
    paragraphs: [
      "Some hours do not need a band. A pianist at a grand, a guitarist in a corner or an acoustic duo gives a room warmth and a focal point without raising the volume on anyone's conversation.",
      "It is also the most flexible booking we offer. A single performer fits a lobby, a terrace or a private dining room, needs very little power and staging, and can play straight through a long arrival window.",
    ],
    featuring: [
      "Solo pianists",
      "Singer pianists",
      "Acoustic guitarists",
      "Acoustic duos",
      "Lobby and cocktail sets",
      "Long arrival coverage",
      "Piano hire and tuning",
      "Minimal staging and power",
    ],
    image: `${MUSICAL_DIVISIONS}/pianists-acoustic/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "pianists-acoustic",
      3,
      "Solo musician booked by MME Worldwide"
    ),
  },
  {
    id: "specialty-international",
    icon: Guitar,
    blurb:
      "Electric strings, harpists, cultural ensembles and roaming players for the moments that need something unexpected.",
    eyebrow: "Specialty & International Musicians",
    title: "The Booking Nobody Expects",
    paragraphs: [
      "Specialty musicians are how you surprise a room that has seen a band before. An electric violinist over a DJ set, an LED harp at arrival, or a drumline that appears behind the doors as they open.",
      "Cultural and international ensembles do the same work with more meaning attached, and we cast them to the audience and the market the event sits in, whether that is a mariachi band, taiko drummers, bagpipers or a Bollywood ensemble.",
    ],
    featuring: [
      "Electric violinists",
      "Harpists and LED harps",
      "Saxophonists and percussionists",
      "Drumlines and brass bands",
      "Mariachi and Latin ensembles",
      "Taiko and cultural drumming",
      "Bagpipers and ceremonial players",
      "Roaming and strolling musicians",
    ],
    image: `${MUSICAL_DIVISIONS}/specialty-international/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "specialty-international",
      3,
      "Specialty musician booked by MME Worldwide"
    ),
  },
  {
    id: "celebrity-headline",
    icon: Star,
    blurb:
      "Recognised artists and headline acts, with the contracting, riders and production that come with them.",
    eyebrow: "Celebrity Artists & Headline Entertainment",
    title: "The Name on the Invitation",
    paragraphs: [
      "A headline artist changes what an event is. It moves from something guests attend to something they tell people about, and it is usually the line that sells the ticket or fills the room.",
      "We handle the part that is harder than the booking. Offers and contracting, technical and hospitality riders, travel and security, advance production, sound checks and the show call on the night.",
    ],
    featuring: [
      "Recording artists and headliners",
      "Comedians and speakers",
      "Tribute and legacy acts",
      "Offer and contract negotiation",
      "Technical and hospitality riders",
      "Travel, security and logistics",
      "Advance production and sound check",
      "Show calling and stage management",
    ],
    footnote:
      "Artist availability and fees move constantly. We confirm both at the point of offer rather than quoting from a roster.",
    image: `${MUSICAL_DIVISIONS}/celebrity-headline/01.jpg`,
    gallery: divisionGallery(
      MUSICAL_DIVISIONS,
      "celebrity-headline",
      3,
      "Headline artist booked by MME Worldwide"
    ),
  },
];

export const EntertainmentData = {
  title: "What We Offer",
  subtitle: "Performers, Hosts & Interactive Experiences",
  /* Slot sizes for each row, read left to right. 1 is a single card filling
     the row height, 2 is a pair stacked inside one slot. Each clip takes a
     full height slot and the stills pair up around it, and the two rows run
     the pattern in opposite order so they do not march in step. */
  topRowSlots: [1, 2, 1, 2, 1, 1],
  bottomRowSlots: [1, 1, 2, 1, 2, 1],
  topRow: [
    {
      id: "1",
      title: "Dancers & Choreography",
      image: "/services/entertainment/what-we-offer/videos/offer-01.mp4",
    },
    {
      id: "2",
      title: "Magicians & Close Up",
      image: "/services/entertainment/what-we-offer/images/card-dealer.jpg",
    },
    {
      id: "3",
      title: "Caricature Artists",
      image: "/services/entertainment/what-we-offer/images/caricature-artist.jpg",
    },
    {
      id: "4",
      title: "Casino & Game Tables",
      image: "/services/entertainment/what-we-offer/videos/offer-02.mp4",
    },
    {
      id: "5",
      title: "Live Art & Graffiti Walls",
      image: "/services/entertainment/what-we-offer/images/live-painter.jpg",
    },
    {
      id: "6",
      title: "Character Performers",
      image: "/services/entertainment/what-we-offer/images/offer-04.jpg",
    },
    {
      id: "7",
      title: "Arcade & Gaming",
      image: "/services/entertainment/what-we-offer/videos/offer-03.mp4",
    },
    {
      id: "8",
      title: "Carnival Games & Midway",
      image: "/services/entertainment/what-we-offer/images/carnival-booths.jpg",
    },
  ],
  bottomRow: [
    {
      id: "9",
      title: "Sports & Competition",
      image: "/services/entertainment/what-we-offer/videos/offer-05.mp4",
    },
    {
      id: "10",
      title: "Inflatables & Attractions",
      image: "/services/entertainment/what-we-offer/images/inflatables.jpg",
    },
    {
      id: "11",
      title: "Circus & Sideshow Acts",
      image: "/services/entertainment/what-we-offer/videos/offer-09.mp4",
    },
    {
      id: "12",
      title: "Strolling & Specialty Performers",
      image: "/services/entertainment/what-we-offer/images/offer-06.jpg",
    },
    {
      id: "13",
      title: "Artisan & Craft Stations",
      image: "/services/entertainment/what-we-offer/videos/offer-07.mp4",
    },
    {
      id: "14",
      title: "Fortune Tellers & Novelty",
      image: "/services/entertainment/what-we-offer/images/offer-07.jpg",
    },
    {
      id: "15",
      title: "Giant Games & Lawn Play",
      image: "/services/entertainment/what-we-offer/images/offer-08.jpg",
    },
    {
      id: "16",
      title: "Interactive Technology",
      image: "/services/entertainment/what-we-offer/videos/offer-08.mp4",
    },
  ],
};

export const EntertainmentCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Entertainment Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this service.",
    gallery: [
      "/services/entertainment/case-study/case-study-01.png",
      "/services/entertainment/case-study/case-study-02.png",
      "/services/entertainment/case-study/case-study-03.png",
      "/services/entertainment/case-study/case-study-04.png",
      "/services/entertainment/case-study/case-study-05.png",
    ],
  },
];

/** How many photographs sit in the Entertainment gallery folder. */
const ENTERTAINMENT_GALLERY_COUNT = 20;

/**
 * The Entertainment gallery.
 *
 * The client supplied performer set, strongest first: dance casts, magicians,
 * live art, characters and specialty acts. The interactive attractions are
 * not in here on purpose, they each sit inside their own division panel
 * above, so the gallery stays a picture of the talent roster.
 */
export const EntertainmentImageGallery: GalleryImage[] = Array.from(
  { length: ENTERTAINMENT_GALLERY_COUNT },
  (_, i) => ({
    id: String(i + 1),
    src: `/services/entertainment/gallery/gallery-${String(i + 1).padStart(2, "0")}.jpg`,
    alt: `Entertainment produced by MME Worldwide, photo ${i + 1} of ${ENTERTAINMENT_GALLERY_COUNT}`,
  })
);

export const EntertainmentFAQ = [
  {
    question: "Can I rent a casino night in NYC?",
    answer:
      "Yes. MME Worldwide produces casino nights in New York City with full size blackjack, roulette, craps, and poker tables, chips, and professional dealers. Setups run from three tables to a full casino floor, and play is for entertainment only.",
  },
  {
    question: "What affects the cost of a casino night rental?",
    answer:
      "The number of tables and dealers, how long the play lasts, the décor around it, and whether you want prizes or a tournament. Tell us your guest count and we will suggest the right number of tables.",
  },
  {
    question: "Do you rent photo booths and 360 video booths?",
    answer:
      "Yes. We offer open air and enclosed booths, vintage photo cabinets, 360 video, and green screen studios. Each one can carry your branding, with prints, instant sharing, and a gallery after the event.",
  },
  {
    question: "What kinds of entertainment do you provide?",
    answer:
      "Emcees, interactive performers, aerialists, dancers, magicians, comedians, celebrity talent, photo and 360 booths, and game tables, matched to your audience and format.",
  },
  {
    question: "Do you handle contracting and riders?",
    answer:
      "Yes. We manage contracts, technical riders, hospitality requirements, and on site coordination for every performer we book.",
  },
  {
    question: "Can entertainment be branded?",
    answer:
      "Absolutely. Photo booths, brand ambassadors, and character performers can all be customised with your branding and messaging.",
  },
  {
    question: "How far in advance should we book talent?",
    answer:
      "Six to eight weeks is comfortable for most acts. High demand and celebrity talent should be secured considerably earlier.",
  },
];

// ─────────────────────────────────────────────────────────────
// NEW EVENT TYPE PAGES: see COPY_AUDIT.md (copy pending client review)
// ─────────────────────────────────────────────────────────────

export const ThemedEventsEventTypeOfferings = [
  {
    id: "1",
    icon: Sparkles,
    headline: "Concept Development",
    description:
      "We originate and develop themes from a brief, delivering mood boards, renderings, and material palettes so you can see the world before we build it.",
    image: "/events/themed-events/what-we-do/offering-05.jpg",
  },
  {
    id: "2",
    icon: Presentation,
    headline: "Immersive Environments",
    description:
      "Our fabrication and décor teams transform venues into fully realised environments, with custom scenic, props, and lighting working to a single concept.",
    image: "/events/themed-events/what-we-do/offering-06.jpg",
  },
  {
    id: "3",
    icon: Users,
    headline: "Guest Journey Design",
    description:
      "We choreograph the guest experience from arrival through departure. Entrances, reveal moments, photo opportunities, and transitions all designed as part of the theme.",
    image: "/events/themed-events/what-we-do/offering-07.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Brand Led Theming",
    description:
      "For brand driven events, we translate visual identity into a physical world that stays recognisably on brand while still feeling like an experience rather than an advert.",
    image: "/events/themed-events/what-we-do/offering-08.jpg",
  },
];

export const ThemedEventsCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Themed Events Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this event type.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this event type.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this event type.",
    gallery: [
      "/events/themed-events/case-study/case-study-01.png",
      "/events/themed-events/case-study/case-study-02.png",
      "/events/themed-events/case-study/case-study-03.png",
      "/events/themed-events/case-study/case-study-04.png",
      "/events/themed-events/case-study/case-study-05.png",
    ],
  },
];

export const ThemedEventsImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/themed-events/gallery/gallery-13.jpg",
    alt: "Speakeasy corner with a champagne bathtub, feather centerpieces and brick walls",
  },
  {
    id: "2",
    src: "/events/themed-events/gallery/gallery-14.jpg",
    alt: "Enchanted garden entrance with giant mushrooms, sunflowers and painted birds",
  },
  {
    id: "3",
    src: "/events/themed-events/gallery/gallery-15.jpg",
    alt: "Pirate themed table with treasure chests, skulls and black candles",
  },
  {
    id: "4",
    src: "/events/themed-events/gallery/gallery-33.jpg",
    alt: "Retro arcade machines against a brick wall lit in purple",
  },
  {
    id: "5",
    src: "/events/themed-events/gallery/gallery-17.jpg",
    alt: "Havana Nights entrance at night with palms, warm light and a thatched arch",
  },
  {
    id: "6",
    src: "/events/themed-events/gallery/gallery-18.jpg",
    alt: "Venetian masquerade performers in masks, wigs and period costume",
  },
  {
    id: "7",
    src: "/events/themed-events/gallery/gallery-19.jpg",
    alt: "Winter Central Park scene with a fountain, iron gates and street lamps",
  },
  {
    id: "8",
    src: "/events/themed-events/gallery/gallery-20.jpg",
    alt: "Cigar bar sign on a chalkboard beside humidors and fedoras",
  },
  {
    id: "9",
    src: "/events/themed-events/gallery/gallery-21.jpg",
    alt: "Garden gate entrance with oversized flowers and polka dot mushrooms",
  },
  {
    id: "10",
    src: "/events/themed-events/gallery/gallery-22.jpg",
    alt: "Dark speakeasy lounge with barrel tables and a checkered dance floor",
  },
  {
    id: "11",
    src: "/events/themed-events/gallery/gallery-23.jpg",
    alt: "Hand painted signpost pointing to the Havana casino, dance hall and rum bar",
  },
  {
    id: "12",
    src: "/events/themed-events/gallery/gallery-24.jpg",
    alt: "Vintage circus wagon with a tiger beside an elephant holding balloons",
  },
  {
    id: "13",
    src: "/events/themed-events/gallery/gallery-25.jpg",
    alt: "Cuban themed table with straw fedoras, tropical flowers and cigar boxes",
  },
  {
    id: "14",
    src: "/events/themed-events/gallery/gallery-26.jpg",
    alt: "Day of the Dead performers in painted makeup and floral headpieces",
  },
  {
    id: "15",
    src: "/events/themed-events/gallery/gallery-27.jpg",
    alt: "Rustic wood rum bar with marquee letters, palms and lanterns",
  },
  {
    id: "16",
    src: "/events/themed-events/gallery/gallery-28.jpg",
    alt: "Floral garden archway leading down a stone path",
  },
  {
    id: "17",
    src: "/events/themed-events/gallery/gallery-29.jpg",
    alt: "Circus tiger leaping toward a feathered hoop",
  },
  {
    id: "18",
    src: "/events/themed-events/gallery/gallery-30.jpg",
    alt: "Havana Nights entrance with Cuban flags, netting and painted buoys",
  },
  {
    id: "19",
    src: "/events/themed-events/gallery/gallery-31.jpg",
    alt: "Tropical drink station with fresh fruit, rum and citrus",
  },
  {
    id: "20",
    src: "/events/themed-events/gallery/gallery-34.jpg",
    alt: "90s lounge with a poster wall, inflatable sofas and game consoles",
  },
  {
    id: "21",
    src: "/events/themed-events/gallery/gallery-35.jpg",
    alt: "Havana themed ballroom with a checkered dance floor and barrel tables",
  },
  {
    id: "22",
    src: "/events/themed-events/gallery/gallery-16.jpg",
    alt: "Circus marquee letters with a tiger and camel above the city lights",
  },
];

export const ThemedEventsFAQ = [
  {
    question: "What is an immersive event?",
    answer:
      "An immersive event places guests inside a complete setting, so the scenery, lighting, props, performers, and food all tell the same story. It starts at the entrance and carries through every room.",
  },
  {
    question: "Do you design the theme from scratch?",
    answer:
      "We can. Many clients give us objectives and an audience, and our design team originates the concept and presents it through renderings.",
  },
  {
    question: "How much lead time do themed events need?",
    answer:
      "Six to eight weeks is typical for fully custom themed builds, allowing for design approval, fabrication, and installation.",
  },
  {
    question: "Is everything custom built?",
    answer:
      "It is a mix. We fabricate custom scenic and props where the concept requires it, and draw on our existing inventory where it fits, which keeps budgets sensible.",
  },
  {
    question: "Can a theme work in any venue?",
    answer:
      "Nearly always. We survey the venue first and design within its constraints, including rigging points, load in access, and any landmark restrictions.",
  },
];

export const SeasonalEventsEventTypeOfferings = [
  {
    id: "1",
    icon: Sparkles,
    headline: "Holiday Parties",
    description:
      "We design and produce holiday celebrations with seasonal décor, entertainment, and catering coordination, memorable enough that guests look forward to next year.",
    image: "/events/seasonal-events/what-we-do/offering-01.jpg",
  },
  {
    id: "2",
    icon: Presentation,
    headline: "Winter Installations",
    description:
      "Custom winter environments, from photo ready installations to full venue transformations, fabricated in our shop and installed on site.",
    image: "/events/seasonal-events/what-we-do/offering-02.jpg",
  },
  {
    id: "3",
    icon: Users,
    headline: "Seasonal Brand Activations",
    description:
      "Seasonal activations that put your brand into the moment, with themed builds, interactive elements, and content capture designed for the season.",
    image: "/events/seasonal-events/what-we-do/offering-03.jpg",
  },
  {
    id: "4",
    icon: TrendingUp,
    headline: "Recurring Annual Programmes",
    description:
      "For clients who run the same seasonal event each year, we build reusable assets and refine the concept annually, improving the experience while controlling cost.",
    image: "/events/seasonal-events/what-we-do/offering-04.jpg",
  },
];

export const SeasonalEventsCaseStudiesData = [
  {
    id: "1",
    clientName: "Client Name Pending",
    projectTitle: "Seasonal Events Project",
    challenge:
      "PLACEHOLDER: awaiting client approved case study copy for this event type.",
    solution:
      "PLACEHOLDER: awaiting client approved case study copy for this event type.",
    impact:
      "PLACEHOLDER: awaiting client approved case study copy for this event type.",
    gallery: [
      "/events/seasonal-events/case-study/case-study-01.png",
      "/events/seasonal-events/case-study/case-study-02.png",
      "/events/seasonal-events/case-study/case-study-03.png",
      "/events/seasonal-events/case-study/case-study-04.png",
      "/events/seasonal-events/case-study/case-study-05.png",
    ],
  },
];

export const SeasonalEventsImageGallery: GalleryImage[] = [
  {
    id: "1",
    src: "/events/seasonal-events/gallery/gallery-01.jpeg",
    alt: "Winter party room with snowflake projections, a checkered dance floor and lit tables",
  },
  {
    id: "2",
    src: "/events/seasonal-events/gallery/gallery-02.jpeg",
    alt: "Holiday photo backdrop behind frosted iron gates with lit trees and lampposts",
  },
  {
    id: "3",
    src: "/events/seasonal-events/gallery/gallery-03.jpeg",
    alt: "Halloween party with skeletons and glowing pumpkin projections around a dance floor",
  },
  {
    id: "4",
    src: "/events/seasonal-events/gallery/gallery-04.jpeg",
    alt: "Blue winter wonderland lounge with white branch trees and a glowing bar",
  },
  {
    id: "5",
    src: "/events/seasonal-events/gallery/gallery-05.jpeg",
    alt: "Lobby dressed for the holidays with a Christmas tree, garland and nutcrackers",
  },
  {
    id: "6",
    src: "/events/seasonal-events/gallery/gallery-06.jpeg",
    alt: "Hot cocoa cart and ski gondola in a snowy holiday scene",
  },
  {
    id: "7",
    src: "/events/seasonal-events/gallery/gallery-07.jpeg",
    alt: "Ski lodge photo moment with a chairlift bench, snow and wooden trail signs",
  },
  {
    id: "8",
    src: "/events/seasonal-events/gallery/gallery-08.jpeg",
    alt: "Winter park scene with a bench, frosted trees and a snow covered fountain",
  },
  {
    id: "9",
    src: "/events/seasonal-events/gallery/gallery-09.jpeg",
    alt: "Holiday entrance with lit stars, garland and a blue carpet",
  },
  {
    id: "10",
    src: "/events/seasonal-events/gallery/gallery-10.jpeg",
    alt: "Holiday party bar with lit reindeer and a snowflake projection",
  },
  {
    id: "11",
    src: "/events/seasonal-events/gallery/gallery-11.jpeg",
    alt: "Staircase wrapped in lit garland with golden reindeer at the entrance",
  },
  {
    id: "12",
    src: "/events/seasonal-events/gallery/gallery-12.jpeg",
    alt: "Warm apple cider stand dressed with ivy, pumpkins and fall flowers",
  },
];

export const SeasonalEventsFAQ = [
  {
    question: "Do you produce corporate holiday parties in NYC?",
    answer:
      "Yes. MME Worldwide designs and produces corporate holiday parties in New York City, at a venue or in your own office. We handle the décor, entertainment, lighting, and catering coordination.",
  },
  {
    question: "What are popular corporate holiday party themes?",
    answer:
      "Winter wonderland, a snowy ski scene with a hot cocoa cart, a New York street scene, a speakeasy, and a casino night all work well for a company holiday party. MME can build any of them with custom scenery and props.",
  },
  {
    question: "When should we start planning a holiday event?",
    answer:
      "We recommend starting in late summer for December events. Venues and talent book out early, and early planning secures better options and pricing.",
  },
  {
    question: "Can seasonal décor be reused next year?",
    answer:
      "Yes. Many clients store custom builds in our warehouse and reuse them annually, which materially reduces cost in later years.",
  },
  {
    question: "Do you handle seasonal installations for public spaces?",
    answer:
      "We do. We produce installations for lobbies, retail environments, and public spaces, including permitting and compliance where required.",
  },
  {
    question: "Can you refresh a concept we already run each year?",
    answer:
      "Yes. We frequently take an existing annual event and evolve it, keeping what works while introducing new elements each season.",
  },
];

/* ------------------------------------------------------------------ */
/* Specialty Entertainment                                             */
/* ------------------------------------------------------------------ */

/** Root for every division photograph, so the paths below stay readable. */
const DIVISION_IMAGES = "/services/specialty-entertainment/divisions";

/**
 * The eight talent divisions that make up the Specialty Entertainment
 * offering. Each one is a card on the service page that opens a modal holding
 * the full write up and that division's photographs, so a visitor searching
 * for "aerialists NYC" or "LED dancers for corporate events" lands on
 * crawlable copy rather than a generic list.
 */
export const SpecialtyEntertainmentDivisions = [
  {
    id: "aerial-acrobatic",
    icon: Orbit,
    blurb:
      "Breathtaking aerialists, acrobats and circus artists that create visual moments above and beyond.",
    eyebrow: "Aerial & Acrobatic Performers",
    title: "Entertainment Above Expectations",
    paragraphs: [
      "Create a dramatic visual experience with breathtaking aerialists and specialty acrobatic performers who turn the airspace above your guests into part of the show.",
      "From aerial champagne service and suspended performers to fully choreographed aerial productions, our artists create unforgettable moments above and around your guests.",
    ],
    featuring: [
      "Aerialists",
      "Lyra artists",
      "Silks",
      "Acrobats",
      "Contortionists",
      "Hand balancing",
      "Specialty circus performers",
    ],
    image: `${DIVISION_IMAGES}/aerial-acrobatic/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "aerial-acrobatic",
      8,
      "Aerial and acrobatic performance produced by MME Worldwide"
    ),
  },
  {
    id: "living-art",
    icon: Theater,
    blurb:
      "Immersive characters and living art that engage guests and bring your event to life.",
    eyebrow: "Living Art & Interactive Performers",
    title: "Where Entertainment Becomes Part of the Environment",
    paragraphs: [
      "Turn your event into a living canvas. Our specialty artists interact with guests while becoming an extension of the room, the decor, and the creative direction.",
      "These performers work beautifully through arrival and cocktail hour, giving photographers a focal point and giving guests a reason to stop, look, and talk.",
    ],
    featuring: [
      "Living statues",
      "Human tables",
      "Living champagne walls",
      "Body painted performers",
      "Mirror characters",
      "Strolling characters",
      "Themed hosts and hostesses",
    ],
    image: `${DIVISION_IMAGES}/living-art/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "living-art",
      15,
      "Living art and interactive performer produced by MME Worldwide"
    ),
  },
  {
    id: "specialty-dancers",
    icon: PersonStanding,
    blurb:
      "High energy, elegant and themed dance performances tailored to your event vision.",
    eyebrow: "Specialty Dancers",
    title: "Movement. Energy. Spectacle.",
    paragraphs: [
      "From elegant atmospheric performances to high energy productions, our dancers can welcome guests, activate a dance floor, support a headline performance, or carry a fully choreographed show.",
      "Casting is matched to your music direction, your theme, and the room, so the choreography reads as designed rather than booked.",
    ],
    featuring: [
      "Contemporary dancers",
      "Ballroom",
      "Latin",
      "Hip hop",
      "LED dancers",
      "Go go performers",
      "Cultural dance",
      "Themed dance productions",
    ],
    image: `${DIVISION_IMAGES}/specialty-dancers/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "specialty-dancers",
      9,
      "Specialty dance performance produced by MME Worldwide"
    ),
  },
  {
    id: "fire-led-visual",
    icon: Flame,
    blurb:
      "Dazzling visual and fire acts that transform your event with light, movement and energy.",
    eyebrow: "Fire, LED & Visual Performers",
    title: "Turn Down the Lights. Turn Up the Experience.",
    paragraphs: [
      "Create a powerful after dark experience through light, movement, fire, and technology.",
      "Our specialty visual performers suit dramatic entrances, nightlife inspired celebrations, outdoor events, product launches, and immersive environments.",
    ],
    featuring: [
      "LED performers",
      "Fire artists",
      "Pixel performers",
      "Glow performers",
      "Laser performers",
      "Light shows",
      "Interactive visual acts",
    ],
    footnote:
      "Fire performance is subject to venue approval, permitting, and applicable safety requirements.",
    image: `${DIVISION_IMAGES}/fire-led-visual/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "fire-led-visual",
      6,
      "Fire, LED and visual performance produced by MME Worldwide"
    ),
  },
  {
    id: "strolling-immersive",
    icon: Wand2,
    blurb:
      "Roaming performers and interactive talent that create unforgettable moments up close.",
    eyebrow: "Strolling & Immersive Entertainment",
    title: "Entertainment Without a Stage",
    paragraphs: [
      "Some of the most memorable performances happen directly among your guests rather than in front of them.",
      "Our immersive performers move throughout the event, creating unexpected interactions, photo moments, conversation, and energy that carries the room between programme beats.",
    ],
    featuring: [
      "Strolling magicians",
      "Mentalists",
      "Specialty characters",
      "Interactive performers",
      "Roaming musicians",
      "Celebrity impersonators",
      "Themed characters",
    ],
    image: `${DIVISION_IMAGES}/strolling-immersive/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "strolling-immersive",
      11,
      "Strolling and immersive entertainment produced by MME Worldwide"
    ),
  },
  {
    id: "musicians-live-acts",
    icon: Music,
    blurb:
      "From elegant musicians to high energy live acts, we create the perfect soundtrack for every moment.",
    eyebrow: "Musicians & Specialty Live Acts",
    title: "Give Your Event Its Own Sound",
    paragraphs: [
      "From sophisticated cocktail hour musicians to unexpected roaming performances and high energy live acts, MME curates musical entertainment to complement every stage of the guest experience.",
      "We programme the sound of the evening as a single arc, so arrival, dinner, and after party each feel deliberate.",
    ],
    featuring: [
      "Electric violinists",
      "Saxophonists",
      "Percussionists",
      "Pianists",
      "Guitarists",
      "Vocalists",
      "String ensembles",
      "Roaming musicians",
      "Specialty bands",
    ],
    image: `${DIVISION_IMAGES}/musicians-live-acts/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "musicians-live-acts",
      6,
      "Musicians and specialty live act produced by MME Worldwide"
    ),
  },
  {
    id: "interactive-experiences",
    icon: Palette,
    blurb:
      "Engage guests with interactive art, magicians, digital experiences and custom activations.",
    eyebrow: "Interactive Experiences",
    title: "Make Your Guests Part of the Show",
    paragraphs: [
      "Audiences today want more than something to watch. They want something to take part in and something worth sharing.",
      "MME develops interactive entertainment that encourages guests to participate, engage, post, and become part of the event itself.",
    ],
    featuring: [
      "Live artists",
      "Digital artists",
      "Caricature artists",
      "Fashion illustrators",
      "Interactive photo experiences",
      "Magicians",
      "Mentalists",
      "Custom guest activations",
    ],
    image: `${DIVISION_IMAGES}/interactive-experiences/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "interactive-experiences",
      7,
      "Interactive guest experience produced by MME Worldwide"
    ),
  },
  {
    id: "themed-custom",
    icon: Star,
    blurb:
      "If you can imagine it, we can create it. Custom concepts, costumes and productions built just for you.",
    eyebrow: "Themed & Custom Entertainment",
    title: "If You Can Imagine It, We Can Create It",
    paragraphs: [
      "Looking for something guests have not seen before? Our creative team develops custom entertainment concepts built specifically for your event.",
      "We combine performers, costumes, choreography, scenic design, lighting, music, special effects, and technology into one cohesive experience, from a single signature moment to a complete theatrical production.",
    ],
    featuring: [
      "Original show concepts",
      "Custom costume design",
      "Choreography and staging",
      "Scenic and lighting integration",
      "Special effects",
      "Full theatrical productions",
    ],
    image: `${DIVISION_IMAGES}/themed-custom/01.jpg`,
    gallery: divisionGallery(
      DIVISION_IMAGES,
      "themed-custom",
      14,
      "Themed and custom entertainment produced by MME Worldwide"
    ),
  },
];

/**
 * The two closing arguments on the Specialty Entertainment page: why curation
 * beats a talent list, and what "one creative partner" actually covers.
 */
export const SpecialtyEntertainmentApproach = {
  /** The two column band that argues curation beats a talent list. */
  difference: {
    eyebrow: "The MME Difference",
    title: "Not Just Entertainment.",
    titleHighlight: "An Experience.",
    paragraphs: [
      "We connect entertainment to the whole creative production rather than treating it as a booking. Venue, guest journey, theme, lighting and music all shape who we cast, so the entertainment feels like it belongs.",
    ],
    statement: "One Creative Partner. Endless Possibilities.",
    cta: { text: "Our Approach", href: "/contact" },
    video: "/services/specialty-entertainment/difference/difference-video.mp4",
    videoPoster:
      "/services/specialty-entertainment/difference/difference-video-poster.jpg",
  },
};

export const SpecialtyEntertainmentData = {
  title: "What We Offer",
  subtitle: "Specialty Performers, Immersive Talent & Custom Productions",
  /* Slot sizes for each row, read left to right. 1 is a single card filling
     the row height, 2 is a pair stacked inside one slot. Every clip takes a
     full height slot, two of the stills do as well, and the remaining six
     pair up, so the rows break their own rhythm as they pass. */
  topRowSlots: [1, 2, 1, 1, 1, 2, 1],
  bottomRowSlots: [2, 1, 1, 1, 1, 1],
  topRow: [
    {
      id: "1",
      title: "Aerial & Acrobatic Performers",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-01.mp4",
    },
    {
      id: "9",
      title: "Creative Development & Casting",
      image:
        "/services/specialty-entertainment/what-we-offer/images/offer-09.jpg",
    },
    {
      id: "10",
      title: "Costume & Choreography Direction",
      image:
        "/services/specialty-entertainment/what-we-offer/images/offer-10.jpg",
    },
    {
      id: "2",
      title: "Living Art & Human Installations",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-02.mp4",
    },
    {
      id: "11",
      title: "Show Calling & Music Direction",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-11.mp4",
    },
    {
      id: "3",
      title: "Specialty Dancers",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-03.mp4",
    },
    {
      id: "12",
      title: "On Site Talent Management",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-12.mp4",
    },
    {
      id: "13",
      title: "Original Show Concepts",
      image:
        "/services/specialty-entertainment/what-we-offer/images/offer-13.jpg",
    },
    {
      id: "4",
      title: "Fire, LED & Glow Artists",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-04.mp4",
    },
  ],
  bottomRow: [
    {
      id: "14",
      title: "Custom Costume Design",
      image:
        "/services/specialty-entertainment/what-we-offer/images/offer-14.jpg",
    },
    {
      id: "15",
      title: "Scenic & Lighting Integration",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-15.mp4",
    },
    {
      id: "5",
      title: "Strolling & Immersive Performers",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-05.mp4",
    },
    {
      id: "6",
      title: "Musicians & Specialty Live Acts",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-06.mp4",
    },
    {
      id: "16",
      title: "Special Effects",
      image:
        "/services/specialty-entertainment/what-we-offer/images/fire-breather.jpg",
    },
    {
      id: "7",
      title: "Interactive Guest Experiences",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-07.mp4",
    },
    {
      id: "8",
      title: "Themed & Custom Productions",
      image:
        "/services/specialty-entertainment/what-we-offer/videos/offer-08.mp4",
    },
  ],
};

/** How many photographs sit in the Specialty Entertainment gallery folder. */
const SPECIALTY_GALLERY_COUNT = 34;

/**
 * The Specialty Entertainment gallery.
 *
 * Generated from the numbered files on disk rather than typed out, because
 * there are eighty four of them. The alt text carries a position, which is
 * what the lightbox caption needs: the photographs are one set, and the useful
 * information is which of the set is open.
 */
export const SpecialtyEntertainmentImageGallery: GalleryImage[] = Array.from(
  { length: SPECIALTY_GALLERY_COUNT },
  (_, i) => ({
    id: String(i + 1),
    src: `/services/specialty-entertainment/gallery/gallery-${String(i + 1).padStart(2, "0")}.jpg`,
    alt: `Specialty entertainment produced by MME Worldwide, photo ${i + 1} of ${SPECIALTY_GALLERY_COUNT}`,
  })
);

export const SpecialtyEntertainmentFAQ = [
  {
    question: "Can I hire an aerialist for an event in NYC?",
    answer:
      "Yes. MME Worldwide casts aerialists, including silks and lyra artists, for events in New York City. We survey the venue first, because the act depends on rigging points, load capacity, and ceiling height.",
  },
  {
    question: "What counts as specialty entertainment?",
    answer:
      "Specialty entertainment covers performers who do more than play a set. Aerialists, living art, specialty dancers, fire and LED artists, strolling magicians, interactive artists, and custom theatrical productions all sit inside our Specialty Entertainment Division, and we cast them around your theme, your venue, and the moment in the evening they need to carry.",
  },
  {
    question: "Do you handle casting, contracting, and rehearsals?",
    answer:
      "Yes. We curate the talent, handle casting and contracting, direct costume and choreography, run rehearsals, and manage performers on site through the run of show, so you brief one team rather than coordinating several agencies.",
  },
  {
    question: "Can aerial and fire performances happen in any venue?",
    answer:
      "Aerial performance depends on rigging points, load capacity, and ceiling height, so we carry out a site survey before confirming an act. Fire performance is subject to venue approval, permitting, and applicable safety requirements. Where a venue cannot support either, we propose LED, pixel, or glow alternatives that deliver the same impact.",
  },
  {
    question: "How far in advance should specialty entertainment be booked?",
    answer:
      "Six to twelve weeks is comfortable for most acts. Custom productions that need original costume, choreography, and scenic work are best started three to four months out. We regularly deliver on shorter timelines, so ask us even when the date is close.",
  },
  {
    question: "Can you build an entertainment concept around our brand?",
    answer:
      "That is the part we enjoy most. Our creative team develops original concepts that combine performers, costume, choreography, scenic design, lighting, music, and special effects into one cohesive experience built for your brand and your audience.",
  },
];

/* ------------------------------------------------------------------ */
/* Event Management (Logistics service page)                           */
/* ------------------------------------------------------------------ */

/**
 * The Event Management band on the Logistics page. Logistics answers "how
 * does it get there". This answers "who runs it once it does", which is the
 * question most enquiries actually open with.
 */
export const EventManagementData = {
  eyebrow: "Event Management",
  title: "One Team Running the Whole Show",
  intro:
    "Trucks, crews, and freight only matter if someone is holding the whole event together. Our event managers own the plan from the first site visit to the final load out, so you have one number to call and one person who knows every answer.",
  pillars: [
    {
      id: "planning",
      title: "Planning & Budget Control",
      description:
        "Scope, timeline, and budget built together in week one, then tracked line by line so nothing surprises you on the final invoice.",
      points: [
        "Production schedule and critical path",
        "Line item budget and change control",
        "Vendor sourcing and contracting",
        "Permits, licences, and certificates of insurance",
      ],
    },
    {
      id: "venue",
      title: "Venue & Vendor Coordination",
      description:
        "Site surveys, floor plans, and a single point of contact who keeps every supplier working from the same document.",
      points: [
        "Site surveys and load in access checks",
        "Floor plans and seating layouts",
        "Catering, staffing, and rental coordination",
        "Venue rules, curfews, and union requirements",
      ],
    },
    {
      id: "run-of-show",
      title: "Run of Show & Show Calling",
      description:
        "A minute by minute script that lighting, audio, video, catering, and talent all work from, called live by our team.",
      points: [
        "Run of show and cue to cue script",
        "Rehearsals and speaker walkthroughs",
        "Live show calling and crew comms",
        "Contingency and weather plans",
      ],
    },
    {
      id: "onsite",
      title: "On Site Management & Load Out",
      description:
        "Supervisors on the floor from the first truck to the last case, with a post event report that makes the next one easier.",
      points: [
        "Install and dismantle supervision",
        "Guest registration and floor management",
        "Crew scheduling and welfare",
        "Reconciliation and post event report",
      ],
    },
  ],
  metrics: [
    { value: "30", suffix: "+", label: "Years running live events" },
    { value: "24", suffix: "/7", label: "On call through show week" },
    { value: "1", suffix: "", label: "Point of contact, start to finish" },
  ],
  image: "/services/logistics/event-management/event-management.jpg",
  supportImage:
    "/services/logistics/event-management/event-management-detail.jpg",
};

/* ------------------------------------------------------------------ */
/* Sizzle reel                                                         */
/* ------------------------------------------------------------------ */

/**
 * Content for /about/sizzle-reel.
 *
 * `videoSrc` is deliberately left undefined until the graded cut is
 * delivered. VideoFrame falls back to `poster`, which is a placeholder
 * carrying the aspect ratio and pixel size the edit should be exported at.
 * Drop in a Vimeo link or an MP4 path here and the player takes over with no
 * other change.
 */
export const sizzleReel = {
  eyebrow: "Sizzle Reel",
  title: "See It",
  titleHighlight: "In Motion",
  subtitle: "Event production by MME Worldwide.",
  heroImage: "/about/sizzle-reel/hero/hero.jpg",
  heroVideo: "/about/sizzle-reel/hero/hero.mp4",
  heroImageAlt:
    "Wide view of a gala produced by MME Worldwide, lit and set for arrivals",
  // A Vimeo link or an MP4 path; unset falls back to the poster.
  videoSrc: "/about/sizzle-reel/reel/sizzle-reel.mp4" as string | undefined,
  poster: "/about/sizzle-reel/reel/sizzle-reel-poster.jpg",
  videoLabel: "MME Worldwide Sizzle Reel",
  faqs: [
    {
      question: "Can we get the reel to share internally?",
      answer:
        "Yes. Send us a note and we will supply a downloadable file along with stills you can drop into a deck, cleared for internal and pitch use.",
    },
    {
      question: "Are the events in the reel all produced by MME Worldwide?",
      answer:
        "Every event featured was produced or fabricated by our own teams across custom fabrication, printing, audio visual, lighting, staging, design and decor, entertainment, and logistics.",
    },
    {
      question: "Do you produce event films and recap videos for clients?",
      answer:
        "We do. Multi camera capture, same day edits, recap films, and sizzle reels are all available as part of a production package, and we plan the shoot into the run of show so the camera team is never fighting the event.",
    },
    {
      question: "Can we see work in a specific category?",
      answer:
        "Our Work page is sorted by event type, and each service and event page carries its own gallery. Tell us the category you care about and we will send a focused selection.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Digital brochure                                                    */
/* ------------------------------------------------------------------ */

/** Page spreads for the flip book on /about/brochure. */
export const brochurePages = Array.from({ length: 16 }, (_, index) => ({
  id: index + 1,
  image: `/about/brochure/pages/page-${String(index + 1).padStart(2, "0")}.png`,
  alt: `MME Worldwide brochure, page ${index + 1}`,
}));

export const brochure = {
  eyebrow: "Digital Brochure",
  title: "The Whole Operation, One Document",
  description:
    "Turn through our capabilities the way you would a printed brochure.",
  heroImage: "/about/brochure/hero/hero.jpg",
  downloadUrl: "/about/brochure/mme-worldwide-brochure.pdf",
  readerTitle: "MME Worldwide Brochure",
  readerSubtitle: "Capabilities, Case Studies & Specifications",
  ctaTitle: "Ready to Put It to Work?",
  ctaBody:
    "Send us the date, the venue, and the brief. We will come back with an approach, a realistic budget, and the team who would run it.",
  faqs: [
    {
      question: "Can I download the brochure as a PDF?",
      answer:
        "Yes. The download button in the reader toolbar and at the top of this page both give you the print ready PDF, sized for both screen reading and A4 or US Letter printing.",
    },
    {
      question: "Is there a version tailored to my industry?",
      answer:
        "We keep focused capability decks for corporate, nonprofit, agency, and private client work. Tell us which fits and we will send the relevant one along with matching case studies.",
    },
    {
      question: "Does the brochure include pricing?",
      answer:
        "It does not, because scope drives cost far more than any rate card would suggest. Share your brief through the proposal builder and we will come back with a line item budget you can actually plan against.",
    },
    {
      question: "How current is the work shown?",
      answer:
        "The brochure is refreshed as new work clears client approval. If you would like to see something more recent than what is here, ask us and we will send it directly.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Venues.                                                            */
/* ------------------------------------------------------------------ */

export const venuesPage = {
  title: "Our",
  titleHighlight: "Venues",
  subtitle:
    "Distinguished event venues, produced end to end by MME Worldwide.",
  heroImage: "/about/venues/hero/hero.gif",
  intro: {
    label: "Our Venues",
    title: "Your Nationwide Venue",
    titleHighlight: "Production Partner",
    description:
      "MME Worldwide partners with event venues across the United States to deliver full-service event logistics, production, AV, lighting, and staging. From load-in through strike, our team coordinates the crew, equipment, and technical details that keep each event on schedule.",
  },
  hubs: {
    title: "Production",
    titleHighlight: "Hubs",
  },
  venuesSection: {
    label: "Venue Partners",
    title: "Distinguished",
    titleHighlight: "Event Venues",
  },
};

// Venue partners shown on /about/venues. Add a venue by adding an entry here;
// the filter chips are built from each venue's `area`, so a new area gets its
// own chip automatically. Cover photos live in public/about/venues/.
export const venues: Venue[] = [
  {
    id: "48-wall-street",
    name: "48 Wall Street",
    area: "Lower Manhattan",
    location: "Financial District, New York",
    description:
      "Three floors of a 1927 bank in the heart of the Financial District, with original banking hall detail throughout.",
    highlights: ["Historic Bank", "Three Floors"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/48-wall-street.png",
    
    imageAlt: "Event set within the historic banking hall at 48 Wall Street",
    gallery: [],
  },
  {
    id: "30-wall-street",
    name: "30 Wall Street",
    area: "Lower Manhattan",
    location: "Financial District, New York",
    description:
      "The former US Assay Office, with more than 25,000 square feet for events of every kind.",
    highlights: ["25,000+ sq ft", "Historic"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/30-wall-street.svg",
    imageAlt: "Event hall inside the former US Assay Office at 30 Wall Street",
    gallery: [],
  },
  {
    id: "one-hanover",
    name: "One Hanover",
    area: "Lower Manhattan",
    location: "Financial District, New York",
    description:
      "The former India House and home of the first US cotton futures exchange, with more than 2,500 square feet of event space.",
    highlights: ["2,500+ sq ft", "Historic"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/one-hanover.svg",
    imageAlt: "Historic interiors at One Hanover, the former India House",
    gallery: [],
  },
  {
    id: "fidi-mezzanine",
    name: "FiDi Mezzanine",
    area: "Lower Manhattan",
    location: "55 Broadway, New York",
    description:
      "An industrial chic mezzanine in the Financial District, styled for receptions, launches, and celebrations.",
    highlights: ["Industrial Chic"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/fidi-mezzanine.png",
    imageAlt: "Reception styled across the FiDi Mezzanine at 55 Broadway",
    gallery: [],
  },
  {
    id: "60-pine",
    name: "60 Pine",
    area: "Lower Manhattan",
    location: "Financial District, New York",
    description:
      "A landmark Financial District venue that pairs historic character with room for dinners and receptions.",
    highlights: ["Landmark Venue"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/60-pine.svg",
    imageAlt: "Dinner set beneath the historic interiors at 60 Pine",
    gallery: [],
  },
  {
    id: "the-loft",
    name: "The Loft",
    area: "Midtown",
    location: "Midtown Manhattan, New York",
    description:
      "Three loft spaces and a rooftop deck in Midtown, ready for events of every size.",
    highlights: ["Three Lofts", "Rooftop Deck"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/the-loft.jpg",
    imageAlt: "Loft event space at The Loft in Midtown Manhattan",
    gallery: [],
  },
  {
    id: "corporate-conference-center",
    name: "Corporate Conference Center",
    area: "Midtown",
    location: "Times Square, New York",
    description:
      "A fully equipped conference center in Times Square for meetings, presentations, and corporate events.",
    highlights: ["Conference Center"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/corporate-conference-center.png",
    imageAlt: "Conference room set for a presentation at the Corporate Conference Center",
    gallery: [],
  },
  {
    id: "studios",
    name: "Studios",
    area: "Midtown",
    location: "Hudson Yards, New York",
    description:
      "More than 13,000 square feet of flexible studio space at Hudson Yards.",
    highlights: ["13,000+ sq ft"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/studios.png",
    imageAlt: "Open studio space at Studios in Hudson Yards",
    gallery: [],
  },
  {
    id: "artistry",
    name: "Artistry",
    area: "Long Island",
    location: "Long Island, New York",
    description:
      "A Georgian style estate set on 145 acres of grounds, suited to weddings, galas, and outdoor events.",
    highlights: ["145 Acres", "Estate Grounds"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/artistry.png",
    imageAlt: "Georgian style estate and lawns at Artistry on Long Island",
    gallery: [],
  },
  {
    id: "the-1912",
    name: "The 1912",
    area: "Hudson Valley",
    location: "Poughkeepsie, New York",
    description:
      "A Hudson Valley building that keeps much of its original early 1900s architecture.",
    highlights: ["Historic Building"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/the-1912.png",
    imageAlt: "Event space inside The 1912 in Poughkeepsie",
    gallery: [],
  },
  {
    id: "midtown-veranda",
    name: "Midtown Veranda",
    area: "Miami",
    location: "Miami, Florida",
    description:
      "An open air rooftop with 360 degree views across Miami.",
    highlights: ["Rooftop", "360 Degree Views"],
    website: "https://www.fidihospitality.com/venues/",
    image: "/about/venues/midtown-veranda.png",
    imageAlt: "Open air rooftop at Midtown Veranda overlooking Miami",
    gallery: [],
  },
  
];

// Social Events is a private page shared with clients on request, so it is
// kept out of the `events` list above and never appears in the nav or sitemap.
export const SocialEventTypeOfferings = [
  {
    id: "1",
    icon: Heart,
    headline: "Bringing Your Vision to Life",
    description:
      "From intimate gatherings to grand celebrations, MME creates distinctive social events that reflect your vision, style, and personality. Our experienced team brings together creative design, thoughtful planning, and seamless production to transform special occasions into extraordinary experiences. Whether you're planning a wedding, Bar or Bat Mitzvah, Sweet 16, or milestone celebration, we provide the expertise, resources, and creativity to make every detail memorable.",
    image: "/events/social-events/what-we-do/offering-01.png",
  },
  {
    id: "2",
    icon: ClipboardCheck,
    headline: "Event Planning",
    description:
      "Our dedicated event planning team makes organizing your celebration an exciting and seamless experience. From the initial concept and development to vendor coordination and on-site management, we oversee every detail to ensure your event comes together effortlessly. With a personalized approach and attention to detail, we bring your ideas to life while keeping your vision and budget in mind.",
    image: "/events/social-events/what-we-do/offering-02.png",
  },
  {
    id: "3",
    icon: Palette,
    headline: "Event Design & Decor",
    description:
      "Our creative designers specialize in transforming spaces through custom décor, distinctive floral arrangements, and thoughtfully curated design elements. Whether you have a vision in mind or need help developing one, our team works with you to create an atmosphere that reflects your unique style. With access to an extensive inventory of exclusive décor and production resources, we deliver fresh, personalized designs for every occasion.",
    image: "/events/social-events/what-we-do/offering-03.png",
  },
  {
    id: "4",
    icon: Music,
    headline: "Entertainment",
    description:
      "The right entertainment brings an event to life. From live musical performances and professional DJs to specialty acts and high-profile talent, MME offers entertainment options designed to engage your guests and create lasting memories. Our team works with you to develop an entertainment experience that complements your celebration and keeps guests talking long after the event ends.",
    image: "/events/social-events/what-we-do/offering-04.png",
  },
  {
    id: "5",
    icon: UtensilsCrossed,
    headline: "Catering & Hospitality",
    description:
      "Exceptional food and hospitality are an essential part of every memorable celebration. Through our catering and hospitality resources, we offer a variety of options to complement your event, from elegant seated dinners to sophisticated cocktail receptions. Our team works with you to create a dining experience that suits your style, guest list, and budget.",
    image: "/events/social-events/what-we-do/offering-05.png",
  },
];

export const socialEventCelebrations = {
  label: "Celebrations We Create",
  title: "Every Occasion Deserves",
  titleHighlight: "Something Extraordinary",
  description:
    "From once-in-a-lifetime milestones to unforgettable family celebrations, we bring creativity and attention to detail to every occasion.",
  items: [
    {
      id: "weddings",
      name: "Weddings",
      image: "/events/social-events/celebrations/weddings.png",
      imageAlt: "Wedding reception styled by MME",
    },
    {
      id: "bar-bat-mitzvahs",
      name: "Bar & Bat Mitzvahs",
      image: "/events/social-events/celebrations/bar-bat-mitzvahs.png",
      imageAlt: "Bar and Bat Mitzvah celebration produced by MME",
    },
    {
      id: "sweet-16",
      name: "Sweet 16 Celebrations",
      image: "/events/social-events/celebrations/sweet-16.png",
      imageAlt: "Sweet 16 celebration produced by MME",
    },
    {
      id: "milestone-celebrations",
      name: "Milestone Celebrations",
      image: "/events/social-events/celebrations/milestone-celebrations.png",
      imageAlt: "Milestone celebration produced by MME",
    },
    {
      id: "private-parties",
      name: "Private Parties & Special Occasions",
      image: "/events/social-events/celebrations/private-parties.png",
      imageAlt: "Private party styled by MME",
    },
  ],
};

export const SocialImageGallery: GalleryImage[] = Array.from(
  { length: 10 },
  (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: String(index + 1),
      src: `/events/social-events/gallery/gallery-${number}.png`,
      alt: `Social event produced by MME, photo ${index + 1}`,
    };
  }
);

export const SocialEventFAQ = [
  {
    question: "What types of private events does MME produce?",
    answer:
      "MME specializes in weddings, Bar and Bat Mitzvahs, Sweet 16s, milestone celebrations, private parties, and other special occasions.",
  },
  {
    question: "Does MME offer full-service event planning?",
    answer:
      "Yes! We can serve as your full-service event planning and production partner or provide select services based on your needs.",
  },
  {
    question: "Can MME customize the design and décor for my event?",
    answer:
      "Absolutely. Our creative team develops customized event designs, including décor, floral arrangements, custom installations, and themed environments tailored to your vision.",
  },
  {
    question: "Does MME provide entertainment for private events?",
    answer:
      "Yes. We offer a variety of entertainment options, including live musicians, DJs, specialty performers, and professional talent.",
  },
  {
    question: "Can MME help with catering and hospitality?",
    answer:
      "Yes. We offer catering and hospitality resources to help create a complete guest experience, from formal dining to cocktail-style receptions.",
  },
  {
    question: "Can MME work within my event budget?",
    answer:
      "Yes. We work closely with each client to understand their priorities and develop creative solutions that align with their event vision and budget.",
  },
  {
    question: "How do I get started planning my event?",
    answer:
      "Getting started is easy! Contact our team to discuss your event, vision, and requirements. We'll work with you to explore the possibilities and develop a plan that brings your celebration to life.",
  },
];
