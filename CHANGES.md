# Numbers World: full repo after Phases 1 to 7 and the SEO + GEO add-on (October 7, 2026)

This zip is the complete website folder. Replace the old folder's contents with it.
Not included on purpose: .git (keep your own), node_modules, dist, .astro (all regenerated).
Verified from a clean unpack of this zip: npm install, astro build, 386 pages, exit 0.
Validators (arrows, matrix x4, decoder) pass. All 1,429 structured-data blocks are valid JSON.

## SEO + GEO add-on, as merged
- Taken: breadcrumbs, FAQ, Article dates and author/publisher details across 22 pages;
  a site-wide Organization entity and twitter:site tag in Base.astro; the redesigned Today page.
- Kept from the site instead of the add-on:
  - src/components/PageHeader.astro: the add-on's simpler version drops the large number shown
    beside the title on Destiny Matrix arcana and karmic-tail pages.
  - public/robots.txt: keeps the explicit welcome for AI crawlers (GPTBot, PerplexityBot,
    ClaudeBot, Google-Extended), which is the point of GEO.
  - "Name numerology" stays in the Meanings menu (the add-on removed it).
- Fixed in the add-on:
  - datePublished on pages built on October 7, 2026 (history, why-it-feels-true, other-numbers,
    peak-years, pinnacles) set to 2026-10-07 instead of 2024-01-01.
  - Today page: the "add your birth date" box no longer shows when a date is saved; the Personal
    Year line says what the year is linked with; spacing in "From your birth date of ...".
  - Em-dashes in code comments replaced.

## Phase 7: Numbers World as an app (installable web app, data on the device)

Install and offline
- public/manifest.webmanifest: name, icons, plum theme, opens without browser bars,
  and long-press shortcuts (My life timeline, My chart, Today, Look up a number).
- public/icons/: a real Numbers World icon (the 3x3 grid with its diagonal line),
  in every size phones and computers ask for. public/favicon.svg replaces Astro's default logo.
- public/sw.js: pages load fresh when online and from the saved copy when offline;
  a page never opened shows /offline/. Bump VERSION in sw.js to clear old caches.
- src/pages/offline.astro: the "You are offline" page.

App navigation (src/layouts/Base.astro)
- Phones: a bottom tab bar with Home, Chart, Timeline, Today, and Me.
- App head tags (icons, theme color, home-screen title). "Me" added to the menu.

Me page (src/pages/me.astro, src/scripts/notes-store.ts), kept entirely on the device
- Your numbers: Life Path, chapter, this year, your day.
- Your notes: your private chapter notes in one place.
- Move to another device: save a backup file, open it on the other device. No account.
- Use it as an app: an Install button where the browser allows, plus steps for iPhone,
  Android, and computers.
- What is stored, and "Forget everything on this device".

Life timeline (src/pages/pinnacles.astro)
- Move through your life one year at a time: a slider shows any year's age, chapter,
  Personal Year, turning points, and Phillips's peak years. Past years ask
  "What was happening for you around 2003?"; future years say "Named here, not forecast."
- A private note on each chapter you have lived or are in, saved as you type.

Presence marker: adds "My notes and backup".

## Phase 6: homepage redesign and the journey after it

Homepage (src/pages/index.astro), built from the reviewed design canvas
- Headline: "Read the numbers in your life." Both ways in on the first screen.
- Phone: two tabs, "My birth date" (default) and "A number I see". Then "What you get"
  (Life Path, chapter, this year) and a preview of the four-chapter timeline.
- Desktop: copy and date form on the left, a sample result on the right, the number
  lookup as a full-width bar beneath. Both ways in visible without scrolling.
- The example is clearly labeled ("Example", "someone born November 29, 1985, at age 40").
- Returning visitor: "Welcome back. You are in your third chapter, a Personal Year 5",
  their Life Path, chapter and year, their chapter band, a question for right now,
  "Open my timeline", "My full chart", and "Use a different date".

Site shell (src/layouts/Base.astro)
- The daily strip is hidden on the homepage, so a visitor meets one number at a time.
- Menu: "Your numbers" now holds four tools (Your chart, Life timeline, Today,
  Compatibility), with Blueprint and Peak years under "Go deeper". "About" is now
  "How it works".

