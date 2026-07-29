"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Tone = "dusk" | "stone" | "river" | "gold" | "night";

/**
 * Palette per time-of-day tone, pulled directly from the brand tokens
 * (gold #C6A45A, champagne #EFE6D2, river #5B7384, accent #876B42).
 */
const skies: Record<Tone, { top: string; mid: string; bottom: string; sun: string }> = {
  dusk: { top: "#f0ebe3", mid: "#e8e1d5", bottom: "#f8f6f3", sun: "#7593a9" },
  gold: { top: "#f5ede0", mid: "#e8dcc8", bottom: "#f8f6f3", sun: "#d4c4a8" },
  stone: { top: "#f0ebe3", mid: "#e5e0d5", bottom: "#f8f6f3", sun: "#7593a9" },
  river: { top: "#e8f0f5", mid: "#d5e5f0", bottom: "#f8f6f3", sun: "#5b7384" },
  night: { top: "#e8e8e8", mid: "#d5d5d5", bottom: "#f8f6f3", sun: "#6b6b6b" },
};

export default function PlaceholderArt({
  tone = "dusk",
  label,
  className,
  src,
  alt,
}: {
  tone?: Tone;
  label?: string;
  className?: string;
  /** Optional path to a real photo, e.g. "/images/rooms/river-suite.jpg".
   *  Drop the file in /public and it displays automatically; if it's
   *  missing or fails to load, the illustrated scene shows instead. */
  src?: string;
  alt?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const s = skies[tone];
  const uid = tone;

  return (
    <div className={cn("relative flex h-full w-full items-end overflow-hidden", className)}>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={s.top} />
            <stop offset="55%" stopColor={s.mid} />
            <stop offset="100%" stopColor={s.bottom} />
          </linearGradient>
          <radialGradient id={`sun-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={s.sun} stopOpacity="0.9" />
            <stop offset="100%" stopColor={s.sun} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`water-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={s.sun} stopOpacity="0.25" />
            <stop offset="100%" stopColor={s.bottom} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* sky */}
        <rect width="800" height="500" fill={`url(#sky-${uid})`} />
        {/* sun / moon glow */}
        <circle cx="400" cy="230" r="160" fill={`url(#sun-${uid})`} />
        <circle cx="400" cy="230" r="34" fill={s.sun} opacity="0.85" />

        {/* distant hills */}
        <path d="M0,300 Q200,260 400,290 T800,280 L800,340 L0,340 Z" fill={s.mid} opacity="0.5" />

        {/* Orchha skyline: chhatris (cenotaph domes) + palace facade, silhouette */}
        <g fill="none" stroke={s.sun} strokeWidth="1.2" opacity="0.85">
          <path d="M40,340 L40,260 L75,260 L75,225 Q75,205 95,205 Q115,205 115,225 L115,260 L165,260 L165,215 Q165,185 200,185 Q235,185 235,215 L235,260 L290,260 L290,235 Q290,218 305,218 Q320,218 320,235 L320,260 L380,260 L380,175 Q380,135 435,135 Q490,135 490,175 L490,260 L545,260 L545,230 Q545,210 565,210 Q585,210 585,230 L585,260 L650,260 L650,205 Q650,170 700,170 Q750,170 750,205 L750,260 L800,260" />
        </g>
        <g fill={s.mid} opacity="0.9">
          <rect x="40" y="260" width="760" height="80" />
        </g>
        {/* palace windows / jharokha lights */}
        <g fill={s.sun} opacity="0.55">
          <circle cx="120" cy="290" r="2.5" />
          <circle cx="200" cy="285" r="2.5" />
          <circle cx="320" cy="295" r="2.5" />
          <circle cx="435" cy="280" r="3" />
          <circle cx="565" cy="290" r="2.5" />
          <circle cx="700" cy="285" r="2.5" />
        </g>

        {/* river with reflection */}
        <rect x="0" y="340" width="800" height="160" fill={`url(#water-${uid})`} />
        <g stroke={s.sun} strokeWidth="0.6" opacity="0.3">
          <path d="M0,380 Q200,370 400,382 T800,375" />
          <path d="M0,420 Q200,410 400,422 T800,415" />
          <path d="M0,460 Q200,452 400,462 T800,455" />
        </g>
      </svg>

      {src && !imgFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? label ?? ""}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <span className="absolute inset-0 noise-veil" />
      {label && (
        <span className="eyebrow relative z-10 p-6 text-gold/80">{label}</span>
      )}
    </div>
  );
}
