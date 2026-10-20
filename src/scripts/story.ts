/**
 * story.ts: renders the four-part story at /story/ from the stored birth date.
 * Part is chosen by the URL hash (#1 to #4). Nothing is sent anywhere.
 */
import { getStoredDate, type StoredDate } from './presence-store';
import { mountDateBars } from './date-bar';
import { dateFormHTML, wireDateForm } from './date-form';
import { masterReveal } from '../lib/numerology/master-reveal';
import { allDigits, base, reduceLadder } from '../lib/numerology/core';
import { personalYear, personalDay, DAY_WORDS } from '../lib/numerology/cycles';
import { pinnacleTimeline, ageOn, chapterAt } from '../lib/numerology/pinnacles';
import { tally, GRID_POS } from '../lib/numerology/planes';
import { ARROWS } from '../data/arrows';
import { PINNACLE_READING, CHALLENGE_SHORT, CHAPTER_NAME } from '../data/pinnacle-readings';
import { YEAR_SHORT } from '../data/headline-clauses';
import { meaningFor } from '../data/meanings';
import { LIFE_PATH_CONTENT } from '../data/life-path-content';
import { LP_STORY, ARROW_STORY, REPEAT_STORY, DAY_RICH, YEAR_RICH, STORY_PARTS, ORDINAL, COUNT_WORD } from '../data/story-copy';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SEG = ['var(--plane-physical)', 'var(--plane-soul)', 'var(--plane-mind)', 'var(--accent)'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** 'a 7', 'an 8', 'an 11' */
const aN = (n: number) => (n === 8 || n === 11 || n === 18 ? 'an ' : 'a ') + n;

const ICON: Record<string, string> = {
  gift: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  stretch: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  shows: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  ahead: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const icon = (k: string) =>
  `<span class="app-chip" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></span>`;
const chev = '<svg class="app-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

const row = (main: string, sub = '', left = '', right = '', href = '') => {
  const inner = `${left}<span class="app-row-txt"><span class="app-row-main">${main}</span>${sub ? `<span class="app-row-sub">${sub}</span>` : ''}</span>${right}`;
  return href ? `<a class="app-row" href="${href}">${inner}</a>` : `<div class="app-row">${inner}</div>`;
};
const disc = (title: string, body: string) => `<details class="app-disc"><summary>${title}</summary><div class="app-disc-body">${body}</div></details>`;

function top(part: number) {
  return `<div class="app-top">
    <div class="app-top-row"><p class="app-label">Your story · ${part} of 4</p><a class="app-link" href="/calculator/">Whole chart</a></div>
    <div class="app-progress" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<span class="${i <= part ? 'on' : ''}"></span>`).join('')}</div>
  </div>
  <div data-nw-datebar></div>`;
}

function actions(part: number) {
  const next = ['Next: the chapters of your life', 'Next: where you are now', 'Next: what you work with', 'See your whole chart'][part - 1];
  const href = part < 4 ? `#${part + 1}` : '/calculator/';
  const back = part > 1 ? `<a class="app-link" href="#${part - 1}">Back</a>` : '';
  return `<div class="app-actions"><a class="app-btn app-btn--auto" href="${href}" data-next>${next}</a>${back}</div>`;
}

function rail(part: number, dt: StoredDate) {
  const rows = STORY_PARTS.map((p, i) => {
    const on = i + 1 === part;
    return `<a class="app-row" href="#${i + 1}"${on ? ' aria-current="step"' : ''}><span class="app-chip app-chip--sm${on ? ' app-chip--on' : ''}">${i + 1}</span><span class="app-row-txt"><span class="app-row-main">${p.title}</span><span class="app-row-sub">${p.sub}</span></span></a>`;
  }).join('');
  // Whose story this is now lives in the shared date bar at the top of the
  // page, so the side outline no longer repeats it.
  void dt;
  return `<div class="app-card app-outline"><p class="app-label">Your story</p>${rows}</div>`;
}

