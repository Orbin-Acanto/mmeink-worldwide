"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button";
import { BRAND } from "@/lib/seo";

interface LandingHeroProps {
  /** Small first line of the H1, above the brand line. */
  kicker?: string;
  title?: string;
  /** Words after the title, shown in the MME gradient. */
  highlightedWord?: string;
  subtitle?: string;
  showCTA?: boolean;
  /**
   * A Vimeo background player URL. Takes precedence over `videoSrc`, and is
   * how the hero plays today. Needs `background=1&autoplay=1&loop=1&muted=1`
   * on the query string or it will not play silently on its own.
   */
  embedUrl?: string;
  /** Path to a self hosted MP4 in `public/`, used when there is no embed. */
  videoSrc?: string;
  /**
   * Still behind both. It is the poster frame for a self hosted film, and the
   * fallback when neither a film nor an embed is supplied, in which case it
   * carries the aspect ratio and pixel size the hero edit needs.
   */
  posterSrc: string;
}

export default function LandingHero({
  kicker,
  title = "Creating Unforgettable Experiences",
  highlightedWord,
  subtitle = "Premium event planning and production services that bring your vision to life",
  showCTA = true,
  embedUrl,
  videoSrc,
  posterSrc,
}: LandingHeroProps) {
  const fullTitle = highlightedWord ? `${title} ${highlightedWord}` : title;
  const [pageLoaded, setPageLoaded] = useState(false);
  const [instagram, facebook] = BRAND.social;

  // The Vimeo player is heavy, so it mounts once the page itself has loaded.
  useEffect(() => {
    const ready = () => setPageLoaded(true);
    if (document.readyState === "complete") {
      const id = requestAnimationFrame(ready);
      return () => cancelAnimationFrame(id);
    }
    window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background film. An embed wins, then a self hosted file, and the
          poster stands in on its own when neither has been supplied. */}
      <div className="absolute inset-0 w-full h-full">
        {embedUrl ? (
          <div
            style={{
              padding: "56.25% 0 0 0",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100vw",
              height: "100vh",
              minWidth: "100%",
              minHeight: "100%",
            }}
          >
            {pageLoaded && <iframe
              src={embedUrl}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "100vw",
                height: "100vh",
                minWidth: "177.78vh",
                minHeight: "56.25vw",
                transform: "translate(-50%, -50%)",
              }}
              allow="autoplay; fullscreen; picture-in-picture"
              className="pointer-events-none"
              title={fullTitle}
            />}
          </div>
        ) : videoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={posterSrc}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={posterSrc}
            alt={fullTitle}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="absolute inset-0 bg-black/40 z-10" />

      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/70 z-10" />

      {/* Social Icons - Bottom Left */}
      <div className="absolute bottom-6 left-4 md:bottom-6 md:left-6 z-30 flex flex-col gap-4">
        <Link
          href={facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/70 hover:bg-white/30 cursor-pointer backdrop-blur-sm transition-all duration-300 group"
        >
          <Image
            src="/shared/icons/facebook.svg"
            alt="Facebook"
            width={20}
            height={20}
            className="w-5 h-5 md:w-6 md:h-6 opacity-80 group-hover:opacity-100 transition-opacity"
          />
        </Link>
        <Link
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-white/70 hover:bg-white/30 cursor-pointer backdrop-blur-sm transition-all duration-300 group"
        >
          <Image
            src="/shared/icons/instagram.svg"
            alt="Instagram"
            width={20}
            height={20}
            className="w-5 h-5 md:w-6 md:h-6 opacity-80 group-hover:opacity-100 transition-opacity"
          />
        </Link>
      </div>

      {/* Content Container */}
      <div className="relative z-20 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl w-full text-center">
          <h1 className="hero-heading">
            {kicker && (
              <span className="block mb-4 text-sm sm:text-base md:text-lg font-semibold tracking-[0.2em] text-white/90">
                {kicker}{" "}
              </span>
            )}
            {title}
            {highlightedWord && (
              <>
                {" "}
                <span className="hero-gradient">{highlightedWord}</span>
              </>
            )}
          </h1>
          <p className="hero-subheading-center">{subtitle}</p>
          <Button href="#about-us">Learn More</Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer">
          <span className="text-sm uppercase tracking-widest font-light">
            Scroll
          </span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
