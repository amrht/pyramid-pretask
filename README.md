# Pyramid Talent — Homepage Redesign

A premium, enterprise-grade redesign of the [Pyramid Talent homepage](https://pyramidci.com/talent-home-page/), built as a single responsive page with Next.js 16, TypeScript and Tailwind CSS v4. Content, proof points and messaging are kept faithful to the source — the visual experience and information architecture have been completely rethought.

> Submitted as the candidate task brief: *Homepage Redesign Assignment — Pyramid Talent Website Experience*.

---

## Tech stack

| Area | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router, RSC) | Static rendering, image/font optimization, great DX, perfect for a landing page. |
| Language | **TypeScript** | Strict types for a maintainable component library. |
| Styling | **Tailwind CSS v4** | Design-token-first workflow via `@theme`, zero runtime CSS-in-JS. |
| Motion | **Motion (`motion/react`)** | Modern fork of Framer Motion — scroll-linked transforms, variants, reduced-motion. |
| Scroll engine | **GSAP** + `ScrollTrigger` | Pin-and-scrub for the horizontal `Industries` explorer. |
| Smooth scrolling | **Lenis** (`lenis/react`) | Bridges GSAP and the browser scroll for a single, coherent scroll feel. |
| 3D | **Three.js** + **React Three Fiber** + **Drei** | Wireframe pyramid trio in the hero with cursor parallax + `<Float>` from Drei. |
| Carousel | **Embla Carousel** + autoplay plugin | Robust, accessible, performant testimonial carousel with snap, drag, autoplay. |
| Counters | **React CountUp** + **React Intersection Observer** | Animated stats triggered exactly when the section is in view. |
| Icons | **Lucide React** + inline brand SVGs | Tree-shakeable line icons; brand glyphs (LinkedIn / X / YouTube) inlined. |
| Utilities | `clsx`, `tailwind-merge` | Clean conditional class composition. |
| Fonts | `Inter` + `Instrument Serif` (italic) via `next/font` | Sans for clarity + serif italic accent for premium feel; self-hosted, no FOUT. |

No UI kit / template was used — every component is hand-built.

### Lenis ↔ GSAP integration

Lenis owns the scroll loop. GSAP's `ScrollTrigger` is wired to Lenis so pinning, scrubbing, and rAF tick from the same source — no fighting between two scroll engines:

```ts
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

---

## Getting started

```bash
# install
cd pyramid-talent
npm install

# dev
npm run dev   # http://localhost:3000

# production build
npm run build
npm start

# lint
npm run lint
```

Requires Node 20+ (developed on Node 22.x).

### Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, JSON-LD wrapper
│   ├── page.tsx            # Homepage composition + Organization schema
│   └── globals.css         # Design tokens, theme, utilities
├── components/
│   ├── Header.tsx          # Sticky nav, scroll-aware glass, mobile sheet
│   ├── Hero.tsx            # Motion-led hero, scroll parallax wrapper
│   ├── HeroCanvas.tsx      # Three.js (R3F + Drei) wireframe pyramids w/ parallax
│   ├── LogoMarquee.tsx     # Partnerships marquee (CSS-only, mask fade)
│   ├── Stats.tsx           # Animated counters (react-countup + IO)
│   ├── ValueProp.tsx       # Sticky narrative + scroll-linked timeline
│   ├── Services.tsx        # Tabbed click/keyboard service explorer
│   ├── Industries.tsx      # GSAP-pinned horizontal scroll (10 verticals)
│   ├── Testimonials.tsx    # Embla carousel with autoplay
│   ├── Resources.tsx       # Insights grid (cards w/ hover reveal)
│   ├── Pathways.tsx        # Dual entry: hire vs. find a job
│   ├── CTA.tsx             # Final call-to-action with parallax glow
│   ├── Footer.tsx          # Sitemap, address, social
│   ├── SmoothScroll.tsx    # Lenis + GSAP ScrollTrigger bridge
│   └── ui/
│       ├── Reveal.tsx      # Reusable scroll-reveal wrapper
│       ├── CountUp.tsx     # react-countup + react-intersection-observer wrapper
│       └── PyramidMark.tsx # Inline brand glyph
└── lib/
    ├── data.ts             # All site copy in one place
    └── utils.ts            # cn() helper
```

