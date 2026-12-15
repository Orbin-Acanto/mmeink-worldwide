"use client";

import WorkHero from "@/components/work/WorkHero";
import HomeCTA from "@/sections/HomeCTA";
import ServicesOverviewSection from "@/components/services/ServicesOverviewSection";
import { faqs, services, servicesFeaturedProjects } from "@/data";
import AdditionalExperiences from "@/components/services/AdditionalExperiences";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import FAQ from "@/components/FAQ";
import { FaqJsonLd } from "@/components/seo/JsonLd";

export default function ServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <WorkHero
        videoSrc="/services/hero/hero-video.mp4"
        posterSrc="/services/hero/hero-video-poster.jpg"
        title="Event Production"
        highlightedWord="Services"
        subtitle="Thirteen services from one New York team, from custom fabrication and printing to audio visual, lighting, staging, and entertainment"
      />
      <WhyChooseUs />
      <ServicesOverviewSection
        services={services}
        title="OUR"
        highlightedText="SERVICES"
      />
      <HomeCTA
        backgroundImage="/shared/backgrounds/cta-background.jpg"
        title="Ready to Create Magic?"
        subtitle="Let's Work Together"
        description="Transform your vision into an unforgettable experience. Our team is ready to bring your event to life."
        primaryButton={{
          text: "Get Started",
          href: "/contact",
        }}
      />
      <AdditionalExperiences
        projects={servicesFeaturedProjects}
        title="Featured"
        highlightedText="Projects"
        subtitle="A showcase of our most memorable events and experiences"
        autoPlayInterval={4000}
      />
      <FaqJsonLd faqs={faqs} />
      <FAQ title="Event Production Service Questions" faqs={faqs} />
    </div>
  );
}
