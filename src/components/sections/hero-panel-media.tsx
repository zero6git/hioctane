"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useState } from "react";
import { HeroEnergyVisual } from "./hero-energy-visual";

type MediaMode = "video" | "gif" | "fallback";

/**
 * Drop assets into `public/hero/`:
 * - **Video (best):** `loop.webm` and/or `loop.mp4` (H.264, short loop, keep files small for mobile).
 * - **GIF:** `loop.gif` (used if video missing or fails; GIFs are heavier than video).
 * - **Optional poster (first frame):** `poster.jpg` — shown before video plays; also helps LCP.
 *
 * If nothing is there, the original CSS/SVG hero graphic is shown.
 */
export function HeroPanelMedia() {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<MediaMode>("video");

  const onVideoError = useCallback(() => {
    setMode("gif");
  }, []);

  const onGifError = useCallback(() => {
    setMode("fallback");
  }, []);

  if (prefersReducedMotion) {
    return <HeroEnergyVisual />;
  }

  if (mode === "fallback") {
    return <HeroEnergyVisual />;
  }

  if (mode === "gif") {
    return (
      <div className="relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden sm:min-h-[380px]">
        <Image
          src="/hero/loop.gif"
          alt=""
          fill
          className="object-cover"
          unoptimized
          sizes="(max-width: 1024px) 100vw, 40vw"
          onError={onGifError}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-[#030712]/40"
          aria-hidden
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden sm:min-h-[380px]">
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero/poster.jpg"
        onError={onVideoError}
        aria-label="HiOctane hero animation"
      >
        <source src="/hero/loop.webm" type="video/webm" />
        <source src="/hero/loop.mp4" type="video/mp4" />
      </video>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/70 via-transparent to-[#030712]/30"
        aria-hidden
      />
    </div>
  );
}