Calculator (src/scripts/reveal.ts, src/components/Reveal.astro, chart-headline.ts)
- Arriving from the homepage, the form folds to one line ("Your numbers for ...",
  Change date), so the page no longer looks like it started over.
- Two tiles at the top: your chapter of life, then this year.
- The summary now follows the homepage promise: Who you are, This chapter of life,
  What repeats, This year.
- Sections in big-picture order: Your number, Your chapter of life (with peak years),
  This year, Your grid, Your patterns.
- Three exits instead of seven: your life in four chapters, Life Path in full, add your name.
  The grid link moved into the grid section.

Angel number pages (src/pages/angel-numbers/[seq].astro, read.astro)
- First card is now "See the bigger picture: which chapter of life you are in".

## Phase 5: Life Pinnacles timeline

New: /pinnacles/ "Your life in four chapters"
- src/lib/numerology/pinnacles.ts     the four Pinnacles, four Challenges, chapter ages and years,
                                      your age today, which chapter you are in
- src/data/pinnacle-readings.ts       what each Pinnacle (1 to 9, 11) is about, a look-back question
                                      for chapters already lived, a right-now question for the current one
- src/pages/pinnacles.astro           the timeline:
    * one line that says where you are ("You are 40, in your third chapter...")
    * a band of your four chapters with a "you" marker
    * a card per chapter: years, number, theme, Challenge, and a question
      - lived chapters: "To look back on", plus a year-by-year list (age and Personal Year)
      - current chapter: "For right now", year by year up to this year
      - chapters ahead: theme only, "not a forecast", no question
    * each turning point marked, with Phillips's peak year beside it
    * a short, honest note on why looking back feels so convincing, with a self-check
    * your own math under "How we got your numbers"

Wiring
- Calculator, This year: "Your chapter of life" line and a link to the timeline.
- Homepage shortcut "Your life timeline" (replaces the duplicate "Your birth date" shortcut).
- Nav: Life timeline (Tools). Footer: Life Pinnacles. Glossary: Pinnacle.
- Peak years and Other numbers pages link to the timeline.

Sources
- The method is the common modern one (first chapter ends at 36 minus the Life Path).
- Challenge readings follow Goodwin, Chart 9. The Pinnacle readings are written by Numbers World
  from the themes the books share, and the page says so.

## Phase 4: the full picture (no missing parts)

Gap audit against Phillips's 16 chapters: three of his chapters had no home on the site.
Readers who meet Karmic Debt and Challenges on other sites also found nothing here.

New: /peak-years/ (Phillips ch. 10 and 11)
- src/lib/numerology/pyramids.ts   the Pyramids engine, checked against both of Phillips's worked examples,
                                   and every peak lands in a Personal Year 9 for every date 1930 to 2014
- src/data/peak-readings.ts        Peak Numbers 1 to 11 and the three phases, retold as descriptions
- src/pages/peak-years.astro       your four pyramids drawn, ages and years, past/this year/ahead,
                                   your three phases as a bar, the worked example, what each peak is linked with

Day Numbers (Phillips ch. 8)
- src/data/day-readings.ts         his Day Number rules (10, 11, 22/4) and readings
- Calculator "Your number" now adds Phillips's reading of your Day Number.

New: /other-numbers/ (Goodwin, kept separate)
- src/lib/numerology/other-numbers.ts, src/data/other-numbers.ts, src/pages/other-numbers.astro
- Karmic Debt 13/14/16/19 (checks both common ways of adding a Life Path and says which found it),
  the Challenge number, and how Pinnacles relate to Phillips's peak years.
- The past-life basis is named once as a belief. Kept out of the main reading on purpose.

Calculator (src/scripts/reveal.ts)
- This year: your four peak years, and the next one or the one you are in.
- Go deeper: if your date has a Karmic Debt in another author's method, one line says so and links out.
- New "See your four peak years" link.

