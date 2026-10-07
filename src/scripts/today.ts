/**
 * today.ts: the daily almanac island.
 *
 * Shows today's Universal Day (the shared background number everyone is under)
 * and, if the person gives a birth date, their own Personal Day inside it.
 * Uses cycles.ts. Descriptive, mirror-not-oracle.
 */

import { universalDay, universalYear, personalDay, personalYear, personalYearCusp } from '../lib/numerology/cycles';
import { meaningFor } from '../data/meanings';
import { PLANE_OF } from '../lib/numerology/planes';
import { base } from '../lib/numerology/core';
import { getStoredDate, setStoredDate } from './presence-store';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** A short, descriptive gloss for each day number, in the site's register. */
const DAY_GLOSS: Record<number, string> = {
  1: 'a day that tends to favor starting, initiative, the first move.',
  2: 'a day that tends to favor patience, cooperation, and letting things settle.',
  3: 'a day that tends to favor expression, connection, and lighter creative work.',
  4: 'a day that tends to favor focus, structure, and steady practical work.',
  5: 'a day that tends to favor change, movement, and staying open to the unexpected.',
  6: 'a day that tends to favor home, care, and tending the people close to you.',
  7: 'a day that tends to favor reflection, depth, and time on your own.',
  8: 'a day that tends to favor capability, decisions, and matters of work and worth.',
  9: 'a day that tends to favor finishing, releasing, and the wider view.',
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

        <div class="td-personal" id="td-personal"></div>
      </div>`;

    const el = this;
    el.querySelector('[data-plane]') &&
      ((el.querySelector('[data-plane]') as HTMLElement).style.color =
        `var(--plane-${PLANE_OF[base(ud)] === 'phys' ? 'physical' : PLANE_OF[base(ud)]})`);

    const personal = el.querySelector('#td-personal') as HTMLElement;

    // Render the visitor's Personal Day. When we already know their birth date
    // (from any tool, stored in the browser), we open with the answer, an entry
    // addressed to them, not a form. The form is the fallback for a first visit.
    const renderPersonal = () => {
      const stored = getStoredDate();
      if (stored) {
        const pd = personalDay(stored.month, stored.day, new Date());
        const py = personalYear(stored.month, stored.day);
        const cusp = personalYearCusp(stored.month, stored.day);
        const cuspLine = cusp
          ? ` Next year's ${cusp.nextPy} has been rising since ${MONTHS[cusp.startMonth - 1]} 1, the changeover Phillips calls the cusp.`
          : '';
        const planeName = PLANE_OF[base(pd)] === 'phys' ? 'physical' : PLANE_OF[base(pd)];
        personal.innerHTML = `
          <div class="td-personal-result td-personal-known">
            <span class="td-pnum num-hero" style="color:var(--plane-${planeName})">${pd}</span>
            <div>
              <span class="td-pname">Your Personal Day is ${pd}</span>
              <p class="td-pgloss">For you today, this reads as ${DAY_GLOSS[pd] || 'a day of its own texture.'}</p>
              <p class="td-pnote">Your Personal Year is ${py}, your own current thread inside the ${uy} everyone shares.${cuspLine} Your Personal Day turns over at midnight.</p>
              <button type="button" class="td-change" id="td-change">Not you? Change date</button>
            </div>
          </div>`;
        const change = personal.querySelector('#td-change') as HTMLButtonElement;
        change.addEventListener('click', () => renderForm());
      } else {
        renderForm();
      }
    };

    const renderForm = () => {
      personal.innerHTML = `
        <p class="td-personal-lab">Want your own day inside it?</p>
        <form class="td-form" id="td-form">
          <div class="td-inputs">
            <select id="td-month" aria-label="Birth month">
              ${MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('')}
            </select>
            <input id="td-day" type="number" min="1" max="31" placeholder="Day" aria-label="Birth day" />
            <input id="td-year" type="number" min="1000" max="9999" placeholder="Year" aria-label="Birth year" />
            <button type="submit" class="td-go">Show my day</button>
          </div>
          <p class="td-form-note">Entered once, and the site will carry it for you. Your browser only.</p>
        </form>
        <div class="td-result" id="td-result" hidden></div>`;

      const form = personal.querySelector('#td-form') as HTMLFormElement;
      const result = personal.querySelector('#td-result') as HTMLElement;

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const month = parseInt((personal.querySelector('#td-month') as HTMLSelectElement).value, 10);
        const day = parseInt((personal.querySelector('#td-day') as HTMLInputElement).value, 10);
        const year = parseInt((personal.querySelector('#td-year') as HTMLInputElement).value, 10);
        if (!day || day < 1 || day > 31 || !year || year < 1000 || year > 9999) {
          result.hidden = false;
          result.innerHTML = `<p class="td-error">Enter a valid birth day and four-digit year.</p>`;
          return;
        }
        // Remember it, then re-render as the known state, the form becomes the
        // answer, and the presence marker in the header lights up too.
        setStoredDate(month, day, year);
        renderPersonal();
      });
    };

    renderPersonal();
    // If the date changes elsewhere (the marker's "forget me", another tool),
    // keep this page in sync.
    window.addEventListener('nw-presence-change', renderPersonal);
  }
}

customElements.define('today-tool', TodayTool);