// ---------- Part 1: who you are ----------
function part1(dt: StoredDate) {
  const mr = masterReveal(dt.month, dt.day, dt.year);
  const lp = mr.lifePath;
  const st = LP_STORY[lp] ?? LP_STORY[base(lp)];
  const digits = allDigits(dt.month, dt.day, dt.year);
  const total = digits.reduce((a, b) => a + b, 0);
  const ladder = reduceLadder(total);
  const steps = ladder.slice(1).map((v, i) => `${String(ladder[i]).split('').join('+')} = ${v}`).join(', then ');
  const portrait = LIFE_PATH_CONTENT[lp]?.portrait ?? '';
  return `
    ${top(1)}
    <h1 class="app-title">Who you are</h1>
    <div class="app-hero"><span class="app-hero-n">${lp}</span><span class="app-hero-t"><span class="app-label">Life Path</span><span class="app-hero-name">${meaningFor(lp).title}</span></span></div>
    <p class="app-lead">${st.lead}</p>
    <div class="app-card">
      ${row('Your gift', st.gift, icon('gift'))}
      ${row('Your stretch', st.stretch, icon('stretch'))}
      ${row('Where it shows', st.shows, icon('shows'))}
    </div>
    <div class="app-card">
      ${disc(`Read more about the ${lp}`, `<p class="app-body">${portrait}</p><a class="app-link" href="/life-path/${lp}/">The full Life Path ${lp} page</a>`)}
      ${disc(`How we found your ${lp}`, `<p class="app-body">Every digit of ${MONTHS[dt.month - 1]} ${dt.day}, ${dt.year}, added until one digit is left${lp > 9 ? `, keeping the master number ${lp}` : ''}.</p><p class="app-math">${digits.join(' + ')} = ${total}${steps ? `, then ${steps}` : ''}</p>${mr.methodNote ? `<p class="app-small">${mr.methodNote}</p>` : ''}`)}
      ${disc('Where this comes from', `<p class="app-body">David A. Phillips, <i>The Complete Book of Numerology</i>, chapter 7, where this is called the Ruling Number.</p><a class="app-link" href="/history/">Where numerology comes from</a>`)}
    </div>
    ${actions(1)}`;
}

/** One plain line when the next chapter starts within two calendar years. */
function turningLine(tl: ReturnType<typeof pinnacleTimeline>, cur: ReturnType<typeof chapterAt>, yr: number): string {
  const next = tl.chapters[cur.n];
  if (!next) return '';
  const diff = next.startYear - yr;
  if (diff < 0 || diff > 2) return '';
  const when = diff === 0
    ? `later this year, on your birthday, when you turn ${next.startAge}`
    : diff === 1
      ? `next year, in ${next.startYear}, the year you turn ${next.startAge}`
      : `in ${next.startYear}, the year you turn ${next.startAge}`;
  return `<p class="app-row-main">Your ${ORDINAL[next.n - 1]} chapter begins ${when}.</p><p class="app-small">${aN(next.pinnacle).replace(/^a/, 'A')}: ${PINNACLE_READING[next.pinnacle].short}.</p>`;
}

