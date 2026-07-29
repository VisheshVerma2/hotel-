import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderArt from "@/components/PlaceholderArt";
import ChhatriDivider from "@/components/ChhatriDivider";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Spa & Wellness",
  description:
    "The Betwa Spa at Orchha Resort — stone bath rituals, riverside wellness, and treatments rooted in Ayurvedic tradition.",
};

const treatments = [
  { name: "Betwa Stone Ritual", duration: "90 min", body: "Warm river stones and sesame oil, in the tradition of Bundelkhandi healers." },
  { name: "Royal Abhyanga", duration: "75 min", body: "A four-hand Ayurvedic massage performed in a candlelit sandstone chamber." },
  { name: "Sandalwood Steam Ceremony", duration: "45 min", body: "A quiet steam ritual with sandalwood and vetiver, before or after any treatment." },
  { name: "Riverside Sound Bath", duration: "60 min", body: "Himalayan bowls beneath an open pavilion, timed to the sound of the Betwa." },
];

export default function SpaPage() {
  return (
    <>
      <PageHero eyebrow="Spa & Wellness" title="The Betwa Spa" tone="stone" image="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1" />
      <ChhatriDivider />

      <section className="bg-bg px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] items-center gap-14 md:grid-cols-2">
          <Reveal as="mask" className="h-[420px] w-full">
            <PlaceholderArt tone="stone" label="Wellness Rituals" src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1" alt="The Betwa Spa" className="h-full" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow mb-6">Wellness Rituals</p>
            <h2 className="font-display text-3xl leading-tight text-ivory md:text-5xl">
              An immersive sanctuary of stone, steam and silence
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              The Betwa Spa is carved into the palace&rsquo;s original stone
              foundations, lit only by candlelight and the reflection off the
              river below. Each ritual draws on Ayurvedic practice and the
              healing traditions of Bundelkhand, personalised to your stay.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-secondary px-6 py-24 md:px-10">
        <Reveal className="mb-14 text-center">
          <p className="eyebrow mb-4">Signature Treatments</p>
          <h2 className="font-display text-3xl text-ivory md:text-5xl">Rituals & Ceremonies</h2>
        </Reveal>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-px overflow-hidden border border-gold/10 bg-gold/10 sm:grid-cols-2">
          {treatments.map((t) => (
            <div key={t.name} className="bg-bg-secondary p-10">
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="font-display text-xl text-ivory">{t.name}</h3>
                <span className="text-xs tracking-[0.15em] text-gold uppercase">{t.duration}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-8 bg-bg px-6 py-24 text-center">
        <h2 className="font-display text-3xl text-ivory md:text-5xl">
          Reserve your ritual
        </h2>
        <MagneticButton href="/contact">Book a Treatment</MagneticButton>
      </section>
    </>
  );
}
