/**
 * today.ts — the daily almanac island.
 *
 * Shows today's Universal Day (the shared background number everyone is under)
 * and, if the person gives a birth date, their own Personal Day inside it.
 * Uses cycles.ts. Descriptive, mirror-not-oracle.
 */

import { universalDay, universalYear, personalDay, personalYear } from '../lib/numerology/cycles';
import { meaningFor } from '../data/meanings';
import { PLANE_OF } from '../lib/numerology/planes';
import { base } from '../lib/numerology/core';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** A short, descriptive gloss for each day number, in the site's register. */
const DAY_GLOSS: Record<number, string> = {
  1: 'a day that tends to favour starting, initiative, the first move.',
  2: 'a day that tends to favour patience, cooperation, and letting things settle.',
  3: 'a day that tends to favour expression, connection, and lighter creative work.',
  4: 'a day that tends to favour focus, structure, and steady practical work.',
  5: 'a day that tends to favour change, movement, and staying open to the unexpected.',
  6: 'a day that tends to favour home, care, and tending the people close to you.',
  7: 'a day that tends to favour reflection, depth, and time on your own.',
  8: 'a day that tends to favour capability, decisions, and matters of work and worth.',
  9: 'a day that tends to favour finishing, releasing, and the wider view.',
};

class TodayTool extends HTMLElement {
  connectedCallback() {
    const now = new Date();
    const ud = universalDay(now);
    const uy = universalYear(now.getFullYear());
    const dateStr = `${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

    this.innerHTML = `
      <div class="td">
        <div class="td-universal">
          <span class="td-lab">Today, ${dateStr}</span>
          <div class="td-big">
            <span class="td-num num-hero" data-plane="${PLANE_OF[base(ud)]}">${ud}</span>
            <div class="td-big-text">
              <span class="td-big-name">Universal Day ${ud}</span>
              <p class="td-big-gloss">${DAY_GLOSS[ud] || ''}</p>
            </div>
          </div>
          <p class="td-universal-note">
            The Universal Day is the same number for everyone, everywhere. It comes
            from today's full date reduced to a single digit. This year's Universal
            Year is ${uy}, the longer background tone underneath it.
          </p>
        </div>

        <div class="td-personal">
          <p class="td-personal-lab">Want your own day inside it?</p>
          <form class="td-form" id="td-form">
            <div class="td-inputs">
              <select id="td-month" aria-label="Birth month">
                ${MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('')}
              </select>
              <input id="td-day" type="number" min="1" max="31" placeholder="Day" aria-label="Birth day" />
              <button type="submit" class="td-go">Show my day</button>
            </div>
          </form>
          <div class="td-result" id="td-result" hidden></div>
        </div>
      </div>`;

    const el = this;
    el.querySelector('[data-plane]') &&
      ((el.querySelector('[data-plane]') as HTMLElement).style.color =
        `var(--plane-${PLANE_OF[base(ud)] === 'phys' ? 'physical' : PLANE_OF[base(ud)]})`);

    const form = el.querySelector('#td-form') as HTMLFormElement;
    const result = el.querySelector('#td-result') as HTMLElement;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const month = parseInt((el.querySelector('#td-month') as HTMLSelectElement).value, 10);
      const day = parseInt((el.querySelector('#td-day') as HTMLInputElement).value, 10);
      if (!day || day < 1 || day > 31) {
        result.hidden = false;
        result.innerHTML = `<p class="td-error">Enter a valid birth day.</p>`;
        return;
      }
      const pd = personalDay(month, day, new Date());
      const py = personalYear(month, day);
      result.hidden = false;
      result.innerHTML = `
        <div class="td-personal-result">
          <span class="td-pnum num-hero" data-plane="${PLANE_OF[base(pd)]}">${pd}</span>
          <div>
            <span class="td-pname">Your Personal Day is ${pd}</span>
            <p class="td-pgloss">For you today, this reads as ${DAY_GLOSS[pd] || 'a day of its own texture.'}</p>
            <p class="td-pnote">Your Personal Year is ${py}, your own current thread inside the ${uy} everyone shares.</p>
          </div>
        </div>`;
      const pn = result.querySelector('[data-plane]') as HTMLElement;
      if (pn) pn.style.color = `var(--plane-${PLANE_OF[base(pd)] === 'phys' ? 'physical' : PLANE_OF[base(pd)]})`;
    });
  }
}

customElements.define('today-tool', TodayTool);
