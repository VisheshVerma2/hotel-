import Link from "next/link";
import { ArrowRight, Waves, Sparkle, UtensilsCrossed } from "lucide-react";
import HeroTitle from "@/components/HeroTitle";
import HeroScene from "@/components/HeroSceneLoader";
import HeroVideo from "@/components/HeroVideo";
import RiverRipple from "@/components/RiverRipple";
import ChhatriDivider from "@/components/ChhatriDivider";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import PlaceholderArt from "@/components/PlaceholderArt";
import RoomCard from "@/components/RoomCard";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import rooms from "@/data/rooms.json";
import experiences from "@/data/experiences.json";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-bg">
        <PlaceholderArt tone="night" src="https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg" alt="Orchha Resort at dusk beside the Betwa River" className="absolute inset-0" />
        <HeroVideo />
        <HeroScene />
        <RiverRipple className="bottom-0 h-1/2 opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-bg" />

        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <Reveal delay={0.1}>
            <p className="eyebrow mb-6">Orchha · Madhya Pradesh · Est. Riverside 1531</p>
          </Reveal>
          <HeroTitle className="title-huge text-ivory">Orchha Resort</HeroTitle>
          <Reveal delay={0.6}>
            <p className="font-accent mt-6 max-w-xl text-2xl text-champagne italic md:text-3xl">
              Where the Betwa meets the palace, and time slows to a whisper.
            </p>
          </Reveal>
          <Reveal delay={0.9} className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton href="/book">Book Now</MagneticButton>
            <MagneticButton href="/about" variant="outline">
              Explore The Palace
            </MagneticButton>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-ivory/70">
          <span className="eyebrow text-[9px]">Scroll Down</span>
          <span className="h-10 w-px animate-pulse bg-gold/60" />
        </div>
      </section>

      <ChhatriDivider className="bg-bg" />

      {/* WELCOME / ABOUT */}
      <section className="bg-bg px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto grid max-w-[1500px] items-center gap-16 md:grid-cols-2">
          <Reveal as="mask">
            <p className="eyebrow mb-6">The Palace</p>
            <h2 className="font-display text-4xl leading-tight text-ivory md:text-6xl">
              A royal residence, reimagined as a sanctuary beside the river.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Orchha Resort rises where the Bundela kings once built their
              cenotaphs — a skyline of sandstone chhatris silhouetted against
              the Betwa at dusk. Every corridor is lined with hand-painted
              frescoes, every suite opens onto water, and every evening ends
              the same way it has for centuries: in gold light, on a terrace,
              beside the river.
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.25em] text-gold uppercase"
            >
              Discover Our Story
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ROOMS PREVIEW - horizontal scroll gallery */}
      <section className="bg-bg-secondary py-28 md:py-36">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4">Rooms &amp; Suites</p>
              <h2 className="font-display text-4xl text-ivory md:text-6xl">
                Sleep inside <span className="title-script text-gold">a fresco</span>
              </h2>
            </div>
            <Link
              href="/rooms"
              className="text-[11px] tracking-[0.25em] text-ivory/80 uppercase hover:text-gold"
            >
              View All Rooms →
            </Link>
          </Reveal>
        </div>
        <div className="scrollbar-hide flex gap-6 overflow-x-auto px-6 pb-6 md:px-10 [&::-webkit-scrollbar]:hidden">
          {rooms.map((room, i) => (
            <RoomCard key={room.slug} room={room} index={i} />
          ))}
        </div>
      </section>

      {/* RIVER EXPERIENCE */}
      <section className="relative overflow-hidden bg-bg py-32 md:py-44">
        <RiverRipple className="opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <Waves className="mx-auto mb-6 text-gold" size={32} />
            <p className="eyebrow mb-6">Beside The Betwa</p>
            <h2 className="font-display text-4xl leading-tight text-ivory md:text-6xl">
              The river is not a view. It is the rhythm of your stay.
            </h2>
            <p className="font-accent mx-auto mt-8 max-w-2xl text-xl text-champagne italic md:text-2xl">
              Mist at dawn, gold at dusk, and the quiet sound of water against
              stone all night long.
            </p>
          </Reveal>
        </div>
      </section>

      <ChhatriDivider flip className="bg-bg" />

      {/* DINING + SPA teasers */}
      <section className="grid bg-bg-secondary md:grid-cols-2">
        {[
          {
            href: "/dining",
            icon: UtensilsCrossed,
            eyebrow: "Dining",
            title: "Bundelkhandi Fare, Candlelit Terraces",
            tone: "gold" as const,
            src: "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
          },
          {
            href: "/spa",
            icon: Sparkle,
            eyebrow: "Spa & Wellness",
            title: "Stone Baths and Riverside Rituals",
            tone: "stone" as const,
            src: "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group relative flex h-[520px] items-end overflow-hidden border border-gold/5 p-10 md:p-14"
          >
            <PlaceholderArt
              tone={item.tone}
              src={item.src}
              alt={item.title}
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
            <div className="relative z-10">
              <item.icon className="mb-4 text-gold" size={26} />
              <p className="eyebrow mb-3">{item.eyebrow}</p>
              <h3 className="font-display max-w-sm text-3xl text-ivory md:text-4xl">
                {item.title}
              </h3>
              <span className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.25em] text-gold uppercase">
                Discover <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* EXPERIENCES */}
      <section className="bg-bg px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1500px]">
          <Reveal className="mb-16 text-center">
            <p className="eyebrow mb-4">Experiences</p>
            <h2 className="font-display text-4xl text-ivory md:text-6xl">
              Every scroll, a new hour of the day
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-gold/10 bg-gold/10 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp, i) => (
              <Reveal key={exp.title} delay={i * 0.05} className="bg-bg p-10">
                <p className="eyebrow mb-4 text-gold/70">{exp.tag}</p>
                <h3 className="font-display mb-3 text-2xl text-ivory">
                  {exp.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {exp.description}
                </p>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <MagneticButton href="/experiences" variant="outline">
              All Experiences
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-bg-secondary py-28 md:py-36">
        <Reveal className="mb-14 px-6 text-center md:px-10">
          <p className="eyebrow mb-4">Testimonials</p>
          <h2 className="font-display text-4xl text-ivory md:text-6xl">
            Guests Remember The Silence
          </h2>
        </Reveal>
        <TestimonialMarquee />
      </section>

      {/* WEDDING CTA BANNER */}
      <section className="relative flex h-[70vh] items-center justify-center overflow-hidden">
        <PlaceholderArt tone="dusk" src="https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg" alt="Wedding ceremony at Orchha Resort" className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/70" />
        <Reveal className="relative z-10 px-6 text-center">
          <p className="eyebrow mb-5">Weddings &amp; Celebrations</p>
          <h2 className="font-display max-w-3xl text-4xl text-ivory md:text-6xl">
            Say your vows where kings once watched the river
          </h2>
          <div className="mt-10">
            <MagneticButton href="/weddings">Plan Your Wedding</MagneticButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
