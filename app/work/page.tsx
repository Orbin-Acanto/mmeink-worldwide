import { Suspense } from "react";
import WorkHero from "@/components/work/WorkHero";
import WorkGallery from "@/components/work/WorkGallery";
import HomeCTA from "@/sections/HomeCTA";

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-white">
      <WorkHero
        videoSrc="/work/hero/hero-video.mp4"
        posterSrc="/work/hero/hero-video-poster.jpg"
        title="Our"
        highlightedWord="Work"
        subtitle="Three decades of unforgettable events, exceptional experiences, and lasting impressions"
      />
      {/* The gallery reads its tab from the URL, which needs a Suspense boundary to prerender. */}
      <Suspense fallback={<div className="min-h-screen" />}>
        <WorkGallery />
      </Suspense>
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
    </div>
  );
}
