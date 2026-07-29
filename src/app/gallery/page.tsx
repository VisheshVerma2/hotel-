import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ChhatriDivider from "@/components/ChhatriDivider";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the Orchha Resort gallery — architecture, rooms, river views, dining and weddings beside the Betwa.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments At Orchha" tone="gold" image="https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg" />
      <ChhatriDivider />
      <section className="bg-bg px-6 py-24 md:px-10">
        <GalleryGrid />
      </section>
    </>
  );
}
