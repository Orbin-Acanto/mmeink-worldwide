"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Silent background loop that waits for the page to finish loading, so it never delays the headline. */
export default function HeroVideo({ ref, ...props }: ComponentProps<"video">) {
  const own = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const start = () => own.current?.play().catch(() => {});
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <video
      {...props}
      ref={(node) => {
        own.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}
