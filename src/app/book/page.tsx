import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ChhatriDivider from "@/components/ChhatriDivider";
import Reveal from "@/components/Reveal";
import BookingWidget from "@/components/BookingWidget";
import PlaceholderArt from "@/components/PlaceholderArt";

export const metadata: Metadata = {
  title: "Book Now",
  description:
    "Book your stay at Orchha Resort — choose your dates, guests and suite for a riverside stay on the Betwa.",
};

const bookingImage = "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg";

export default function BookPage() {
  return (
    <>
      <PageHero eyebrow="Reservations" title="Book Your Stay" tone="gold" image="https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg" />
      <ChhatriDivider />
      <section className="bg-bg px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-2">
          <Reveal>
            <BookingWidget />
          </Reveal>
          <Reveal delay={0.15}>
            <PlaceholderArt tone="gold" src={bookingImage} alt="Orchha Resort" className="aspect-video w-full" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
