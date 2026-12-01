# Numbers World

**What it is:** A free numerology site that works out your life path and core numbers and explains what each one means in plain words.

**Who it's for:** People curious about numerology who are tired of sites that hide readings behind ads and upsells. Built as a fast static Astro site with a tested TypeScript calculation engine.

**Live:** [numbersworld.org](https://numbersworld.org)

Built by [David Zatara](https://davidzatara.com).

---

*The notes below are for maintaining the project.*

numbersworld.org is built as an Astro static site.
Static output, deployed to Cloudflare Workers from GitHub (`wrangler.jsonc` serves `dist/` as plain files; without that file the deploy fails).

## What's built and verified

**The calculation engine, ported to TypeScript, `src/lib/numerology/`.**
This is the "don't rebuild this" core. It reproduces both brief acceptance cases exactly:

- `11/27/2004` -> Life Path **8**, with the hidden master **11 located in the month**.
- `3/3/1993` -> Life Path **1**, mind-weighted, reduction ladder `28 -> 10 -> 1`.

Modules:
- `core.ts`, reduction primitives (`reduceLadder`, `reduce`, `base`, digit helpers). Ladders are the reveal data.
- `planes.ts`, the 3x3 grid, plane weighting, the eight arrows (present/absent).
- `structural-parser.ts`, `parse(m,d,y)` -> `{ digits, structure[], lifePath, dayNum, plane, signature, counts }`. `structure[]` flags `repetition | palindrome | plane_concentration | absent_plane`.
- `master-reveal.ts`, `masterReveal(m,d,y)` -> `{ lifePath, lifePathStrict, diverges, divergenceReason, trace{units,finalTrace,total}, hiddenMasters[], plane }`.
- `name.ts`, Expression / Soul Urge / Personality (Pythagorean letter table, per-part reduction; matches the competitor's method).
- `cycles.ts`, Personal Year / Personal Day / Universal Day + a nine-year arc.

**Design system, `src/styles/tokens.css`.**
Dual light/dark themes to the brief's exact spec. Plane hues identical across themes (they carry meaning); empty cells neutral, never black. One font per role (Fraunces / Inter / DM Sans), uniform body size, two weights.

**Base layout, `src/layouts/Base.astro`.**
Nav, footer thesis, per-page SEO meta + JSON-LD slots, no-flash theme toggle (system default, remembered choice).

**The signature reveal, `src/scripts/reveal.ts` + `src/components/Reveal.astro`.**
A framework-free custom element (`<number-reveal>`), shipped as a single `client:visible` island, zero framework runtime, matching "zero client JS by default". Four beats: date as entered -> its digits ("nothing added") -> the reduction ladder -> the number, large, in Fraunces, with name + one line. Only after the number lands do patterns / hidden masters / plane weighting appear, below. Reduced motion respected. All copy descriptive.

**Home page, `src/pages/index.astro`.**
One primary input (date), the reveal, the three-point thesis, "go deeper" links. No email/account/unlock walls.

## Run it

    cd numbers-world
    npm install
    npm run dev      # local dev server
    npm run build    # static output to dist/

## Not yet built (next passes)

- `/calculator` five-core hub (name numbers island)
- Content collections + templates for `/life-path`, `/numbers`, `/angel-numbers`
- `/passport` chart view + shareable card
- Explainer/credibility pages (`/planes`, `/arrows`, `/master-numbers`, `/methodology`)
- SEO/GEO plumbing: `llms.txt`, `robots.txt`, per-page OG cards, 301 map

## Notes

The old site's math lived inline in `index.html`; there were no standalone `structural-parser.js` / `master-reveal.js` files. The port reconstructs those modules to the output shapes named in the brief, verified against known cases. Master preservation: 11 and 22 preserved by default; 33 handled with dual-lens honesty (shown both ways, neither asserted).
