"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";

export default function HeroTitle({
  as: Tag = "h1",
  className = "",
  children,
}: {
  as?: "h1" | "h2";
  className?: string;
  children: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const split = new SplitType(ref.current, { types: "chars" });

    if (reduced) {
      gsap.set(split.chars, { opacity: 1, y: 0 });
    } else {
      gsap.fromTo(
        split.chars,
        { opacity: 0, y: 60, rotateX: -40 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.1,
          stagger: 0.02,
          delay: 0.3,
          ease: "power4.out",
        }
      );
    }

    return () => split.revert();
  }, []);

  return (
    <Tag ref={ref} className={className} style={{ perspective: 600 }}>
      {children}
    </Tag>
  );
}