---

## Design approach

**Goal.** Make the page feel like it was made *for* enterprise buyers — confident, sharp, quiet. Avoid the tropes of staffing sites: stock smiles, abstract gradients, and scrolling parallax for its own sake.

**Direction.** A near-black canvas with a single warm gold accent (`#e8b86b`) and a cool teal kept in reserve. Type does most of the work: a tight Inter sans for substance, paired with an italic Instrument Serif for editorial inflection on the hero, section names and the brand line.

**Brand motif.** A subtle pyramid is woven through:

- The `PyramidMark` SVG logomark uses a triangulated wireframe pyramid.
- The hero backdrop renders a low-opacity SVG pyramid that parallaxes on scroll.
- The accent gradient (deep amber → warm gold → soft champagne) reads like sunlit stone.

**Information architecture.** Reorganized vs. the source page so the narrative builds:

1. Hero — value proposition + dual CTA.
2. Trust strip — partnerships & certifications marquee.
3. Stats — outcomes-first, animated counters.
4. Why Pyramid — sticky narrative beside a scroll-linked principles timeline.
5. Services — tabbed engagement-model explorer.
6. Industries — interactive vertical switcher with practice highlights.
7. Voices — client + consultant testimonials.
8. Insights — blogs, case study, report.
9. Pathways — split entry for buyers vs. job seekers.
10. CTA — final conversion.
11. Footer.

**Section copy** is condensed and lightly rewritten for flow while keeping the original business message. Industry highlights and service bullets are added to make each panel concrete instead of abstract.

---

## Interactions used (and *why*, not for decoration)

| Interaction | Where | Purpose |
| --- | --- | --- |
| Reveal-on-scroll (blur + translate) | Section headers, lists | Guides the eye, keeps content from arriving all at once. |
| Word-mask hero entrance | Hero `h1` | One-shot premium hand-shake; replaced by static text under reduced motion. |
| Three.js wireframe pyramids + cursor parallax | Hero backdrop | Adds depth and *responds* to the user — the brand mark rendered in 3D. Uses Drei's `<Float>` and `<Edges>`; canvas is `pointer-events: none` so it never blocks clicks. |
| Scroll-linked parallax | Hero, CTA glow | Adds depth; single scroll progress to avoid jank. |
| Animated counters (`react-countup` + `react-intersection-observer`) | Stats | Triggers in-view, locks once — shows scale without forcing a re-watch. |
| Sticky storytelling | Why Pyramid | The principles read like a deck while the title persists. |
| Scroll-driven progress line | Why Pyramid timeline | Reinforces the reading flow with a quiet visual receipt. |
| **GSAP-pinned horizontal scroll** | Industries explorer | The section pins, all 10 industry cards stay in viewport, vertical scroll drives horizontal travel. Click any dot or use the arrows to jump — no hover trigger. |
| Tabbed click-explorer | Services | Compresses dense content; click + focus + arrow keys (native tablist), no hover-only behavior. |
| Logo marquee | Trust strip | Honors source content; gradient-mask fade replaces visible loop seam. |
| **Embla Carousel** + autoplay | Testimonials | Robust drag/snap, autoplay that pauses on interaction, dot indicators. |
| Hover lift on cards | Insights, Pathways | Affordance: signals "click me" without skeuomorphism. |
| Smooth scroll (Lenis) | Site-wide | Ties scroll-linked effects together; `prefers-reduced-motion` disables. |

All animations gracefully no-op under `prefers-reduced-motion: reduce`.

---

## Accessibility

- Semantic landmarks: `<header>`, `<main>`, `<footer>`, `<section aria-labelledby>` on every section, `<address>` for contact, `<figure>` / `<blockquote>` for testimonials.
- Heading hierarchy: a single `<h1>` in the hero, `<h2>` per section, descending from there.
- Skip-to-content link as the very first focusable element.
- Visible `:focus-visible` outline using the brand accent.
- Tablists (Services, Industries) implemented as buttons with `role="tab"`, `aria-selected`, `aria-controls`, and a hover *plus* click *plus* focus interaction so keyboard users get the same exploration as pointer users.
- Carousel has labelled previous/next buttons, current/total announced visually.
- Color contrast meets WCAG AA on body copy (off-white on near-black) and primary CTA (black on amber).
- Brand SVGs marked `role="img"` with `aria-label`; decorative SVGs hidden via `aria-hidden`.
- All animations respect `prefers-reduced-motion`.
- No motion is required to consume content — everything reaches a final, readable state.

