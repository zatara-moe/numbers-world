/**
 * reveal.ts: the signature interaction, as a framework-free custom element.
 *
 * Beats (never skippable chrome, this is the trust differentiator):
 *   1. Show the date exactly as entered ("March 3, 1993").
 *   2. Transform it into its digits, caption "every number in your date, nothing added."
 *   3. Show the reduction as steps (28 -> 10 -> 1).
 *   4. Land on the result, the number, large, in Fraunces, with name + one line.
 * Only AFTER the number lands does the reading appear: a this-year tile, a short
 * summary, four plain sections, and Phillips's own words folded under Go deeper
 * (Phase 2, shaped by four rounds of neurodivergent reader testing).
 *
 * Ships as ONE island (client:visible). No framework runtime. Respects reduced motion.
 * All copy is descriptive: no "you will / you are / you must".
 */

import { masterReveal } from '../lib/numerology/master-reveal';
import { parse } from '../lib/numerology/structural-parser';
import { type Plane } from '../lib/numerology/planes';
import { chartHeadline, patternEntries, middleBoxNote } from '../lib/numerology/chart-headline';
import { personalYear, personalYearCusp } from '../lib/numerology/cycles';
import { YEAR_PLAIN, YEAR_TRADITION, YEAR_SHORT, YEAR_HEADING, REPEAT_NOUN } from '../data/headline-clauses';
import { ARROWS } from '../data/arrows';
import { planeChemistry } from '../data/plane-chemistry';
import { meaningFor } from '../data/meanings';
import { facetsFor, LENS_META, type LensKey } from '../data/facets';
import { buildPlaneGrid } from './plane-grid';
import { findIsolated, pivotFive } from '../lib/numerology/isolation';
import { notableCountReadings } from '../lib/numerology/count-readings';
import { setStoredDate, getStoredDate } from './presence-store';
import { pyramids } from '../lib/numerology/pyramids';
import { karmicDebts } from '../lib/numerology/other-numbers';
import { phillipsDayNumber, DAY_READING } from '../data/day-readings';
import { PEAK_READING } from '../data/peak-readings';
import { pinnacleTimeline, ageOn, chapterAt } from '../lib/numerology/pinnacles';
import { PINNACLE_READING, CHAPTER_NAME } from '../data/pinnacle-readings';
import { buildRecognitionChip, onPresenceChange } from './presence-prefill';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const wait = (ms: number) =>
  new Promise<void>((r) => setTimeout(r, reducedMotion() ? 0 : ms));

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

class NumberReveal extends HTMLElement {
  private monthSel!: HTMLSelectElement;
  private dayInput!: HTMLInputElement;
  private yearInput!: HTMLInputElement;
  private stage!: HTMLDivElement;
  private goBtn!: HTMLButtonElement;
  private chipSlot!: HTMLDivElement;
  private quiet = false;
  /** Each run takes a ticket; an older run stops at its next pause. */
  private runId = 0;
  /** The date this element is showing, so a store event for it is ignored. */
  private shownKey = '';
  private formEl!: HTMLElement;
  private chipsEl!: HTMLElement;

  /** Arriving with a date already entered (from the homepage): fold the form
   *  to one line, so the page does not look like it started over. */
  private collapseForm(m: number, d: number, y: number) {
    const line = el('p', 'reveal-dateline');
    line.innerHTML = `<span>Your numbers for ${MONTHS[m - 1]} ${d}, ${y}</span>`;
    const change = el('button', 'reveal-change', 'Change date');
    change.type = 'button';
    change.addEventListener('click', () => {
      this.formEl.hidden = false;
      this.chipsEl.hidden = false;
      line.remove();
      this.dayInput.focus();
    });
    line.appendChild(change);
    this.formEl.hidden = true;
    this.chipsEl.hidden = true;
    this.formEl.before(line);
  }

  connectedCallback() {
    this.render();
    // Arriving from the homepage birth-date door (/calculator/?m=7&d=14&y=1988):
    // fill the fields and play the full reveal, then tidy the address bar.
    const qs = new URLSearchParams(location.search);
    const qm = +(qs.get('m') || 0), qd = +(qs.get('d') || 0), qy = +(qs.get('y') || 0);
    if (qm >= 1 && qm <= 12 && qd >= 1 && qd <= 31 && qy >= 1000 && qy <= 9999) {
      this.monthSel.value = String(qm);
      this.dayInput.value = String(qd);
      this.yearInput.value = String(qy);
      history.replaceState(null, '', location.pathname);
      this.collapseForm(qm, qd, qy);
      void this.run();
      onPresenceChange(() => this.prefillFromStore());
      return;
    }
    this.prefillFromStore();
    // If the date changes elsewhere (marker, another tool), refresh in place.
    onPresenceChange(() => this.prefillFromStore());
  }

