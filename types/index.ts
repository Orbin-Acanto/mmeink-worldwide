export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  venue: string;
  eventType: string;
  category: string;
  image: string;
  href: string;
}

export interface Step {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface EventDetailsImageSlider {
  id: string;
  image: string;
  alt: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  span?: "col-span-1" | "col-span-2" | "row-span-2";
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface ClientLogo {
  id: string;
  /** Brand name, shown as the visible caption and used in structured data. */
  name: string;
  /** Descriptive alt text naming the brand and what it does. */
  alt: string;
  src: string;
  href?: string;
}

export interface Venue {
  /** URL friendly id, used to link straight to a venue, e.g. "60-pine". */
  id: string;
  name: string;
  /** Descriptive text for the area this venue sits under, e.g. "Lower Manhattan". */
  area: string;
  location: string;
  description: string;
  /** Short facts shown as chips in the popup, e.g. "25,000+ sq ft". */
  highlights: string[];
  website: string;
  image: string;
  imageAlt: string;
  /** Extra photographs shown in the popup. Empty until real photos arrive. */
  gallery: GalleryImage[];
}
