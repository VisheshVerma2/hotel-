import testimonials from "@/data/testimonials.json";

export default function TestimonialMarquee() {
  const loop = [...testimonials, ...testimonials];
  return (
    <div className="overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-8 hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <div
            key={i}
            className="w-[360px] shrink-0 border border-gold/10 bg-bg-secondary/60 p-8"
          >
            <p className="font-accent text-lg leading-relaxed text-champagne italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="gold-rule my-5" />
            <p className="text-xs tracking-[0.15em] text-ivory uppercase">
              {t.name}
            </p>
            <p className="text-xs text-muted">{t.origin}</p>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
