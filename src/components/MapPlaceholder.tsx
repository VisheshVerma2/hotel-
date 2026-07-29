export default function MapPlaceholder() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-bg-secondary">
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="300" fill="var(--bg-secondary)" />
        <path
          d="M0,180 C80,160 120,220 200,190 C280,160 320,210 400,180 L400,300 L0,300 Z"
          fill="var(--river)"
          opacity="0.25"
        />
        {[...Array(6)].map((_, i) => (
          <line
            key={i}
            x1={i * 70}
            y1="0"
            x2={i * 70 + 40}
            y2="300"
            stroke="var(--gold)"
            strokeWidth="0.5"
            opacity="0.15"
          />
        ))}
        <circle cx="200" cy="130" r="7" fill="var(--gold)" />
        <circle cx="200" cy="130" r="14" fill="none" stroke="var(--gold)" strokeWidth="1">
          <animate attributeName="r" values="10;24;10" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0;0.8" dur="2.5s" repeatCount="indefinite" />
        </circle>
      </svg>
      <div className="absolute bottom-4 left-4 text-[10px] tracking-[0.15em] text-muted uppercase">
        Map preview — replace with Google Maps embed
      </div>
    </div>
  );
}
