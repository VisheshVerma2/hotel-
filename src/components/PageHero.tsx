import PlaceholderArt from "./PlaceholderArt";
import HeroTitle from "./HeroTitle";

type Tone = "dusk" | "stone" | "river" | "gold" | "night";

export default function PageHero({
  eyebrow,
  title,
  tone = "dusk",
  image,
}: {
  eyebrow: string;
  title: string;
  tone?: Tone;
  image?: string;
}) {
  return (
    <section className="relative flex h-[62vh] min-h-[420px] w-full items-center justify-center overflow-hidden">
      <PlaceholderArt tone={tone} src={image} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-black/40" />
      <div className="relative z-10 px-6 text-center">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <HeroTitle
          as="h1"
          className="font-display text-5xl text-ivory md:text-8xl"
        >
          {title}
        </HeroTitle>
      </div>
    </section>
  );
}
