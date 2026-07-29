type Props = { flip?: boolean; className?: string };

/**
 * The recurring signature motif of Orchha Resort: a thin gold line-art
 * silhouette of the Chhatris (royal cenotaphs) that define the Betwa
 * riverside skyline. Used between sections instead of a generic divider.
 */
export default function ChhatriDivider({ flip = false, className = "" }: Props) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden ${
        flip ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1600 140"
        preserveAspectRatio="none"
        className="h-24 w-full md:h-32"
      >
        <path
          d="M0,140 L0,90 L60,90 L60,60 Q60,40 80,40 Q100,40 100,60 L100,90 L180,90 L180,50 Q180,20 220,20 Q260,20 260,50 L260,90 L340,90 L340,70 Q340,55 355,55 Q370,55 370,70 L370,90 L460,90 L460,45 Q460,15 505,15 Q550,15 550,45 L550,90 L640,90 L640,65 Q640,48 660,48 Q680,48 680,65 L680,90 L780,90 L780,30 Q780,0 830,0 Q880,0 880,30 L880,90 L960,90 L960,65 Q960,48 980,48 Q1000,48 1000,65 L1000,90 L1090,90 L1090,45 Q1090,15 1135,15 Q1180,15 1180,45 L1180,90 L1260,90 L1260,70 Q1260,55 1275,55 Q1290,55 1290,70 L1290,90 L1370,90 L1370,50 Q1370,20 1410,20 Q1450,20 1450,50 L1450,90 L1540,90 L1540,60 Q1540,40 1560,40 Q1580,40 1580,60 L1580,90 L1600,90 L1600,140 Z"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.25"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
