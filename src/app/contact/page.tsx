import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ChhatriDivider from "@/components/ChhatriDivider";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import MapPlaceholder from "@/components/MapPlaceholder";
import PlaceholderArt from "@/components/PlaceholderArt";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Orchha Resort — reservations, directions and concierge enquiries for our riverside palace on the Betwa.",
};

const cards = [
  { icon: MapPin, label: "Address", value: "Kanchana Ghat Road, Orchha, MP 472246" },
  { icon: Phone, label: "Reservations", value: "+91 762-400-1100" },
  { icon: Mail, label: "Email", value: "reservations@orchharesort.com" },
  { icon: Clock, label: "Check-in / Check-out", value: "2:00 PM / 12:00 PM" },
];

const contactImage = "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1";

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Reach The Palace" tone="river" image="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1" />
      <ChhatriDivider />

      <section className="bg-bg px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-6">Send an Enquiry</p>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.15} className="flex flex-col gap-8">
            <div className="h-64 w-full">
              <PlaceholderArt tone="river" src={contactImage} alt="Orchha Resort" className="h-full" />
            </div>
            <div className="grid grid-cols-1 gap-px overflow-hidden border border-gold/10 bg-gold/10 sm:grid-cols-2">
              {cards.map((c) => (
                <div key={c.label} className="bg-bg p-6">
                  <c.icon size={20} className="mb-3 text-gold" />
                  <p className="text-[11px] tracking-[0.15em] text-muted uppercase">
                    {c.label}
                  </p>
                  <p className="mt-1 text-sm text-ivory">{c.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
