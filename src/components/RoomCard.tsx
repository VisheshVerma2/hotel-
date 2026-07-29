"use client";

import { useRef } from "react";
import Link from "next/link";
import PlaceholderArt from "./PlaceholderArt";

type Room = {
  slug: string;
  name: string;
  size: string;
  occupancy: string;
  view: string;
  description: string;
  price: string;
};

export default function RoomCard({ room, index }: { room: Room; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const tones = ["dusk", "river", "gold", "stone"] as const;
  const roomImages = [
    "https://r1imghtlak.mmtcdn.com/882b4262-20de-4e97-860c-b0f526f1b7a2.png?output-quality=75&downsize=328:180&output-format=jpg",
    "https://assets.cntraveller.in/photos/60b9efcbe1b212c19a8167d8/1:1/w_768,h_768,c_limit/The%20cenotaphs%20from%20across%20the%20Betwa%20river-1316292208-1366x768.jpg",
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/b8/c0/8a/full-view.jpg?w=1200&h=-1&s=1",
    "https://www.heritagehotelsofindia.com/pictures/hotels/gallery/276_3760.jpg"
  ];

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${
      -py * 8
    }deg) translateY(-6px)`;
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <Link href={`/rooms#${room.slug}`} className="group block shrink-0">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative h-[420px] w-[320px] overflow-hidden border border-gold/10 transition-transform duration-300 ease-out will-change-transform sm:w-[360px]"
      >
        <PlaceholderArt
          tone={tones[index % tones.length]}
          className="h-full"
          src={roomImages[index % roomImages.length]}
          alt={room.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="eyebrow mb-2">{room.view}</p>
          <h3 className="font-display text-2xl text-ivory">{room.name}</h3>
          <p className="mt-2 text-xs text-muted">
            {room.size} · {room.occupancy}
          </p>
          <p className="mt-4 text-[11px] tracking-[0.2em] text-gold uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {room.price} →
          </p>
        </div>
      </div>
    </Link>
  );
}
