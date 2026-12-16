"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import HeroVideo from "@/components/media/HeroVideo";

interface EventTypeHeroProps {
  image: string;
  /** Optional loop played over the still. */
  video?: string;
  /** Part of the still to keep in view when narrow screens crop it. */
  focus?: string;
  title: string;
  /** Words after the title, shown in the MME gradient. */
  highlightedWord?: string;
  subtitle?: string;
}

export default function EventTypeHero({
  image,
  video,
  focus,
  title,
  highlightedWord,
  subtitle,
}: EventTypeHeroProps) {
  const fullTitle = highlightedWord ? `${title} ${highlightedWord}` : title;

  return (
    <section className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[85vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={fullTitle}
          fill
          preload
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: focus }}
        />
        {video && (
          <HeroVideo
            src={video}
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/40 to-black/60" />
      </div>

      <div className="relative h-full flex items-center justify-center mt-18">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 w-full text-center">
          <div className="animate-hero-rise">
            <h1 className="text-balance text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white mb-6 hero-title-shadow">
              {title}
              {highlightedWord && (
                <>
                  {" "}
                  <span className="hero-gradient">{highlightedWord}</span>
                </>
              )}
            </h1>

            {subtitle && (
              <p className="text-base sm:text-lg md:text-xl lg:text-[1.8rem]  text-white/90 mb-12 max-w-4xl mx-auto font-light drop-shadow-lg leading-relaxed xl:leading-tight">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