Wiring
- Nav: Peak years (Tools), From other authors (Meanings). Footer links for both.
- Glossary: Peak years, Day Number, Karmic Debt, Challenge number.
- Methodology and Bibliography: Goodwin added. Bibliography's Phillips entry corrected to 1980 first edition,
  Hay House 2005 edition (it said 1992, which is the copyright year in the Hay House printing).

Decisions made
- Karmic Debt: included, on its own page, attributed, not in the main reading.
- Astrology connection (Phillips ch. 12), ESP (ch. 15), reincarnation (ch. 16): left out. They fall outside the
  site's descriptive, non-predictive stance and its content firewall.
- Personal Year runs on the calendar year, as Phillips writes it (the site already does this).

## Phase 3: depth and honesty

Life Path pages (src/pages/life-path/[n].astro)
- Worked example: a real birth date added up step by step.
- Across the years: what each of the nine Personal Years is linked with for this
  Life Path, one plain line each, with the fuller reading folded under "Read more".
- A question to keep, one per Life Path (wording in src/data/headline-clauses.ts).

New: /history/ (src/pages/history.astro)
- The idea is ancient; the system is from the early 1900s. A dated timeline from
  Pythagoras to Balliett, Seton, Cheiro, Campbell, Jordan, Templeton, and Phillips.
- "Where our own source goes too far": Phillips's 608 BC date and "university" claim,
  set against what historians say, plus his own admission about the Arrows.

New: /why-it-feels-true/ (src/pages/why-it-feels-true.astro)
- The Barnum effect (Forer 1949), the frequency illusion (11:11), confirmation bias,
  and Jung's synchronicity, each with its source.
- Says plainly that this site's readings work partly this way, and what we do about it.
- A self-test: read a Life Path that is not yours.

Footer (src/layouts/Base.astro)
- Adds History and Why it feels true.

Fact check: an independent check confirmed every date and quote. Fixes applied:
"most ancient sources say he wrote nothing" (not "agreed"), Croton date noted as
disputed, Templeton "learned of" the Arrows (not "developed"), the 1980 book noted as
"the book that became" its later title, and Jung's 1952 book given its German title
with the 1955 English edition.

## Phase 2: the chart tells a story (tested with four reader personas, four rounds)

New
- src/lib/numerology/chart-headline.ts  the plain summary, pattern entries, middle-box note
- src/data/headline-clauses.ts          every phrase the summary uses (edit wording here)

Calculator result (src/scripts/reveal.ts, src/components/Reveal.astro)
- The opening reveal (date, digits, sum, number) is unchanged.
- After it: a this-year tile, a short summary (List or Paragraph, reader's choice,
  remembered in the browser), an optional question, a source line, then four
  sections: Your number, Your grid, Your patterns, This year (with the nine-year list).
- Everything Phillips says (three lenses, repeated-number readings, line readings,
  the 5, the year pairing) is kept, unchanged, under "Go deeper".
- /calculator/?m=7&d=14&y=1988 fills the date and plays the full reveal.

Grid (src/scripts/plane-grid.ts)
- Complete lines are drawn behind the boxes, so no digit is struck through.

One set of line names (src/lib/numerology/planes.ts, src/scripts/plane-grid-core.ts)
- Both now read from src/data/arrows.ts, the list verified against Phillips.
  Fixes "Hesitancy" (Procrastination), "Frustrated will" (Frustration),
  "Practicality" on an empty Mind row (Poor Memory), and others.

Homepage (src/pages/index.astro, src/components/NumberLookup.astro)
- Two doors: "I keep seeing a number" and "Start from my birth date".
Blueprint (src/scripts/blueprint.ts, src/pages/blueprint.astro)
- Nine-year cycle list: what each year is for, "you are here" marked.
Top strip (src/layouts/Base.astro)
- "The year is in" now reads "This season".
Angel pages (src/pages/angel-numbers/[seq].astro, read.astro)
- Closing note no longer tells readers their belief is wrong.

## Phase 1 (unchanged from the earlier zip)
Lookup for any number, real 404 page, nine Number readings restored, Personal Year
credited to Phillips with his changeover table, first-visit render-loop fix,
"calculate your chart" links pointing at the calculator, storage wording, small fixes,
British to American spelling.
