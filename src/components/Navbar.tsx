"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import nav from "@/data/nav.json";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-gold/10 bg-bg/80 backdrop-blur-xl"
            : "bg-gradient-to-b from-black/40 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-[11px] tracking-[0.2em] text-ivory/90 uppercase"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="font-display absolute left-1/2 -translate-x-1/2 text-center text-xl tracking-[0.15em] text-ivory md:text-2xl"
          >
            Orchha Resort
            <span className="eyebrow mt-0.5 block text-[9px] tracking-[0.4em] text-gold/80">
              Betwa River
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-4 text-[11px] tracking-[0.2em] text-ivory/70 md:flex">
              <Link href="/contact" className="uppercase hover:text-gold">
                Contact
              </Link>
            </div>
            <Link
              href="/book"
              className="hidden rounded-sm border border-gold/70 px-5 py-2.5 text-[11px] tracking-[0.2em] text-gold uppercase transition-colors hover:bg-gold hover:text-bg sm:inline-block"
            >
              Book Now
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="text-ivory transition-colors hover:text-gold"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-8 md:px-20"
          >
            <nav className="flex flex-col gap-2">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display group flex items-baseline gap-4 py-2 text-4xl text-ivory transition-colors hover:text-gold sm:text-6xl md:text-7xl"
                  >
                    <span className="eyebrow text-base text-gold/50 not-italic">
                      0{i + 1}
                    </span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-12 flex gap-8 text-[11px] tracking-[0.2em] text-muted uppercase">
              <span>Orchha, Madhya Pradesh</span>
              <span>+91 762-400-1100</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
