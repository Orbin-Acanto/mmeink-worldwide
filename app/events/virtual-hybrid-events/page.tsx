"use client";

import CaseStudiesSection from "@/components/events/CaseStudiesSection";
import EventTypeHero from "@/components/events/EventTypeHero";
import ImageGallerySection from "@/components/events/ImageGallerySection";
import WhatWeDoSection from "@/components/events/WhatWeDoSection";
import FAQ from "@/components/FAQ";

import {
  VirtualHyrbidCaseStudiesData,
  VirtualHyrbidEventTypeOfferings,
  VirtualHyrbidfaqs,
  VirtualHyrbidImageGallery,
} from "@/data";
import HomeCTA from "@/sections/HomeCTA";

export default function EventVirtualHybridPage() {
  return (
    <div className="min-h-screen bg-white">
      <EventTypeHero
        image="/events/virtual-hybrid-events/hero/hero.jpg"
        title="Virtual &"
        highlightedWord="Hybrid Events"
        subtitle="Create lasting connections through memorable virtual experiences"
      />
      <WhatWeDoSection
        offerings={VirtualHyrbidEventTypeOfferings}
        intro="MME Worldwide produces hybrid and virtual events, with cameras, live streaming, sound, lighting, and staging run by one crew."
      />
      <CaseStudiesSection caseStudies={VirtualHyrbidCaseStudiesData} />
      <ImageGallerySection
        title="Virtual & Hybrid Events"
        subtitle="Explore our most memorable virtual & hybrid experiences"
        images={VirtualHyrbidImageGallery}
      />
      <HomeCTA
        backgroundImage="/shared/backgrounds/cta-background.jpg"
        title="Go Virtual Go Live"
        subtitle="Connect Anywhere"
        description="Seamless virtual and hybrid experiences designed to engage audiences wherever they are."
        primaryButton={{
          text: "Get Started",
          href: "/contact",
        }}
      />

      <FAQ title="Hybrid Event Questions" faqs={VirtualHyrbidfaqs} />
    </div>
  );
}