// ---------- Part 2: the chapters so far ----------
function part2(dt: StoredDate, now: Date) {
  const tl = pinnacleTimeline(dt.month, dt.day, dt.year);
  const age = ageOn(dt.month, dt.day, dt.year, now);
  const cur = chapterAt(tl, age);
  const segs = tl.chapters.map((c, i) => {
    const len = c.endAge === null ? 18 : c.endAge - c.startAge;
    const h = Math.round(84 + len * 3);
    const isCur = c.n === cur.n;
    const future = c.startAge > age;
    const r = PINNACLE_READING[c.pinnacle];
    const ages = c.endAge === null ? `${c.startAge} on` : `${c.startAge} to ${c.endAge}`;
    let nowMark = '';
    if (isCur) {
      const pct = Math.min(0.85, Math.max(0.12, (age - c.startAge) / (c.endAge === null ? 20 : len)));
      nowMark = `<span class="tl-now" style="top:calc(${(pct * 100).toFixed(0)}% - 10px)"></span>`;
    }
    const nowLab = isCur ? `<span class="tl-now-lab" style="top:calc(${(Math.min(0.85, Math.max(0.12, (age - c.startAge) / (c.endAge === null ? 20 : len))) * 100).toFixed(0)}% - 10px)"><b>Now</b><span class="tl-age">${now.getFullYear()}</span></span>` : '';
    const lead = isCur ? 'You are in this chapter now. ' : future ? 'This chapter is still ahead. ' : '';
    const repeat = i > 0 && c.pinnacle === tl.chapters[i - 1].pinnacle
      ? `<span class="app-small tl-repeat">The same number as your ${CHAPTER_NAME[i - 1].toLowerCase()}. Meeting it a second time is often about going deeper, not starting over.</span>`
      : '';
    return `<div class="tl-seg${future ? ' is-future' : ''}" style="--seg:${SEG[i]};min-height:${h}px">
      <div class="tl-when"><span class="tl-year">${c.startYear}</span><span class="tl-age">age ${c.startAge}</span>${nowLab}</div>
      <div class="tl-rail">${nowMark}</div>
      <div class="tl-body"><button type="button" class="tl-card" aria-expanded="${isCur}" data-tl>
        <span class="tl-card-top"><span class="tl-card-txt"><span class="app-label">Ages ${ages}</span><span class="tl-card-name">${cap(r.short)}</span>${isCur ? '<span class="tl-here">You are here</span>' : ''}</span><span class="app-chip">${c.pinnacle}</span></span>
        <span class="tl-card-more">${repeat}${lead}${r.plain[i]}<span class="app-small">The challenge that runs through it: ${CHALLENGE_SHORT[c.challenge]}.</span></span>
      </button></div>
    </div>`;
  }).join('');
  const math = tl.chapters.map((c, i) => `${cap(ORDINAL[i])}: ${c.pinnacleFrom[0]} + ${c.pinnacleFrom[1]} = ${c.pinnacle}`).join('<br>');
  const agree = tl.agree
    ? `Phillips's Peak years for your date fall at the same ages: ${tl.phillipsAges.join(', ')}.`
    : `Phillips places his Peak years at different ages for your date: ${tl.phillipsAges.join(', ')}.`;
  const firstOnly = cur.n === 1;
  const title = firstOnly ? 'The chapters of your life' : 'The chapters so far';
  const lead = firstOnly
    ? 'Your life moves in four long chapters. Each one arrives with its own number, its own quality, its own thing to build or learn. You are in the first one now. The others are named here so you can recognize them when you get there. It is not a forecast.'
    : 'Your life moves in four long chapters. Each one arrives with its own number, its own quality, its own thing to build or learn. Look back over what you have lived and notice what fits.';
  const turning = turningLine(tl, cur, now.getFullYear());
  const masterNote = tl.chapters.slice(0, 2).some((c) => c.pinnacle === 11)
    ? '<p class="app-small">When a chapter is an 11, it counts as 2 when the chapters are added together, as most books do. That is why a 2 can appear in the third line.</p>'
    : '';
  return `
    ${top(2)}
    <h1 class="app-title">${title}</h1>
    <p class="app-lead">${lead}</p>
    ${turning ? `<div class="app-card app-card--pad app-turning">${turning}</div>` : ''}
    <div class="tl">${segs}</div>
    <div class="app-card">
      ${disc('How we found your chapters', `<p class="app-body">Your first chapter ends at 36 minus your Life Path, reduced to one digit (${tl.lifePathSingle}), so at ${tl.firstEnd}. The next two last nine years each.</p><p class="app-math">${math}</p>${masterNote}`)}
      ${disc('Where this comes from', `<p class="app-body">These are the Pinnacles of modern numerology books. ${agree}</p><a class="app-link" href="/pinnacles/">Open your full timeline</a>`)}
    </div>
    ${actions(2)}`;
}