  /** If the site already knows the visitor, fill the fields, show the
   *  recognition chip, and render the numbers quietly (no theatrics, no scroll).
   *  The signature animation is reserved for an active entry. */
  private prefillFromStore() {
    const stored = getStoredDate();
    if (!stored) {
      this.chipSlot.innerHTML = '';
      return;
    }
    // Already showing this date (we stored it ourselves): nothing to redo.
    if (`${stored.month}-${stored.day}-${stored.year}` === this.shownKey) return;
    this.monthSel.value = String(stored.month);
    this.dayInput.value = String(stored.day);
    this.yearInput.value = String(stored.year);

    this.chipSlot.innerHTML = '';
    const chip = buildRecognitionChip({
      onChange: () => {
        // Inline swap back to a blank form, focus it, no route jump.
        this.dayInput.value = '';
        this.yearInput.value = '';
        this.monthSel.selectedIndex = 0;
        this.stage.innerHTML = '';
        this.chipSlot.innerHTML = '';
        this.shownKey = '';
        this.dayInput.focus();
      },
    });
    if (chip) this.chipSlot.appendChild(chip);

    this.quiet = true;
    void this.run(true).finally(() => { this.quiet = false; });
  }

  private render() {
    this.innerHTML = '';

    // Recognition chip slot: filled by prefillFromStore() when a date is known.
    this.chipSlot = el('div', 'reveal-chip-slot');
    this.append(this.chipSlot);

    const form = el('div', 'reveal-form');

    // Month
    const mWrap = el('div', 'field');
    const mLab = el('label', 'field-lab', 'Month');
    mLab.htmlFor = 'nr-month';
    this.monthSel = el('select', 'field-in');
    this.monthSel.id = 'nr-month';
    // Start empty: no month is chosen until the visitor chooses one.
    const blank = el('option', undefined, 'Month');
    blank.value = '';
    blank.disabled = true;
    blank.selected = true;
    this.monthSel.appendChild(blank);
    MONTHS.forEach((m, i) => {
      const o = el('option', undefined, m);
      o.value = String(i + 1);
      this.monthSel.appendChild(o);
    });
    mWrap.append(mLab, this.monthSel);

    // Day
    const dWrap = el('div', 'field');
    const dLab = el('label', 'field-lab', 'Day');
    dLab.htmlFor = 'nr-day';
    this.dayInput = el('input', 'field-in');
    this.dayInput.id = 'nr-day';
    this.dayInput.type = 'number';
    this.dayInput.min = '1';
    this.dayInput.max = '31';
    this.dayInput.placeholder = 'DD';
    this.dayInput.inputMode = 'numeric';
    dWrap.append(dLab, this.dayInput);

    // Year
    const yWrap = el('div', 'field');
    const yLab = el('label', 'field-lab', 'Year');
    yLab.htmlFor = 'nr-year';
    this.yearInput = el('input', 'field-in');
    this.yearInput.id = 'nr-year';
    this.yearInput.type = 'number';
    this.yearInput.min = '1900';
    this.yearInput.max = '2100';
    this.yearInput.placeholder = 'YYYY';
    this.yearInput.inputMode = 'numeric';
    yWrap.append(yLab, this.yearInput);

    this.goBtn = el('button', 'reveal-go', 'Show my numbers');
    this.goBtn.type = 'button';

    form.append(mWrap, dWrap, yWrap, this.goBtn);

    // Example chips, no dark patterns, just quick tries.
    const chips = el('div', 'reveal-chips');
    const examples: [string, number, number, number][] = [
      ['Try Mar 3 1993', 3, 3, 1993],
      ['Try Nov 27 2004', 11, 27, 2004],
      ['Try Jul 7 1990', 7, 7, 1990],
    ];
    examples.forEach(([label, m, d, y]) => {
      const c = el('button', 'reveal-chip', label);
      c.type = 'button';
      c.addEventListener('click', () => {
        this.monthSel.value = String(m);
        this.dayInput.value = String(d);
        this.yearInput.value = String(y);
        // An example is a quick try, never the visitor's own date: do not save it.
        this.run(false, false);
      });
      chips.appendChild(c);
    });

    this.stage = el('div', 'reveal-stage');
    this.stage.setAttribute('aria-live', 'polite');

    this.goBtn.addEventListener('click', () => this.run());
    [this.dayInput, this.yearInput].forEach((inp) =>
      inp.addEventListener('keydown', (e) => {
        if ((e as KeyboardEvent).key === 'Enter') this.run();
      })
    );

    this.formEl = form;
    this.chipsEl = chips;
    this.append(form, chips, this.stage);
  }

