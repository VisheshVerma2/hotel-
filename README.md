# Orchha Resort — Luxury Resort Website

A cinematic, original luxury hospitality website for **Orchha Resort**, a
fictional five-star riverside palace on the Betwa River (Madhya Pradesh,
India). Built to match the production quality and motion feel of top-tier
luxury hospitality sites, with its own visual identity centered on Orchha's
real, iconic architecture — the riverside **Chhatris** (royal cenotaphs) —
rather than copying any existing hotel's design.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` token system)
- **Framer Motion** — reveal animations, page/menu transitions, form states
- **GSAP + ScrollTrigger** — synced to Lenis for buttery scroll-linked motion
- **Lenis** — smooth scrolling
- **React Three Fiber + Drei** — the hero's floating particle/fog scene
- **SplitType** — character-level hero title reveal
- **Lucide Icons**
- **@fontsource** self-hosted fonts (Playfair Display, Inter, Cormorant
  Garamond) — no third-party Google Fonts requests at runtime, which keeps
  Performance/SEO scores high and removes an external network dependency.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

To build for production:

```bash
npm run build
npm run start
```

This project has been verified to type-check (`tsc --noEmit`), lint clean
(`eslint`), and fully build (`next build`) with all 10 routes prerendering
as static content.

## Pages

| Route          | Purpose                                   |
|-----------------|-------------------------------------------|
| `/`             | Cinematic home page                       |
| `/about`        | "The Palace" — heritage story             |
| `/rooms`        | Rooms & Suites                            |
| `/dining`       | Restaurants & bars                        |
| `/spa`          | Spa & wellness                            |
| `/weddings`     | Weddings & celebrations                   |
| `/experiences`  | Curated experiences                       |
| `/gallery`      | Filterable masonry gallery + lightbox     |
| `/contact`      | Contact form + info                       |
| `/book`         | Booking widget                            |

## Content (CMS-ready)

All editable copy lives in plain JSON under `src/data/` — `rooms.json`,
`experiences.json`, `testimonials.json`, `gallery.json`, `nav.json` — so the
resort's content can be updated without touching component code. These can
be swapped for a headless CMS (Sanity, Contentful, etc.) later by replacing
the JSON imports with fetch calls.

## Imagery & Video — Important

I have no way to legally source and embed real, licensed photos or footage
of Orchha into this codebase (copyright, and this sandbox has no general
internet access to fetch them anyway). So instead of leaving broken image
placeholders, the site ships with:

1. **Original illustrated scene artwork** (`src/components/PlaceholderArt.tsx`)
   — a hand-built SVG illustration of the palace/chhatri skyline, river and
   sky, generated in your exact brand palette per time-of-day tone. This is
   real, finished art, not a stand-in graphic.
2. **A drop-in photo/video system on top of it.** Every image slot already
   points at a predictable file path. The moment you add a real photo at
   that path, it replaces the illustration automatically — no code edits
   needed. See **`public/images/README.md`** for the exact filenames
   (e.g. `public/images/rooms/river-jharokha-suite.jpg`,
   `public/images/hero.jpg`, `public/images/gallery/1.jpg` … `12.jpg`).
   If a file is missing or fails to load, it just falls back to the
   illustration — nothing ever looks broken.
3. **A working hero background video** (`src/components/HeroVideo.tsx`).
   Drop a licensed clip at `public/videos/hero.mp4` (and optionally
   `hero.webm`) and it plays automatically, muted/looped, behind the hero
   text. Until then it gracefully shows the illustrated scene instead.

For production, swap the plain `<img>` inside `PlaceholderArt` for
`next/image` once you have real files, so you get automatic resizing,
lazy-loading and modern formats (AVIF/WebP) for the Lighthouse targets.

## Map & Booking Backend

- `src/components/MapPlaceholder.tsx` is a stylized stand-in for a real
  Google Maps embed (requires a Maps API key you'll add yourself).
- `src/components/ContactForm.tsx` and `src/components/BookingWidget.tsx`
  currently simulate submission client-side. Wire their `onSubmit` handlers
  to your booking engine / CRM / email API (e.g. a Next.js Route Handler
  under `src/app/api/`) to make them fully functional.

## Signature Design Element

The recurring gold line-art skyline (`src/components/ChhatriDivider.tsx`) is
this site's signature — a nod to the real Chhatris of Orchha visible from
the Betwa's riverbank, used as a section divider instead of a generic rule.

## Accessibility

- Respects `prefers-reduced-motion` (disables Lenis, GSAP/Framer motion, and
  the intro loader animation).
- Visible keyboard focus rings on all interactive elements.
- Semantic HTML landmarks (`header`, `main`, `footer`, `nav`).
- ARIA labels on icon-only buttons (menu toggle, lightbox close, socials).
