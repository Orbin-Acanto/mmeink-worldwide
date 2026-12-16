"use client";

import CelebrationsSection from "@/components/events/CelebrationsSection";
import EventTypeHero from "@/components/events/EventTypeHero";
import ImageGallerySection from "@/components/events/ImageGallerySection";
import WhatWeDoSection from "@/components/events/WhatWeDoSection";
import FAQ from "@/components/FAQ";

import {
  SocialEventFAQ,
  SocialEventTypeOfferings,
  SocialImageGallery,
  socialEventCelebrations,
} from "@/data";
import HomeCTA from "@/sections/HomeCTA";

export default function EventSocialEventsPage() {
  return (
    <div className="min-h-screen bg-white">
      <EventTypeHero
        image="/events/social-events/hero/hero.png"
        title="Social"
        highlightedWord="Events"
        subtitle="Creating unforgettable celebrations for life's most meaningful moments."
      />
      <WhatWeDoSection offerings={SocialEventTypeOfferings} />
      <CelebrationsSection
        label={socialEventCelebrations.label}
        title={socialEventCelebrations.title}
        titleHighlight={socialEventCelebrations.titleHighlight}
        description={socialEventCelebrations.description}
        items={socialEventCelebrations.items}
      />
      <ImageGallerySection
        title="Social Events"
        subtitle="Explore some of our most memorable celebrations, showcasing the creativity, design, and production that make every MME event unique."
        images={SocialImageGallery}
      />
      <HomeCTA
        backgroundImage="/shared/backgrounds/cta-background.jpg"
        title="Let's Make Your Celebration Unforgettable"
        subtitle="Expert Planning & Production"
        description="From the first idea to the final details, MME brings together everything you need to create a celebration worth remembering. Let our team help bring your vision to life."
        primaryButton={{
          text: "Plan Your Event",
          href: "/contact",
        }}
      />
      <FAQ faqs={SocialEventFAQ} />
    </div>
  );
}
