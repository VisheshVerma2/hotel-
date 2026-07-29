import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderArt from "@/components/PlaceholderArt";
import ChhatriDivider from "@/components/ChhatriDivider";
import MagneticButton from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Riverstone, the resort's signature restaurant, and The Chhatri Bar — fine dining and Bundelkhandi heritage cuisine at Orchha Resort.",
};

const venues = [
  {
    name: "Riverstone",
    tag: "Signature Restaurant",
    tone: "gold" as const,
    image: "https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg",
    body: "An open sandstone pavilion above the water, serving reimagined Bundelkhandi classics alongside a seasonal tasting menu built around ingredients grown in the resort's own riverside garden.",
  },
  {
    name: "The Chhatri Bar",
    tag: "Rooftop Lounge",
    tone: "dusk" as const,
    image: "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
    body: "Named for the cenotaph skyline it overlooks, this rooftop bar pours regional spirits and hand-pressed cocktails as the sun drops behind the temples across the Betwa.",
  },
  {
    name: "Durbar Private Dining",
    tag: "Chef's Table",
    tone: "stone" as const,
    image: "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
    body: "A frescoed private chamber for up to ten guests, where the executive chef designs a bespoke multi-course journey through the flavours of Central India.",
  },
];

export default function DiningPage() {
  return (
    <>
      <PageHero eyebrow="Dining" title="Flavours of Bundelkhand" tone="gold" image="https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg" />
      <ChhatriDivider />

      <section className="bg-bg px-6 py-24 md:px-10">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">Gastronomic Philosophy</p>
          <p className="font-accent text-2xl leading-relaxed text-champagne italic md:text-3xl">
            Every dish begins with the river, the garden, and a recipe older
            than the palace itself.
          </p>
        </Reveal>

        <div className="mx-auto flex max-w-[1500px] flex-col gap-24">
          {venues.map((v, i) => (
            <div
              key={v.name}
              className={`grid items-center gap-14 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal as="mask" className="h-[380px] w-full md:h-[460px]">
                <PlaceholderArt tone={v.tone} label={v.tag} src={v.image} alt={v.name} className="h-full" />
              </Reveal>
              <Reveal delay={0.15}>
                <p className="eyebrow mb-4">{v.tag}</p>
                <h2 className="font-display text-3xl text-ivory md:text-5xl">{v.name}</h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">{v.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-center gap-8 bg-bg-secondary px-6 py-24 text-center">
        <p className="eyebrow">Reservations Recommended</p>
        <h2 className="font-display text-3xl text-ivory md:text-5xl">
          Reserve a table at Riverstone
        </h2>
        <MagneticButton href="/contact">Reserve a Table</MagneticButton>
      </section>
    </>
  );
}
