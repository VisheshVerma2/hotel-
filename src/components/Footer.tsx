import Link from "next/link";
import { Camera, Users, PlayCircle } from "lucide-react";
import ChhatriDivider from "./ChhatriDivider";
import nav from "@/data/nav.json";

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-bg-secondary pt-4">
      <ChhatriDivider />
      <div className="mx-auto max-w-[1600px] px-6 pb-10 md:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-gold/10 pb-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <h3 className="font-display text-3xl text-ivory">Orchha Resort</h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A riverside palace on the banks of the Betwa, where Bundela
              heritage and slow luxury meet beneath a skyline of ancient
              cenotaphs.
            </p>
            <div className="mt-6 flex gap-4">
              {[Camera, Users, PlayCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-bg"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3 text-sm text-ivory/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li>Kanchana Ghat Road, Orchha</li>
              <li>Madhya Pradesh 472246, India</li>
              <li>+91 762-400-1100</li>
              <li>reservations@orchharesort.com</li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Newsletter</p>
            <p className="mb-4 text-sm text-muted">
              Stories from the river, before anyone else hears them.
            </p>
            <form className="flex border-b border-gold/40 pb-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-transparent text-sm text-ivory placeholder:text-muted/60 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[11px] tracking-[0.2em] text-gold uppercase"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-muted md:flex-row">
          <p>© {new Date().getFullYear()} Orchha Resort. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-gold">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
