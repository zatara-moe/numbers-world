/**
 * today-app.ts: the Today tab (Phase 8). Everything is computed here, in the
 * visitor's own local time, so the day never disagrees with their clock.
 */
import { getStoredDate } from './presence-store';
import { mountDateBars } from './date-bar';
import { dateFormHTML, wireDateForm } from './date-form';
import { base, reduceLadder } from '../lib/numerology/core';
import { universalDay, personalDay, personalYear, personalYearCusp, season, DAY_WORDS } from '../lib/numerology/cycles';
import { pinnacleTimeline, ageOn, chapterAt } from '../lib/numerology/pinnacles';
import { PINNACLE_READING } from '../data/pinnacle-readings';
import { YEAR_SHORT } from '../data/headline-clauses';
import { ORDINAL, DAY_RICH, YEAR_RICH } from '../data/story-copy';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const chev = '<svg class="app-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
const row = (main: string, sub = '', left = '', href = '') => {
  const inner = `${left}<span class="app-row-txt"><span class="app-row-main">${main}</span>${sub ? `<span class="app-row-sub">${sub}</span>` : ''}</span>${href ? chev : ''}`;
  return href ? `<a class="app-row" href="${href}">${inner}</a>` : `<div class="app-row">${inner}</div>`;
};
const chip = (n: number | string) => `<span class="app-chip">${n}</span>`;
const aN = (n: number) => (n === 8 || n === 11 ? 'an ' : 'a ') + n;
const sumLine = (parts: number[]) => {
  const digits = parts.map(String).join('').split('').map(Number);
  const total = digits.reduce((a, b) => a + b, 0);
  const ladder = reduceLadder(total);
  return `${digits.join(' + ')} = ${total}${ladder.length > 1 ? `, then ${ladder.slice(1).join(', then ')}` : ''}`;
};

