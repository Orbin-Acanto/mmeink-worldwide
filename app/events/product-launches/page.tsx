"use client";

import CaseStudiesSection from "@/components/events/CaseStudiesSection";
import EventTypeHero from "@/components/events/EventTypeHero";
import ImageGallerySection from "@/components/events/ImageGallerySection";
import WhatWeDoSection from "@/components/events/WhatWeDoSection";
import FAQ from "@/components/FAQ";

import {
  ProductLaunchesCaseStudiesData,
  ProductLaunchesEventTypeOfferings,
  ProductLaunchesFaqs,
  ProductLaunchesImageGallery,
} from "@/data";
import HomeCTA from "@/sections/HomeCTA";

export default function EventProductLaunchesPage() {
  return (
    <div className="min-h-screen bg-white">
      <EventTypeHero
        image="/events/product-launches/hero/hero.jpg"
        title="Product Launch"
        highlightedWord="Events"
        subtitle="Create powerful first impressions that drive excitement, engagement, and impact"
      />

      <WhatWeDoSection
        offerings={ProductLaunchesEventTypeOfferings}
        intro="MME Worldwide produces product launch events in New York, from the first concept to the reveal, with staging, custom builds, and audio visual handled by one team."
      />
      <CaseStudiesSection caseStudies={ProductLaunchesCaseStudiesData} />
      <ImageGallerySection
        title="Product Launches"
        subtitle="Explore our most memorable product launches experiences"
        images={ProductLaunchesImageGallery}
      />
      <HomeCTA
        backgroundImage="/shared/backgrounds/cta-background.jpg"
        title="Launch Boldly"
        subtitle="Bring Your Product to Life"
        description="From first reveal to lasting impact, we create product launches that captivate and convert."
        primaryButton={{
          text: "Start Your Launch",
          href: "/contact",
        }}
      />

      <FAQ title="Product Launch Questions" faqs={ProductLaunchesFaqs} />
    </div>
  );
}
