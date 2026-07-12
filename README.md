# Numbers World — session updates

Drop-in files from this design session. The folder mirrors your `src/` layout, so
in most cases you can copy each file to the matching path in your project.

## How to integrate

Copy the folders over your project root, preserving structure:

```
cp -r src/*    <your-project>/src/
cp -r scripts/ <your-project>/scripts/
cp -r public/  <your-project>/public/
cp package.json <your-project>/     # review the diff first — see note below
```

Then install the one new dependency and rebuild:

```
npm install        # picks up sharp, added for OG image rendering
npm run build      # now runs OG generation, then the Astro build
```

## What changed, by area

### Navigation and layout — `src/layouts/Base.astro`
- Mobile navigation drawer (hamburger → slide-down panel, backdrop, Escape to close)
- Active-page indicator with `aria-current="page"`
- Today and Blueprint added to the primary nav
- Global `:focus-visible` ring across all interactive elements

### Homepage — `src/pages/index.astro`, `src/components/HowItWorks.astro`, `src/components/Reveal.astro`
- Full-bleed warm hero band (gradient no longer clips at the content edge)
- Clay accent CTA button; elevated calculator card
- The confusing Three Lens demo is replaced by a plane-colored "How it works" section
- Path cards upgraded to icon + text + arrow, plane-tinted

### Methodology — `src/pages/methodology.astro`, `src/components/FAQ.astro`
- Native accessible FAQ accordion (semantic `<details>`, zero JS, keyboard-friendly)
- Emits `FAQPage` JSON-LD for rich results and AI citability

### Life Path identity — plane color, no emblem
- Each Life Path number is identified by its numeral plus its plane color, not a
  separate glyph (the emblem was dropped as redundant next to the number)
- The hub cards keep a soft plane-tinted glow and warm shadow
- Master numbers (11, 22, 33) are styled like any other number, with a plain
  "Master number" text label — no special glyph
- Applies to the Life Path hub (`src/pages/life-path/index.astro`), the individual
  number pages (`src/pages/life-path/[n].astro`), and the calculator result
  (`src/scripts/reveal.ts`)

### Open Graph share cards — `scripts/`, `public/og/`
- `scripts/generate-og.mjs` builds a branded 1200×630 SVG card per number (plus a
  default site card), each carrying the plane-colored numeral, the LIFE PATH label
  (with "· MASTER NUMBER" where relevant), the archetype name, and the essence
- `scripts/rasterize-og.mjs` converts them to PNG via sharp
- `public/og/` holds the generated `.svg` and `.png` assets
- `package.json` runs both before every build (`npm run og`)

## Note on package.json

The only changes are:
- `sharp` added to `dependencies` (OG rasterization)
- `build` now runs `npm run og && astro build`
- a new `og` script

If your live `package.json` has diverged, hand-merge those three lines rather than
overwriting the whole file.

## Regenerating OG cards

If you edit an emblem or an archetype's copy, regenerate the cards:

```
npm run og
```

Archetype names and essences live in the `DATA` table inside
`scripts/generate-og.mjs`. If you rename an archetype or reword an essence, update
that table so the share cards match the site copy.