// ---------- Part 3: where you are now ----------
function part3(dt: StoredDate, now: Date) {
  const yr = now.getFullYear();
  const tl = pinnacleTimeline(dt.month, dt.day, dt.year);
  const age = ageOn(dt.month, dt.day, dt.year, now);
  const cur = chapterAt(tl, age);
  const py = personalYear(dt.month, dt.day, yr);
  const pd = personalDay(dt.month, dt.day, now);
  const start = yr - (py - 1);
  const strip = Array.from({ length: 9 }, (_, i) => {
    const y = start + i;
    const cls = y === yr ? 'is-now' : y > yr ? 'is-future' : '';
    return `<span class="${cls}"><b>${i + 1}</b><i>’${String(y).slice(2)}</i></span>`;
  }).join('');
  const r = PINNACLE_READING[cur.pinnacle];
  const range = cur.endYear === null ? `from ${cur.startYear} on` : `${cur.startYear} to ${cur.endYear}`;

  let ahead: string;
  const next = tl.chapters[cur.n];
  if (next) {
    const pyNext = personalYear(dt.month, dt.day, next.startYear);
    const peak = tl.phillipsAges.includes(next.startAge);
    ahead = `In ${next.startYear}, the year you turn ${next.startAge}, your ${ORDINAL[next.n - 1]} chapter opens: ${aN(next.pinnacle)}, ${PINNACLE_READING[next.pinnacle].short}.`;
    if (pyNext === 9) ahead += ` That year is also a Personal Year 9, the last year of a cycle, so one chapter ends at the same moment another begins.`;
    if (peak) ahead += ' David Phillips, the numerologist this site follows, calls it a Peak year.';
  } else {
    const nine = start + 8;
    ahead = `Your current 9-year cycle closes in ${nine} with a 9 year, a completion before the next cycle begins.`;
  }
  const md = `${dt.month}${dt.day}`.split('').map(Number);
  const yd = String(yr).split('').map(Number);
  const sum = [...md, ...yd].reduce((a, b) => a + b, 0);
  return `
    ${top(3)}
    <h1 class="app-title">Where you are now</h1>
    <p class="app-lead">You are in year ${py} of a 9-year cycle, inside your ${ORDINAL[cur.n - 1]} chapter. Three time frames sit one inside the next: your chapter, your 9-year cycle, and today.</p>
    <div class="app-card">
      <p class="app-label">Your chapter, your year, your day</p>
      ${row(`${CHAPTER_NAME[cur.n - 1]} · ${aN(cur.pinnacle)}`, `${cap(r.short)}, ${range}`, `<span class="app-chip">${cur.pinnacle}</span>`)}
      <div class="cy-wrap"><p class="app-small">Your 9-year cycle runs from ${start} to ${start + 8}. This is year ${py}.</p><div class="cy">${strip}</div></div>
      ${row(`Year ${py}`, YEAR_RICH[py], `<span class="app-chip">${py}</span>`)}
      ${row(`Day ${pd}`, DAY_RICH[base(pd)], `<span class="app-chip">${pd}</span>`, '', '/today/')}
    </div>
    <div class="app-card">${row('Looking ahead', ahead, icon('ahead'))}</div>
    <div class="app-card">
      ${disc('How we found your year', `<p class="app-body">Your birth month and day, plus the current year, added until one digit is left.</p><p class="app-math">${[...md, ...yd].join(' + ')} = ${sum}${sum > 9 ? `, then ${reduceLadder(sum).slice(1).join(', then ')}` : ''}</p>`)}
      ${disc('Where this comes from', `<p class="app-body">David A. Phillips, <i>The Complete Book of Numerology</i>, chapter 9 (Personal Years) and chapter 11 (Peak years).</p><a class="app-link" href="/today/">Your day, every day</a>`)}
    </div>
    ${actions(3)}`;
}

