"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;

    function onMove(e: MouseEvent) {
      x = e.clientX;
      y = e.clientY;
    }
    window.addEventListener("mousemove", onMove);

    let raf: number;
    function loop() {
      cx += (x - cx) * 0.12;
      cy += (y - cy) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate(${cx}px, ${cy}px)`;
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-3xl md:block"
      aria-hidden="true"
    />
  );
}