  private async run(quiet = false, save = true) {
    // On a quiet auto-render (returning visitor), collapse every beat delay to
    // zero so the numbers are simply present, not performed. Active entries
    // still get the full signature reveal.
    const id = ++this.runId;
    const stale = () => id !== this.runId;
    const beat = (ms: number) => (quiet ? Promise.resolve() : wait(ms));
    const m = +this.monthSel.value;
    const d = +this.dayInput.value;
    const y = +this.yearInput.value;
    if (!m || !d || !y || d < 1 || d > 31 || y < 1000 || y > 9999) {
      this.stage.innerHTML =
        '<p class="reveal-hint">Enter a day and a four-digit year to see the reduction.</p>';
      return;
    }

    const mr = masterReveal(m, d, y);
    const pr = parse(m, d, y);
    // Remember this date so the site carries it: the presence marker and every
    // tool read from here. Browser-only; the visitor can clear it any time.
    this.shownKey = `${m}-${d}-${y}`;
    if (save) setStoredDate(m, d, y);
    this.stage.innerHTML = '';

    // BEAT 1, the date exactly as entered.
    const line1 = el('div', 'beat beat-input');
    line1.textContent = `${MONTHS[m - 1]} ${d}, ${y}`;
    this.stage.appendChild(line1);
    // Active entry: bring the reveal into view so the beats play on screen.
    // On a phone the stage starts below the fold, and without this the tap
    // looks like it did nothing.
    if (!quiet) {
      this.stage.style.scrollMarginTop = '84px';
      this.stage.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
    await this.appear(line1);
    if (stale()) return;

    // BEAT 2, digits, nothing added.
    const digWrap = el('div', 'beat beat-digits');
    const digits = `${m}${d}${y}`.split('');
    for (const ch of digits) {
      const s = el('span', 'digit', ch);
      digWrap.appendChild(s);
      await beat(60);
      if (stale()) return;
      s.classList.add('in');
    }
    const cap = el('div', 'beat-cap', 'every number in your date, nothing added');
    this.stage.append(digWrap, cap);
    await this.appear(cap);
    if (stale()) return;

    // BEAT 3, the reduction ladder.
    const ladder = mr.trace.finalTrace; // e.g. [28, 10, 1] or [17, 8]
    const sumParts = digits.join(' + ');
    const ladWrap = el('div', 'beat beat-ladder');
    const sumEl = el('span', 'ladder-sum', `${sumParts} = ${ladder[0]}`);
    ladWrap.appendChild(sumEl);
    await beat(120);
    if (stale()) return;
    sumEl.classList.add('in');
    for (let i = 1; i < ladder.length; i++) {
      const arrow = el('span', 'ladder-arrow', '\u2192');
      const step = el(
        'span',
        'ladder-step' + (i === ladder.length - 1 ? ' final' : ''),
        String(ladder[i])
      );
      ladWrap.append(arrow, step);
      await beat(220);
      if (stale()) return;
      arrow.classList.add('in');
      step.classList.add('in');
    }
    this.stage.appendChild(ladWrap);

    // BEAT 4, the result, large, in Fraunces. The number the user came for is first + largest.
    const lp = mr.lifePath;
    const plane = mr.plane;
    const meaning = meaningFor(lp);
    const result = el('div', 'beat beat-result');
    result.innerHTML = `
      <div class="result-numeral num-hero" style="color:var(--plane-${planeCss(plane)})">${lp}</div>
      <div class="result-meta">
        <div class="result-label">Life Path ${lp}${
          lp === mr.lifePathStrict ? '' : `<span class="result-alt">/${mr.lifePathStrict}</span>`
        }</div>
        <div class="result-name">${meaning.title}</div>
        <div class="result-plain">${meaning.plain}</div>
      </div>`;
    this.stage.appendChild(result);
    await this.appear(result);
    if (stale()) return;

    // ---- THE READING (Phase 2, shaped by four rounds of reader testing) ----
    // Order: this-year tile, a short summary (list or paragraph, reader's
    // choice), then four plain sections, then everything Phillips says, folded
    // under "Go deeper". Plain wording lives in data/headline-clauses.ts.
    const now = new Date();
    const yr = now.getFullYear();
    const py = personalYear(m, d, yr);
    const cusp = personalYearCusp(m, d, now);
    const head = chartHeadline(m, d, y, now);
    const patterns = patternEntries(m, d, y);
    const isMaster = lp === 11 || lp === 22 || lp === 33;
    const depth = el('div', 'reveal-depth rv');

    // Summary card.
    const sumBody = head.sentences.filter((s) => s.ref !== 'question');
    const q = head.sentences.find((s) => s.ref === 'question');
    let mode: 'list' | 'para' = 'list';
    try { if (localStorage.getItem('nw-summary-mode') === 'para') mode = 'para'; } catch { /* default list */ }
    const summaryHTML = (md: 'list' | 'para') =>
      md === 'list'
        ? `<dl class="rv-lines">${sumBody.map((s) => `<div><dt>${s.lead}</dt><dd>${s.text}</dd></div>`).join('')}</dl>`
        : `<p class="rv-para">${sumBody.map((s) => s.text).join(' ')}</p>`;
    const tlTop = pinnacleTimeline(m, d, y);
    const ageTop = ageOn(m, d, y, now);
    const chTop = ageTop >= 0 ? chapterAt(tlTop, ageTop) : null;
    const chTile = chTop
      ? { n: chTop.pinnacle, short: PINNACLE_READING[chTop.pinnacle].short, span: chTop.endYear === null ? `since ${chTop.startYear}` : `${chTop.startYear} to ${chTop.endYear}` }
      : null;
    const card = el('section', 'rv-card');
    card.setAttribute('aria-label', 'Your chart, in short');
    card.innerHTML = `
      <div class="rv-tiles">${chTile ? `<a class="rv-year-tile" href="#rv-chapter"><span class="rv-k">Chapter of life · ${chTile.span}</span><span class="rv-n">${chTile.n}</span><span class="rv-t">${chTile.short}</span></a>` : ''}<a class="rv-year-tile" href="#rv-year"><span class="rv-k">This year · ${yr}</span><span class="rv-n">${py}</span><span class="rv-t">${YEAR_SHORT[py]}</span></a></div>
      <div class="rv-card-head"><span class="rv-eyebrow">Your chart, in short</span>
        <div class="rv-mode" role="group" aria-label="Show the summary as">
          <button type="button" data-md="list" aria-pressed="${mode === 'list'}">List</button>
          <button type="button" data-md="para" aria-pressed="${mode === 'para'}">Paragraph</button>
        </div></div>
      <div class="rv-summary">${summaryHTML(mode)}</div>
      ${q ? `<div class="rv-q"><span>${q.lead}</span><p>${q.text}</p></div>` : ''}
      <p class="rv-src">Based on Pythagorean numerology as written by David A. Phillips in <i>The Complete Book of Numerology</i>. It is a tradition, not a science, and it does not predict anything.</p>
      <nav class="rv-chaps" aria-label="Sections">
        <a href="#rv-number">Your number</a><a href="#rv-chapter">Your chapter</a><a href="#rv-year">This year</a><a href="#rv-grid">Your grid</a><a href="#rv-patterns">Your patterns</a>
      </nav>`;
    card.querySelectorAll<HTMLButtonElement>('[data-md]').forEach((b) =>
      b.addEventListener('click', () => {
        const md = b.dataset.md as 'list' | 'para';
        (card.querySelector('.rv-summary') as HTMLElement).innerHTML = summaryHTML(md);
        card.querySelectorAll('[data-md]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        try { localStorage.setItem('nw-summary-mode', md); } catch { /* fine */ }
      }),
    );
    depth.appendChild(card);

    // 1. Your number.
    const bdayNum = pr.dayNum;
    const dayN = phillipsDayNumber(d);
    const secNum = el('section', 'rv-sec');
    secNum.id = 'rv-number';
    secNum.innerHTML = `
      <h3>Your number</h3>
      <p><b>Life Path ${lp}, ${meaning.title}.</b> ${meaning.plain}</p>
      ${isMaster ? `<p class="rv-small">${lp} is a master number (11, 22, or 33), so it is kept as it is. Some numerologists reduce it to ${mr.lifePathStrict}. This site keeps ${lp}.</p>` : ''}
      ${mr.methodNote ? `<p class="rv-small">${mr.methodNote}</p>` : ''}
      <p class="rv-small"><b>Your Birthday number is ${bdayNum}</b> (${meaningFor(bdayNum).title}). It is a second, separate number. It comes only from the day of the month you were born, and it is not part of the grid below.</p>
      <p class="rv-small">${DAY_READING[dayN]} Phillips calls it your Day Number, a lighter, supporting side of you, with your Life Path as the main one.</p>`;
    depth.appendChild(secNum);

    // 2. Your grid.
    const masters = mr.hiddenMasters
      .filter((h) => h.location !== 'total')
      .map((h) => ({ value: h.value, cell: h.value === 11 ? 2 : h.value === 22 ? 4 : 6 }));
    const { svg: gridSvg, animate: animateGrid } = buildPlaneGrid(pr.counts, {
      instant: reducedMotion(),
      masters,
      onArrowTap: () => (depth.querySelector('#rv-patterns') as HTMLElement | null)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    });
    const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const repeats = Object.entries(pr.counts)
      .map(([k, v]) => ({ digit: +k, count: v as number }))
      .filter((r) => r.count >= 2)
      .sort((a, b) => b.count - a.count || a.digit - b.digit);
    const secGrid = el('section', 'rv-sec');
    secGrid.id = 'rv-grid';
    secGrid.innerHTML = `
      <h3>Your grid</h3>
      <p class="rv-small">Your grid has three rows: the Mind row (thinking) on top, the Soul row (feeling) in the middle, and the Physical row (doing) at the bottom. A filled box is a digit in your birth date. A faint box is a digit your date does not have. A bar joining boxes shows a complete line of three. Zeros are left out, because the grid only has the digits 1 to 9.</p>
      <div class="rv-grid"><div class="rv-grid-svg"></div>
        <p class="rv-small">${repeats.length ? `<b>Repeated digits:</b> ${repeats.map((r) => `${NUMW[r.count] ?? r.count} ${r.digit}s (${REPEAT_NOUN[r.digit]})`).join(', ')}.` : 'No digit repeats in your date.'}</p></div>`;
    (secGrid.querySelector('.rv-grid-svg') as HTMLElement).appendChild(gridSvg);
    const gridMore = el('p', 'rv-small');
    gridMore.innerHTML = '<a href="/planes/your-grid/">See your grid, and what completes it &rarr;</a>';
    secGrid.appendChild(gridMore);
    depth.appendChild(secGrid);

    // 3. Your patterns.
    const secPat = el('section', 'rv-sec');
    secPat.id = 'rv-patterns';
    const filledP = patterns.filter((p) => p.kind === 'filled');
    const emptyP = patterns.filter((p) => p.kind === 'empty');
    const patHTML = (p: (typeof patterns)[number]) => `
      <div class="rv-pat"><p><b>${p.name ?? 'Unnamed pattern'}</b> <span class="rv-cells">${p.row ? `${p.row} (${p.cells.join(', ')})` : p.cells.join(', ')}</span></p>
      <p class="rv-small">${p.reading}${p.note ? ` ${p.note}` : ''}</p></div>`;
    secPat.innerHTML = `
      <h3>Your patterns</h3>
      <p class="rv-small">Phillips gives a name to each line of three boxes. He calls them patterns.</p>
      ${filledP.length ? `<p class="rv-sub">Lines your date completes</p>${filledP.map(patHTML).join('')}` : ''}
      ${emptyP.length ? `<p class="rv-sub">Lines your date leaves open</p>${emptyP.map(patHTML).join('')}` : ''}
      ${!patterns.length ? '<p class="rv-small">Your date has no complete or fully open lines, so no named pattern applies.</p>' : ''}
      <p class="rv-sub">The middle box</p><p class="rv-small">${middleBoxNote(m, d, y)}</p>`;
    depth.appendChild(secPat);

    // 4. This year.
    const pyDigits = `${m}${d}${yr}`.split('');
    const pySum = pyDigits.reduce((a, b) => a + +b, 0);
    const pySteps = [`${pyDigits.join(' + ')} = ${pySum}`];
    for (let cur = pySum; cur > 9; ) {
      const nx = String(cur).split('').reduce((a, b) => a + +b, 0);
      pySteps.push(`${String(cur).split('').join(' + ')} = ${nx}`);
      cur = nx;
    }
    const start = yr - (py - 1);
    const cycle = Array.from({ length: 9 }, (_, i) => start + i)
      .map((Y) => {
        const n = personalYear(m, d, Y);
        return `<li class="${Y === yr ? 'now' : Y < yr ? 'past' : ''}"><span class="rv-cy-y">${Y}</span><span class="rv-cy-n">${n}</span><span>${YEAR_SHORT[n]}${Y === yr ? ' · <b>you are here</b>' : ''}</span></li>`;
      })
      .join('');
    const pk = pyramids(m, d, y);
    const an = (n: number) => (n === 8 || n === 11 ? `an ${n}` : `a ${n}`);
    const nextPk = pk.peaks.find((k) => k.year + 3 >= yr);
    const peakLine =
      `Phillips marks four peak years, nine years apart, each in a Personal Year 9: ${pk.peaks.map((k) => `${k.year} (age ${k.age}, ${an(k.peak)})`).join(', ')}. ` +
      (nextPk
        ? nextPk.year - 1 <= yr
          ? `${yr} sits inside the years he links with your ${nextPk.year} peak, ${an(nextPk.peak)}: ${PEAK_READING[nextPk.peak].short}. `
          : `Your next one is ${nextPk.year}, ${an(nextPk.peak)}: ${PEAK_READING[nextPk.peak].short}. `
        : '') +
      `<a href="/peak-years/?m=${m}&d=${d}&y=${y}">See your peak years &rarr;</a>`;
    const tl = pinnacleTimeline(m, d, y);
    const ageNow = ageOn(m, d, y);
    const chNow = ageNow >= 0 ? chapterAt(tl, ageNow) : null;
    const chapterLine = chNow
      ? `Numerology divides life into four long chapters, each with a number called a Pinnacle. At ${ageNow} you are in your ${CHAPTER_NAME[chNow.n - 1].toLowerCase()} (${chNow.startYear} to ${chNow.endYear ?? 'on'}), ${an(chNow.pinnacle)}: ${PINNACLE_READING[chNow.pinnacle].short}. <a href="/pinnacles/?m=${m}&d=${d}&y=${y}">See your life as a timeline &rarr;</a>`
      : '';
    const secYear = el('section', 'rv-sec');
    secYear.id = 'rv-year';
    secYear.innerHTML = `
      <h3>This year</h3>
      <p><b>${yr} is your Personal Year ${py}</b>: ${YEAR_PLAIN[py]}.</p>
      <p class="rv-small">${YEAR_TRADITION[py]} That describes the year. It does not decide anything for you.</p>
      ${cusp ? `<p class="rv-small">In the last months of a year, some people notice a little of the next one. Phillips dates this from ${MONTHS[cusp.startMonth - 1]} 1 in a Personal Year ${py}, so next year's ${cusp.nextPy} (${YEAR_SHORT[cusp.nextPy]}) may already show a little.</p>` : ''}
      <details class="rv-how"><summary>How we got this</summary>
        <p class="rv-small">Add the digits of your birth month, your birth day, and this year, then keep adding until one digit is left.</p>
        <ul class="rv-math">${pySteps.map((t) => `<li>${t}</li>`).join('')}</ul></details>
      <p class="rv-sub">Your nine-year cycle</p>
      <p class="rv-small">The numbers repeat every nine years. This list shows what each year is for, not how good it will be.</p>
      <ol class="rv-cycle">${cycle}</ol>`;
    // The chapter comes before the year: big picture first.
    const secChapter = el('section', 'rv-sec');
    secChapter.id = 'rv-chapter';
    secChapter.innerHTML = `
      <h3>Your chapter of life</h3>
      <p>${chapterLine}</p>
      <p class="rv-sub">Your peak years</p>
      <p class="rv-small">${peakLine}</p>`;
    depth.insertBefore(secChapter, depth.querySelector('#rv-grid'));
    depth.insertBefore(secYear, depth.querySelector('#rv-grid'));

    // Go deeper: everything Phillips says, unchanged, folded by default.
    const compounded = notableCountReadings(pr.counts);
    const isolated = findIsolated(pr.counts);
    const pivot = pivotFive(pr.counts);
    const chem = planeChemistry(lp, py);
    const facet = facetsFor(lp);
    const lensKeys: LensKey[] = ['mind', 'phys', 'soul'];
    const filledA = ARROWS.filter((a) => a.cells.every((n) => pr.counts[n] > 0));
    const emptyA = ARROWS.filter((a) => a.cells.every((n) => !pr.counts[n]));
    const karmic = karmicDebts(m, d, y);
    const deeper = el('details', 'rv-deeper');
    deeper.innerHTML = `
      <summary>Go deeper: Phillips's own words for each part</summary>
      <div class="rv-deep">
        ${mr.diverges ? `<p><b>Two readings.</b> ${mr.divergenceReason}</p>` : ''}
        ${mr.hiddenMasters.length ? `<p><b>Master numbers in your date.</b> ${mr.hiddenMasters.map((h) => h.note).join(' ')}</p>` : ''}
        <p><b>Rows.</b> Phillips calls each row a plane: the Mind plane, the Soul plane, and the Physical plane.</p>
        ${pr.structure.length ? `<p><b>Structure.</b> ${pr.structure.map((s) => s.detail).join(' ')}</p>` : ''}
        ${compounded.map((c) => `<p><b>${c.count} × ${c.digit}.</b> ${c.reading.replace(/^[^:]+:\s*/, '')}</p>`).join('')}
        ${filledA.map((a) => `<p><b>${a.filledName}.</b> ${a.filled}</p>`).join('')}
        ${emptyA.map((a) => `<p><b>${a.emptyName}.</b> ${a.empty}</p>`).join('')}
        <p><b>The 5.</b> ${pivot.reading}</p>
        ${isolated.map((i) => `<p><b>${i.digit} on its own.</b> ${i.reading}</p>`).join('')}
        <p><b>The cycle.</b> Phillips draws the nine years as a wave, with peaks in the 9 and 1 years, a smaller peak in the 6, and quieter years in the 4 and 7.</p>
        <p><b>Phillips's heading for Personal Year ${py}.</b> ${YEAR_HEADING[py]}.</p>
        ${chem ? `<p><b>Your Life Path and this year.</b> ${chem.reading}</p>` : ''}
        <p><b>Your ${lp}, three ways.</b></p>
        ${lensKeys.map((k) => `<p><i>${LENS_META[k].label}.</i> ${facet[k].lead} ${facet[k].body}</p>`).join('')}
        ${karmic.length ? `<p><b>A number from another author.</b> Some other books would call your ${karmic.map((k) => `${k.value}/${k.over}`).join(' and ')} a Karmic Debt. Phillips does not use this idea, so it is not part of this reading. <a href="/other-numbers/?m=${m}&d=${d}&y=${y}">What it means, and why it is kept separate</a></p>` : ''}
      </div>`;
    depth.appendChild(deeper);

    // What next, no dead ends, all free.
    const next = el('div', 'reveal-next');
    next.innerHTML = `
      <a class="next-link" href="/pinnacles/?m=${m}&d=${d}&y=${y}">See your life in four chapters &rarr;</a>
      <a class="next-link" href="/life-path/${lp}/">Read Life Path ${lp} in full &rarr;</a>
      <a class="next-link" href="/name-numerology/">Add your name for more numbers &rarr;</a>`;
    depth.appendChild(next);

    this.stage.appendChild(depth);
    await this.appear(depth);
    if (stale()) return;

    // Drop the grid digits in one at a time (instant grid already shown if reduced motion).
    if (!reducedMotion()) await animateGrid(140);
  }


  private async appear(node: HTMLElement) {
    if (this.quiet) {
      // Returning visitor: land the element already in place, no transition.
      node.classList.add('in');
      return;
    }
    node.classList.add('pre');
    // force reflow so the transition runs
    void node.offsetHeight;
    node.classList.add('in');
    await wait(120);
  }
}

function planeCss(p: Plane): string {
  return p === 'phys' ? 'physical' : p === 'soul' ? 'soul' : 'mind';
}

customElements.define('number-reveal', NumberReveal);
