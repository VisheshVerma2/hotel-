import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ChhatriDivider from "@/components/ChhatriDivider";
import MagneticButton from "@/components/MagneticButton";
import PlaceholderArt from "@/components/PlaceholderArt";
import experiences from "@/data/experiences.json";

const tones = ["dusk", "river", "gold", "stone"] as const;
const experienceImages = [
  "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
  "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1",
  "https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg"
];

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Curated experiences at Orchha Resort — sunrise boat rides, heritage fort walks, riverside bonfires, and private picnics on the Betwa.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero eyebrow="Experiences" title="A Day At Orchha" tone="river" image="https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg" />
      <ChhatriDivider />

      <section className="bg-bg px-6 py-24 md:px-10">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="font-accent text-2xl leading-relaxed text-champagne italic md:text-3xl">
            From the first boat of the morning to the last ember of the
            bonfire, every hour at Orchha Resort is its own experience.
          </p>
        </Reveal>
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-8 md:grid-cols-2">
          {experiences.map((exp, i) => (
            <Reveal key={exp.title} delay={i * 0.05} className="grid items-center gap-6 md:grid-cols-2">
              <div className="order-2 md:order-1">
                <p className="eyebrow mb-4 text-gold/70">{exp.tag}</p>
                <h3 className="font-display mb-3 text-2xl text-ivory">{exp.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{exp.description}</p>
              </div>
              <div className="order-1 md:order-2">
                <PlaceholderArt
                  tone={tones[i % tones.length]}
                  src={experienceImages[i % experienceImages.length]}
                  alt={exp.title}
                  className="aspect-video w-full"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-8 bg-bg-secondary px-6 py-24 text-center">
        <h2 className="font-display text-3xl text-ivory md:text-5xl">
          Let our concierge build your itinerary
        </h2>
        <MagneticButton href="/contact">Plan My Stay</MagneticButton>
      </section>
    </>
  );
}
