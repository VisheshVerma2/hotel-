"use client";

import { useState } from "react";

/**
 * Drop a licensed hero clip at /public/videos/hero.mp4 (and an optional
 * /public/videos/hero.webm) to activate this. Until then — or if the file
 * is missing/fails to load — it quietly falls back to the illustrated
 * scene already rendered behind it, so the hero never looks broken.
 */
export default function HeroVideo() {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      onError={() => setFailed(true)}
      aria-hidden="true"
    >
      <source src="/videos/hero.webm" type="video/webm" />
      <source src="/videos/hero.mp4" type="video/mp4" />
    </video>
  );
}