// ---------- Part 4: what you work with ----------
function part4(dt: StoredDate) {
  const digits = `${dt.month}${dt.day}${dt.year}`.split('').map(Number).filter((d) => d >= 1 && d <= 9);
  const counts = tally(digits);
  const pos = (n: number) => GRID_POS[n];
  const cells: string[] = Array(9).fill('');
  for (let n = 1; n <= 9; n++) {
    const [r, c] = pos(n);
    // One digit per cell, with a small count for repeats, so two 1s read as
    // "1 ×2" rather than as the number eleven.
    const k = counts[n];
    const v = k > 0 ? `<b>${n}${k > 1 ? `<small>×${k}</small>` : ''}</b>` : '';
    cells[r * 3 + c] = `<span class="${k ? '' : 'is-empty'}" aria-label="${k ? `${k} × ${n}` : `no ${n}`}">${v}</span>`;
  }
  const center = (n: number) => { const [r, c] = pos(n); return [((c + 0.5) / 3) * 100, ((r + 0.5) / 3) * 100]; };
  const COL = ['var(--accent)', 'var(--plane-soul)', 'var(--plane-physical)', 'var(--plane-mind)'];
  const found = ARROWS.map((a) => {
    const have = a.cells.every((n: number) => counts[n] > 0);
    const open = a.cells.every((n: number) => counts[n] === 0);
    return have || open ? { a, have } : null;
  }).filter(Boolean) as { a: (typeof ARROWS)[number]; have: boolean }[];
  const lines = found.map((f, i) => {
    const [x1, y1] = center(f.a.cells[0]);
    const [x2, y2] = center(f.a.cells[2]);
    return `<line x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%" stroke="${COL[i % 4]}" class="${f.have ? '' : 'is-open'}"/>`;
  }).join('');
  const rows: string[] = found.map((f, i) => {
    const s = ARROW_STORY[f.a.id];
    const title = f.have ? f.a.filledName : f.a.emptyName;
    return row(title, f.have ? s.have : s.open, `<span class="app-swatch" aria-hidden="true" style="color:${COL[i % 4]}"><i class="${f.have ? '' : 'is-open'}" style="background:${COL[i % 4]}"></i></span>`);
  });
  for (let n = 1; n <= 9; n++) {
    if (counts[n] >= 2) {
      const k = Math.min(counts[n], 4) as 2 | 3 | 4;
      const label = `${COUNT_WORD[counts[n]] ?? counts[n]} ${n}${counts[n] === 1 ? '' : 's'}`;
      rows.push(row(label, REPEAT_STORY[n][k], `<span class="app-chip">${n}</span>`));
    }
  }
  const empty = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => counts[n] === 0);
  return `
    ${top(4)}
    <h1 class="app-title">What you work with</h1>
    <p class="app-lead">Every digit of your birth date has a place on this grid. When three cells in a row, column, or diagonal are all filled or all empty, that pattern has a name and a meaning. David Phillips, the numerologist this site follows, reads each one as a characteristic you carry.</p>
    <div class="gr-wrap"><div class="gr-rows" aria-hidden="true"><span>Mind</span><span>Soul</span><span>Physical</span></div><div class="gr" role="img" aria-label="Your birth date grid">${cells.join('')}<svg aria-hidden="true">${lines}</svg></div></div>
    <div class="app-card"><p class="app-label">What your patterns mean</p>${rows.length ? rows.join('') : row('Each number is its own quality', 'Your grid has no complete lines and no repeats. Each number present in your date stands on its own, distinct rather than amplified.')}</div>
    <div class="app-card">
      ${disc('How we made your grid', `<p class="app-body">Each digit of ${dt.month}/${dt.day}/${dt.year} goes in its own square: 3 6 9 on top (the Mind row), 2 5 8 in the middle (the Soul row), 1 4 7 on the bottom (the Physical row). Phillips calls each row a plane. A digit that appears more than once shows a small count. Zeros are left out.${empty.length ? ` Your empty squares: ${empty.join(', ')}.` : ''}</p>`)}
      ${disc('Where this comes from', `<p class="app-body">David A. Phillips, <i>The Complete Book of Numerology</i>, chapter 5 (the grid) and chapter 6 (the arrows).</p><a class="app-link" href="/planes/">Explore your grid in depth</a>`)}
    </div>
    ${actions(4)}`;
}

// ---------- mount ----------
class NwStory extends HTMLElement {
  connectedCallback() {
    const render = () => {
      const dt = getStoredDate();
      const main = this.querySelector<HTMLElement>('[data-story-main]')!;
      const side = this.querySelector<HTMLElement>('[data-story-rail]')!;
      if (!dt) {
        side.innerHTML = '';
        main.innerHTML = `
          <div class="app-top"><p class="app-label">Your story</p></div>
          <h1 class="app-title">Your birth date holds a story</h1>
          <p class="app-lead">Share it below and we will read it together, one part at a time. Each number shows how it was found, so you can see for yourself.</p>
          <div class="app-card app-card--pad">${dateFormHTML({ button: 'Begin my story' })}<p class="app-small">Your date stays on this device.</p></div>`;
        wireDateForm(main, () => { location.hash = '#1'; render(); });
        return;
      }
      const part = Math.min(4, Math.max(1, parseInt(location.hash.slice(1), 10) || 1));
      const now = new Date();
      main.innerHTML = [part1, part2, part3, part4][part - 1](dt, now);
      mountDateBars(main);
      side.innerHTML = rail(part, dt);
      document.title = `${STORY_PARTS[part - 1].title} · Your story · Numbers World`;
      main.querySelectorAll<HTMLButtonElement>('[data-tl]').forEach((b) =>
        b.addEventListener('click', () => {
          const open = b.getAttribute('aria-expanded') === 'true';
          main.querySelectorAll('[data-tl]').forEach((o) => o.setAttribute('aria-expanded', 'false'));
          b.setAttribute('aria-expanded', String(!open));
        }),
      );
    };
    render();
    window.addEventListener('hashchange', () => { render(); window.scrollTo({ top: 0 }); });
    window.addEventListener('nw-presence-change', render);
  }
}
customElements.define('nw-story', NwStory);
