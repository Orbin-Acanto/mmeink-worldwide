"use client";

import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { useRef, useState } from "react";
import Image from "next/image";
import HeroVideo from "@/components/media/HeroVideo";

interface WorkHeroProps {
  /** Path to an MP4 in `public/`. Omit while the film is still being cut. */
  videoSrc?: string;
  /**
   * Still shown behind the headline when there is no film yet. It carries the
   * aspect ratio and pixel size the edit should be delivered at, so the slot
   * states its own requirement instead of borrowing another page's footage.
   */
  posterSrc?: string;
  /** Small first line of the H1, used where the headline is a brand line. */
  kicker?: string;
  title: string;
  highlightedWord: string;
  /** Optional line between the headline and the subtitle, set as a kicker. */
  tagline?: string;
  subtitle: string;
  /**
   * Label on the scroll cue at the foot of the hero. Defaults to "Explore";
   * pass a fuller phrase where the page wants the cue to name its own subject.
   */
  exploreLabel?: string;
  /**
   * Break the headline so the highlighted half sits on its own line. Off by
   * default, where the two halves run together and wrap on their own.
   */
  stackHeadline?: boolean;
  showScrollIndicator?: boolean;
  showVideoControls?: boolean;
}

export default function WorkHero({
  videoSrc,
  posterSrc,
  kicker,
  title,
  highlightedWord,
  tagline,
  subtitle,
  exploreLabel = "Explore",
  stackHeadline = false,
  showScrollIndicator = true,
  showVideoControls = true,
}: WorkHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black">
      {/* Low priority on purpose: the headline should paint before the picture. */}
      {posterSrc && (
        <Image
          src={posterSrc}
          alt={videoSrc ? "" : `${title} ${highlightedWord}`}
          fill
          loading="eager"
          fetchPriority="low"
          sizes="100vw"
          className="object-cover"
        />
      )}
      {videoSrc && (
        <HeroVideo
          ref={videoRef}
          src={videoSrc}
          aria-hidden
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative h-full flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <div className="animate-hero-rise">
            <h1 className="text-balance text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white mb-6 [text-shadow:0_4px_12px_rgb(0_0_0_/80%),0_2px_4px_rgb(0_0_0_/60%)]">
              {kicker && (
                <span className="block mb-4 text-sm sm:text-base md:text-lg font-semibold tracking-[0.2em] text-white/90">
                  {kicker}{" "}
                </span>
              )}
              {title}
              {stackHeadline ? null : " "}
              <span
                className={`text-transparent bg-clip-text bg-linear-to-r from-purple-light via-cyan to-purple-light [text-shadow:none] drop-shadow-[0_2px_6px_rgb(0_0_0_/80%)]${
                  stackHeadline ? " block" : ""
                }`}
              >
                {highlightedWord}
              </span>
            </h1>

            {tagline && (
              <p className="mb-4 text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.2em] text-white/90 [text-shadow:0_2px_8px_rgb(0_0_0_/80%)] px-4">
                {tagline}
              </p>
            )}

            <p className="text-base sm:text-lg md:text-xl text-white font-light max-w-4xl mx-auto leading-relaxed [text-shadow:0_2px_8px_rgb(0_0_0_/80%),0_1px_3px_rgb(0_0_0_/60%)] px-4">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Nothing to pause when the slot is still showing its placeholder. */}
      {showVideoControls && videoSrc && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          onClick={toggleVideo}
          className="absolute bottom-8 right-8 p-4 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 group"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-white" />
          ) : (
            <Play className="w-6 h-6 text-white" />
          )}
        </motion.button>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-xs uppercase tracking-wider text-center px-4">
            {exploreLabel}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
