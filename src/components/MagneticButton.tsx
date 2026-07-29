"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

export default function MagneticButton({
  href,
  children,
  variant = "solid",
  className,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  }

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative inline-flex items-center gap-3 overflow-hidden px-8 py-4 text-[11px] tracking-[0.25em] uppercase transition-transform duration-300 ease-out",
        variant === "solid"
          ? "bg-gold text-bg hover:text-ivory"
          : "border border-gold/60 text-ivory hover:border-gold",
        className
      )}
    >
      {variant === "solid" && (
        <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
      )}
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
