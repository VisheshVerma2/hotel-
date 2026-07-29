import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderArt from "@/components/PlaceholderArt";
import ChhatriDivider from "@/components/ChhatriDivider";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Weddings",
  description:
    "Host your wedding at Orchha Resort — riverside ceremonies against a skyline of royal cenotaphs, with bespoke packages and planning.",
};

const timeline = [
  { time: "First Light", title: "Mehndi by the River", body: "A morning ceremony on the sandstone ghats as the mist lifts off the Betwa." },
  { time: "Golden Hour", title: "Vows on the Terrace", body: "Ceremony staged against the silhouette of the Chhatris, timed to sunset." },
  { time: "Evening", title: "Feast in the Durbar Hall", body: "A candlelit banquet beneath restored frescoes, with live Bundelkhandi folk music." },
  { time: "Night", title: "Fireworks Over the Water", body: "A closing display reflected across the river for every guest to remember." },
];

const packages = [
  { name: "Intimate Riverside", guests: "Up to 40 guests", body: "A private terrace ceremony with a curated dinner for close family.", image: "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg" },
  { name: "The Palace Wedding", guests: "Up to 150 guests", body: "Full palace buyout, multi-day celebration, dedicated wedding concierge.", image: "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg" },
  { name: "Royal Celebration", guests: "150+ guests", body: "Complete grounds and river-ghat access, fireworks, and a private boat procession.", image: "https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg" },
];

export default function WeddingsPage() {
  return (
    <>
      <PageHero eyebrow="Weddings & Celebrations" title="Married By The River" tone="dusk" image="https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg" />
      <ChhatriDivider />

      <section className="bg-bg px-6 py-24 text-center md:px-10">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow mb-4">A Day, In Four Chapters</p>
          <p className="font-accent text-2xl leading-relaxed text-champagne italic md:text-3xl">
            Every wedding at Orchha Resort follows the light — from the first
            mist on the water to fireworks reflected across it.
          </p>
        </Reveal>
      </section>

      <section className="bg-bg-secondary px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px overflow-hidden border border-gold/10 bg-gold/10 md:grid-cols-4">
          {timeline.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08} className="bg-bg-secondary p-8">
              <p className="eyebrow mb-3 text-gold/70">{t.time}</p>
              <h3 className="font-display mb-3 text-xl text-ivory">{t.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{t.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-bg px-6 py-24 md:px-10">
        <Reveal className="mb-14 text-center">
          <p className="eyebrow mb-4">Packages</p>
          <h2 className="font-display text-3xl text-ivory md:text-5xl">Choose Your Celebration</h2>
        </Reveal>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} className="border border-gold/10 p-10">
              <PlaceholderArt tone={i === 1 ? "gold" : "dusk"} src={p.image} alt={p.name} className="mb-6 h-40" />
              <h3 className="font-display mb-2 text-2xl text-ivory">{p.name}</h3>
              <p className="mb-4 text-xs tracking-[0.15em] text-gold uppercase">{p.guests}</p>
              <p className="text-sm leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-8 bg-bg-secondary px-6 py-24 text-center">
        <h2 className="font-display text-3xl text-ivory md:text-5xl">
          Begin planning your day
        </h2>
        <MagneticButton href="/contact">Enquire About Weddings</MagneticButton>
      </section>
    </>
  );
}
