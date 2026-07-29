import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderArt from "@/components/PlaceholderArt";
import MagneticButton from "@/components/MagneticButton";
import ChhatriDivider from "@/components/ChhatriDivider";
import { Check } from "lucide-react";
import rooms from "@/data/rooms.json";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore the Rooms and Suites of Orchha Resort — river-facing balconies, fort views, and the signature Maharaja Royal Suite.",
};

const tones = ["dusk", "river", "gold", "stone"] as const;
const roomImages = [
  "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
  "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1",
  "https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg"
];

export default function RoomsPage() {
  return (
    <>
      <PageHero eyebrow="Rooms & Suites" title="Where You'll Stay" tone="river" image="https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg" />
      <ChhatriDivider />

      <section className="bg-bg px-6 py-20 md:px-10">
        {rooms.map((room, i) => (
          <div
            key={room.slug}
            id={room.slug}
            className="scroll-mt-28 border-b border-gold/10 py-16 first:pt-0 last:border-none md:py-24"
          >
            <div
              className={`mx-auto grid max-w-[1500px] items-center gap-14 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal as="mask" className="h-[380px] w-full md:h-[480px]">
                <PlaceholderArt
                  tone={tones[i % tones.length]}
                  label={room.view}
                  src={roomImages[i % roomImages.length]}
                  alt={room.name}
                  className="h-full"
                />
              </Reveal>
              <Reveal delay={0.15}>
                <p className="eyebrow mb-4">{room.view}</p>
                <h2 className="font-display text-3xl text-ivory md:text-5xl">
                  {room.name}
                </h2>
                <p className="mt-3 text-xs tracking-[0.2em] text-muted uppercase">
                  {room.size} · {room.occupancy}
                </p>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
                  {room.description}
                </p>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-ivory/80">
                      <Check size={14} className="text-gold" /> {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <span className="font-display text-xl text-gold">{room.price}</span>
                  <MagneticButton href="/book">Reserve This Room</MagneticButton>
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-bg-secondary px-6 py-24 text-center">
        <Reveal>
          <p className="eyebrow mb-4">Not sure which suite?</p>
          <h2 className="font-display mb-8 text-3xl text-ivory md:text-5xl">
            Our concierge will help you choose
          </h2>
          <MagneticButton href="/contact" variant="outline">
            Speak With Concierge
          </MagneticButton>
        </Reveal>
      </section>
    </>
  );
}
