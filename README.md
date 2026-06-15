# Numbers World

A free, ad-free numerology encyclopedia and set of interactive tools, built on an honest premise: no numerology system is scientifically proven, so we show the traditions side by side and let people decide for themselves.

## What's here

### Interactive tools (the app shell)
- **index.html** — the single-page app: Blueprint, Numbers, Cycle, Decoder, Compatibility
- **today.html** — the Almanac's live "today" view: today's universal number, calculated and explained
- **calendar.html** — the Almanac wall calendar: every day's energy number, with your personal day laid over it
- **compatibility.html** — two birth dates, three kinds of relationship (love, work, friendship)
- **name-numerology.html** — Expression, Soul Urge, and Personality in both Pythagorean and Chaldean systems

### Content pages (SEO + GEO)
- **angel-numbers/** — hub plus per-sequence pages (111–999, 1111), each explaining the numerology underneath, the popular reading, and the honest line
- **life-path/** — all 12 Life Path numbers (1–9, master numbers 11, 22, 33)
- **chaldean-vs-pythagorean.html** — the comparison pillar page

### Infrastructure
- **sitemap.xml** — all 30 URLs
- **robots.txt** — welcomes search and AI crawlers (GPTBot, PerplexityBot, ClaudeBot, Google-Extended)
- **og/** — Open Graph share cards (1200×630), one per number, generated from a single template

## Design system

Hand-built token system (no Tailwind), for consistency and rebrand-safety.
- **Type:** Fraunces (serif display numerals, weight 400), Inter (body and labels)
- **Three planes as colors:** Physical = teal `#0e7490`, Soul = green `#1D9E75`, Mind = indigo `#534AB7`
- Surface `#f5f5f7`, ink `#1d1d1f`, frosted-glass nav, consistent radii and shadows via CSS variables

Every page shares one shell: top nav with almanac tabs (Today, Calendar) and a bottom tab bar (Blueprint, Numbers, Cycle, Compat, Decoder). Only the active state changes per page.

## Voice

Reading copy is second person, with no em dashes, varied sentence rhythm, and specificity over hype. Every page carries an honesty note. The voice guide lives in the project notes.

## Rebrand note

The Open Graph cards are generated from one template (`og` builder) where number, label, question, and plane color are variables. To rebrand, edit that one template and re-render the batch, rather than touching each card.

## Deploying

Static site. The directory structure matches the canonical URLs (`/life-path/7`, `/angel-numbers/444`), so it works on any static host (GitHub Pages, Netlify, Cloudflare Pages) with clean URLs. For GitHub Pages, serve from the repo root.

## Open threads / next steps

- The calendar's harmony model (which day-number pairings read as aligned vs friction) is an editorial construction, not sourced from a specific tradition. Worth validating or labeling as the site's own model.
- OG card auto-rendering pipeline could be wired into a build step rather than run manually.
- Per-number content could expand (more long-tail modifiers, more angel sequences like 1212, 1010, 1234).

## On honesty

No numerology system has been shown to predict anything, and numerology is not a science. These tools are framed as prompts for reflection, not forecasts. That honesty is deliberate, and it's the thing that sets the site apart.