class NwToday extends HTMLElement {
  connectedCallback() {
    const render = () => {
      const now = new Date();
      const main = this.querySelector<HTMLElement>('[data-td-main]')!;
      const rail = this.querySelector<HTMLElement>('[data-td-rail]')!;
      const ud = universalDay(now);
      const sea = season(now);
      const label = `<div class="app-top"><p class="app-label">Today · ${WEEKDAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}</p></div>`;
      const seasonCard = `<div class="app-card"><p class="app-label">This season</p>${row(sea.name, sea.line)}</div>`;
      const dt = getStoredDate();

      if (!dt) {
        main.innerHTML = `${label}
          <h1 class="app-title">Today is ${aN(ud)}</h1>
          <p class="app-lead">${DAY_RICH[ud]} This is the number everyone shares today. Add your birth date to see your own day inside it.</p>
          <div class="app-card app-card--pad">${dateFormHTML({ button: 'Show my day' })}<p class="app-small">Your date stays on this device.</p></div>
          ${seasonCard}
          <div class="app-card">
            <details class="app-disc"><summary>How we found today's ${ud}</summary><div class="app-disc-body"><p class="app-body">Every digit of today's date, added until one digit is left.</p><p class="app-math">${sumLine([now.getMonth() + 1, now.getDate(), now.getFullYear()])}</p></div></details>
          </div>`;
        wireDateForm(main, render);
        rail.innerHTML = `<div class="app-card"><p class="app-label">More to explore</p>
          ${row('The calendar', 'The year, month, and day everyone shares', '', '/calendar/')}
          ${row(`The number ${ud}`, 'What it means in the tradition', chip(ud), `/numbers/${ud}/`)}</div>`;
        return;
      }

      const pd = personalDay(dt.month, dt.day, now);
      const py = personalYear(dt.month, dt.day, now.getFullYear());
      const tl = pinnacleTimeline(dt.month, dt.day, dt.year);
      const age = ageOn(dt.month, dt.day, dt.year, now);
      const ch = age >= 0 ? chapterAt(tl, age) : null;
      const chShort = ch ? PINNACLE_READING[ch.pinnacle].short : '';
      const nextPy = personalYear(dt.month, dt.day, now.getFullYear() + 1);
      const cusp = personalYearCusp(dt.month, dt.day, now);
      const next = ch ? tl.chapters[ch.n] : undefined;
      const soonDiff = next ? next.startYear - now.getFullYear() : 99;
      const soon = next && soonDiff >= 0 && soonDiff <= 2
        ? `Your ${ORDINAL[next.n - 1]} chapter begins ${soonDiff === 0 ? 'later this year' : soonDiff === 1 ? 'next year' : `in ${next.startYear}`}.`
        : '';

      const cuspNote = cusp ? ` Phillips says it starts to build from ${MONTHS[cusp.startMonth - 1]}.` : '';
      const coming = [
        row(`Year ${nextPy} begins January 1`, YEAR_RICH[nextPy] + cuspNote, chip(nextPy)),
        next ? row(`Your ${ORDINAL[next.n - 1]} chapter opens in ${next.startYear}`, `The year you turn ${next.startAge}. ${PINNACLE_READING[next.pinnacle].short.charAt(0).toUpperCase() + PINNACLE_READING[next.pinnacle].short.slice(1)}.`, chip(next.pinnacle), '/story/#2') : '',
      ].join('');

      main.innerHTML = `${label}
        <div data-nw-datebar></div>
        <h1 class="app-title">${aN(pd).replace(/^a/, 'A')} day</h1>
        <p class="app-lead">${DAY_RICH[base(pd)]}${ch ? ` You are in your chapter of ${chShort}, in ${aN(py)} year.` : ` You are in ${aN(py)} year.`}${soon ? ` ${soon}` : ''}</p>
        <div class="app-tiles">
          <a class="app-tile" href="#how"><span class="app-label">Day</span><span class="app-tile-n">${pd}</span><span class="app-tile-t">${DAY_WORDS[base(pd)]}</span></a>
          <a class="app-tile" href="/story/#3"><span class="app-label">Year</span><span class="app-tile-n">${py}</span><span class="app-tile-t">${YEAR_SHORT[py]}</span></a>
          ${ch ? `<a class="app-tile" href="/story/#2"><span class="app-label">Chapter</span><span class="app-tile-n">${ch.pinnacle}</span><span class="app-tile-t">${chShort}</span></a>` : ''}
        </div>
        <p class="app-small">${ud === pd ? `Everyone's day today is also ${aN(ud)}, so your own day and the shared one line up.` : `Everyone's day today is ${aN(ud)}, a day for ${DAY_WORDS[ud]}. Yours is ${aN(pd)}, your own thread inside it.`}</p>
        <div class="app-card"><p class="app-label">Coming up for you</p>${coming}</div>
        ${seasonCard}
        <div class="app-card" id="how">
          <details class="app-disc"><summary>How we found your day</summary><div class="app-disc-body"><p class="app-body">Your birth month and day, plus today's date, added until one digit is left.</p><p class="app-math">${sumLine([dt.month, dt.day, now.getMonth() + 1, now.getDate(), now.getFullYear()])}</p></div></details>
          <details class="app-disc"><summary>How we found your year</summary><div class="app-disc-body"><p class="app-body">Your birth month and day, plus this year.</p><p class="app-math">${sumLine([dt.month, dt.day, now.getFullYear()])}</p></div></details>
          <details class="app-disc"><summary>Where this comes from</summary><div class="app-disc-body"><p class="app-body">David A. Phillips, <i>The Complete Book of Numerology</i>, chapter 9 (Personal Years and Days).</p></div></details>
        </div>`;
      rail.innerHTML = `
        <div class="app-card">${row('Your story', 'Who you are, your chapters, where you are now', chip(1), '/story/')}</div>
        <div class="app-card"><p class="app-label">More to explore</p>
          ${row('The calendar', 'The year, month, and day everyone shares', '', '/calendar/')}
          ${row(`The number ${base(pd)}`, 'What your day number means', chip(base(pd)), `/numbers/${base(pd)}/`)}</div>`;
      mountDateBars(main);
    };
    render();
    window.addEventListener('nw-presence-change', render);
    // Roll over at midnight if the tab stays open.
    const msToMidnight = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1).getTime() - n.getTime() + 500; };
    const tick = () => { render(); setTimeout(tick, msToMidnight()); };
    setTimeout(tick, msToMidnight());
  }
}
customElements.define('nw-today', NwToday);