---

## Performance

- **App Router static rendering** — the homepage is fully prerendered (`○ /` in the build output). No JS is needed for first paint.
- **Component-level `"use client"`** — only interactive sections ship JS to the browser; the Footer and LogoMarquee are server-rendered.
- **`next/font`** — Inter and Instrument Serif are self-hosted and inlined; no render-blocking `fetch` to Google Fonts.
- **Three.js loaded lazily** — the `HeroCanvas` is `dynamic(..., { ssr: false })`, so Three.js (~150KB gz) ships only to the client and only after the page is interactive. The canvas is `pointer-events: none` and respects `prefers-reduced-motion` (rotation/parallax frozen).
- **GSAP horizontal scroll**: `invalidateOnRefresh: true` so the pinned timeline recomputes on resize; `anticipatePin: 1` to avoid pin-flicker; and the entire pin is disabled under reduced-motion or below the `md` breakpoint, where a native swipeable horizontal scroll takes over.
- **No image-heavy hero** — single Three.js canvas plus CSS gradients. No layout shift.
- **Tailwind v4 JIT** — only the classes used ship in CSS.
- **`mask-image` and CSS animations** for the marquee — no JS scroll loop.
- **`will-change-transform`** is used sparingly on the marquee and the Industries track.
- **Lenis** is configured with `autoRaf: false` so its rAF runs on GSAP's ticker — one loop, no jitter. Under `prefers-reduced-motion` it is effectively a no-op.

A production `next build` runs cleanly with no errors and produces a single static route plus the default 404.

---

## SEO

- App Router `metadata` export with proper `title`, `description`, `keywords`, `openGraph`, `twitter`, `robots` and `themeColor`.
- `metadataBase` set so OG/Twitter URLs resolve absolutely.
- `viewport` exported separately (Next 16 best practice).
- Inline JSON-LD `Organization` schema embedded in the page (`@graph`-ready) including legal name, address, contact point.
- `lang="en"` on `<html>`, `colorScheme: "dark"` declared.
- Skip link, semantic landmarks and meaningful alt-text/labels for assistive tech (also helps SEO).

---

## Assumptions, choices, and limitations

- **Logos** for the partnerships marquee are rendered as wordmarks (italicized, brand-aligned typography) rather than logos, because the original site lists organizations textually and we deliberately avoided copying any external trademarked artwork.
- **Imagery** is intentionally absent. Stock photography would weaken the premium feel; instead the design leans on type, motion, and a single brand motif. Adding curated photography is a one-property change in the relevant component.
- **Resource links** (insights cards) are placeholders — they would deep-link to real article slugs in a production deployment.
- **Content** is condensed and lightly rewritten from the original Pyramid Talent page to improve flow and reduce reading load. The core business message is preserved.
- **i18n / dark mode toggle** are out of scope; the design is deliberately dark-first to match the premium direction. A light theme would require swapping a handful of CSS tokens.
- **Forms** (e.g., contact submission) are out of scope per the brief — primary CTAs route to mail/tel and section anchors.
- **Lighthouse runs** were not bundled. The build produces a fully prerendered route with self-hosted fonts and minimal client JS; expect strong scores for Performance / Accessibility / Best Practices / SEO out of the box.

---

## Deploying

The project deploys 1-click on Vercel:

```bash
npx vercel deploy
```

Or push to GitHub and import the repo in the Vercel dashboard. No environment variables are required.

---

## Acknowledgements

Content adapted from the public [Pyramid Talent homepage](https://pyramidci.com/talent-home-page/). All copyright in source content remains with Pyramid IT Consulting Pvt. Ltd. This redesign is a candidate submission and is not affiliated with Pyramid IT Consulting.
