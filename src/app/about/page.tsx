import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderArt from "@/components/PlaceholderArt";
import ChhatriDivider from "@/components/ChhatriDivider";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "The Palace",
  description:
    "The story of Orchha Resort — a heritage riverside palace on the Betwa, born from Bundela architecture and slow luxury.",
};

const chapters = [
  {
    eyebrow: "1531 · Origins",
    title: "Built in the shadow of kings",
    body: "Orchha Resort stands where the Bundela dynasty once ruled from sandstone ramparts above the Betwa. The palace that now welcomes guests was restored stone by stone, preserving the frescoed ceilings and jharokha balconies of its royal past.",
    tone: "stone" as const,
    image: "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
  },
  {
    eyebrow: "The Restoration",
    title: "A decade spent listening to the building",
    body: "Master craftsmen from Bundelkhand were commissioned to restore hand-painted motifs, marble inlay and carved sandstone jaalis using the same techniques their ancestors used centuries ago — nothing recreated, everything remembered.",
    tone: "gold" as const,
    image: "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
  },
  {
    eyebrow: "Today",
    title: "A sanctuary for the unhurried",
    body: "Every room opens toward the river. Every evening, the cenotaphs across the water catch the last gold light. Orchha Resort was built for travellers who have run out of places that still feel this quiet.",
    tone: "river" as const,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="The Palace" title="Our Story" tone="stone" image="https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg" />
      <ChhatriDivider />

      {chapters.map((c, i) => (
        <section key={c.title} className="bg-bg px-6 py-24 md:px-10 md:py-32">
          <div
            className={`mx-auto grid max-w-[1500px] items-center gap-14 md:grid-cols-2 ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <Reveal as="mask" className="w-full">
              <PlaceholderArt tone={c.tone} label={c.eyebrow} src={c.image} alt={c.title} className="aspect-video" />
            </Reveal>
            <Reveal delay={0.15}>
              <p className="eyebrow mb-6">{c.eyebrow}</p>
              <h2 className="font-display text-3xl leading-tight text-ivory md:text-5xl">
                {c.title}
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
                {c.body}
              </p>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-bg-secondary px-6 py-28 text-center md:py-36">
        <Reveal>
          <p className="font-accent mx-auto max-w-3xl text-3xl leading-relaxed text-champagne italic md:text-4xl">
            &ldquo;We did not want to build a hotel that looked like a palace.
            We wanted to return a palace to the business of hospitality.&rdquo;
          </p>
          <p className="eyebrow mt-8">Founder, Orchha Resort</p>
        </Reveal>
      </section>

      <section className="flex flex-col items-center gap-8 bg-bg px-6 py-24 text-center">
        <h2 className="font-display text-3xl text-ivory md:text-5xl">
          Come see it for yourself
        </h2>
        <MagneticButton href="/book">Book Your Stay</MagneticButton>
      </section>
    </>
  );
}
