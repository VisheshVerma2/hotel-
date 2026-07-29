"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import PlaceholderArt from "./PlaceholderArt";
import gallery from "@/data/gallery.json";

const categories = ["All", ...Array.from(new Set(gallery.map((g) => g.category)))];
const tones = ["dusk", "river", "gold", "stone", "night"] as const;
const galleryImages = [
  "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
  "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1",
  "https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg"
];

export default function GalleryGrid() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = gallery.filter((g) => active === "All" || g.category === active);

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 text-[11px] tracking-[0.2em] uppercase transition-colors ${
              active === cat
                ? "bg-gold text-bg"
                : "border border-gold/30 text-ivory/70 hover:border-gold hover:text-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setLightbox(item.id)}
            className="group relative block w-full overflow-hidden break-inside-avoid"
            style={{ height: 260 + (item.id % 3) * 90 }}
          >
            <PlaceholderArt
              tone={tones[i % tones.length]}
              label={item.title}
              src={galleryImages[i % galleryImages.length]}
              alt={item.title}
              className="h-full transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
          >
            <button
              aria-label="Close"
              className="absolute top-6 right-6 text-ivory hover:text-gold"
              onClick={() => setLightbox(null)}
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="h-[70vh] w-full max-w-4xl"
            >
              <PlaceholderArt
                tone={tones[lightbox % tones.length]}
                label={gallery.find((g) => g.id === lightbox)?.title}
                src={galleryImages[lightbox % galleryImages.length]}
                alt={gallery.find((g) => g.id === lightbox)?.title}
                className="h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
