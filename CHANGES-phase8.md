# Phase 8: the story app

## New
- **/story/**: your birth date read as a story in four parts, one at a time:
  1. Who you are (Life Path, your gift, your stretch, where it shows)
  2. The chapters so far (a real timeline: years on the left, one line, "Now" marker)
  3. Where you are now (chapter, 9-year cycle, year, and day, plus one look ahead)
  4. What you work with (the birth-date grid, its full lines and repeats)
  Each part has "Read more", "How we found it", and "Where this comes from" rows that open in place.
- **/learn/**: seven short lessons in order (existing pages), plus the library.
- **src/styles/app.css**: one page pattern and type scale for every app screen.
- **src/data/story-copy.ts**: the story's words, in a warm second-person voice, retold from the site's own readings.
- **src/scripts/date-form.ts**: one empty birth-date form.

## Changed
- **Homepage**: "Your birth date holds a story." Empty form, "Begin my story", a labeled sample story, and "Welcome back" for returning visitors.
- **Tab bar**: Today, Story, Timeline, Learn, Me. "Your story" and "Learn" added to the menus.
- **Date bugs fixed**: calculator example buttons no longer save the example as your date; the calculator month starts empty; the Matrix date field starts empty; the grid forms say "Month / Day / Year" instead of looking pre-filled.
- A calculator console error (arrow animation on a replaced grid) is guarded.
- Service worker cache bumped to nw-v4; /story/ and /learn/ work offline. /story/ is kept out of the sitemap.

## Today and Me (Phase 8b)
- **Today**: opens on your own day ("A 4 day"), with your day, year, and chapter as tiles, what is coming up for you, the season, and "How we found your day" rows. Without a date it shows the day everyone shares and an empty form. Rolls over at midnight. The three FAQ answers are now visible on the page.
- **Me**: your story at a glance (four tiles that open the story), your birth date with a Change button, your chapter notes, backup, install, and "Forget everything", all in the same layout.
- Fixed: the old Me page described "Your day" with the year's words.

## Reference pages (Phase 8c)
- **Every page now says where you are** before anything else: a short trail above the title, such as "Life Paths · Life Path 9" or "Learn · Where it comes from", with the section as a link. It is worked out from the address, so all 380+ pages have it.
- **One header pattern everywhere**: label, then title (serif, 30 phone / 40 desktop), then one lead line (serif, 20 / 24). Big numbers use the number font at one size (64 / 88). Long opening paragraphs drop to body size so they stay easy to read.
- **Type sizes trimmed** on the numbers, Life Path, repeating-number, Matrix, and grid pages: stray sizes (10, 11, 13, 15, 19, 21 to 23, 26, 28 px) now snap to the shared scale (12, 14, 16, 20, 24, 27).
- **Cards** match the app: white, thin border, rounded, no shadow, 16 px titles and 14 px notes.
- Serif is used only for titles, leads, and headings; reading paragraphs on the number pages are now in the body font.
- The grid page is left-aligned like every other page.
