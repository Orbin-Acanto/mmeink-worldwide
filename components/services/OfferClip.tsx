"use client";

import { useEffect, useRef } from "react";

interface OfferClipProps {
  src: string;
  title: string;
  className?: string;
}

/** Muted loop that loads as its section nears and plays only while on screen. */
export default function OfferClip({ src, title, className }: OfferClipProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const section = video?.closest("section");
    if (!video || !section) return;

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // The marquee repeats each clip, so only the first copy preloads.
        if (section.querySelector(`video[src="${src}"]`) === video) video.preload = "metadata";
        near.disconnect();
      },
      { rootMargin: "600px" }
    );
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });

    near.observe(section);
    visible.observe(video);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-label={title}
      className={className}
    />
  );
}
