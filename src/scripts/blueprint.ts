/**
 * blueprint.ts: the "where you are now" tool, as a framework-free island.
 *
 * The person enters a birth date. We compute their Life Path (fixed nature) and
 * their Personal Year (current season), then render the plane-chemistry reading
 * that connects the two: reinforcement when both sit on the same plane, stretch
 * when they cross. The reading is the point; the numbers are the setup.
 *
 * All copy is descriptive, mirror-not-oracle. Shows the math.
 */

import { masterReveal } from '../lib/numerology/master-reveal';
import { personalYear, universalYear, personalYearCusp } from '../lib/numerology/cycles';
import { YEAR_SHORT } from '../data/headline-clauses';
import { planeChemistry } from '../data/plane-chemistry';
import { PLANE_NAME, PLANE_VERB } from '../lib/numerology/planes';
import { meaningFor } from '../data/meanings';
import { setStoredDate } from './presence-store';
import { buildRecognitionChip, getStoredDate, onPresenceChange } from './presence-prefill';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

class BlueprintTool extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="bp">
        <div class="bp-chip-slot"></div>
        <form class="bp-form" id="bp-form">
          <label class="bp-label">Your birth date</label>
          <div class="bp-inputs">
            <select id="bp-month" aria-label="Month">
              ${MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('')}
            </select>
            <input id="bp-day" type="number" min="1" max="31" placeholder="Day" aria-label="Day" />
            <input id="bp-year" type="number" min="1900" max="${new Date().getFullYear()}" placeholder="Year" aria-label="Year" />
            <button type="submit" class="bp-go">Read the year</button>
          </div>
        </form>
        <div class="bp-result" id="bp-result" hidden></div>
      </div>`;

    const form = this.querySelector('#bp-form') as HTMLFormElement;
    const result = this.querySelector('#bp-result') as HTMLElement;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const month = parseInt((this.querySelector('#bp-month') as HTMLSelectElement).value, 10);
      const day = parseInt((this.querySelector('#bp-day') as HTMLInputElement).value, 10);
      const year = parseInt((this.querySelector('#bp-year') as HTMLInputElement).value, 10);

      if (!day || !year || day < 1 || day > 31 || year < 1900 || year > new Date().getFullYear()) {
        result.hidden = false;
        result.innerHTML = `<p class="bp-error">Please enter a full, valid birth date.</p>`;
        return;
      }

      // Persist so the whole site carries it (marker + every other tool).
      setStoredDate(month, day, year);
      this.render(result, month, day, year);
      this.refreshChip();
    });

    // If the site already knows the visitor, fill the fields, show the reading,
    // and drop the recognition chip. No form in the face.
    this.prefillFromStore();
    onPresenceChange(() => this.prefillFromStore());
  }

  private prefillFromStore() {
    const stored = getStoredDate();
    const result = this.querySelector('#bp-result') as HTMLElement;
    if (!stored) {
      this.refreshChip();
      return;
    }
    (this.querySelector('#bp-month') as HTMLSelectElement).value = String(stored.month);
    (this.querySelector('#bp-day') as HTMLInputElement).value = String(stored.day);
    (this.querySelector('#bp-year') as HTMLInputElement).value = String(stored.year);
    this.render(result, stored.month, stored.day, stored.year);
    this.refreshChip();
  }

  private refreshChip() {
    const slot = this.querySelector('.bp-chip-slot') as HTMLElement;
    if (!slot) return;
    slot.innerHTML = '';
    const chip = buildRecognitionChip({
      onChange: () => {
        // Inline swap back to a blank form, no route jump.
        (this.querySelector('#bp-day') as HTMLInputElement).value = '';
        (this.querySelector('#bp-year') as HTMLInputElement).value = '';
        (this.querySelector('#bp-month') as HTMLSelectElement).selectedIndex = 0;
        const result = this.querySelector('#bp-result') as HTMLElement;
        result.hidden = true;
        result.innerHTML = '';
        slot.innerHTML = '';
        (this.querySelector('#bp-day') as HTMLInputElement).focus();
      },
    });
    if (chip) slot.appendChild(chip);
  }

  render(el: HTMLElement, month: number, day: number, year: number) {
    const mr = masterReveal(month, day, year);
    const lp = mr.lifePath; // Life Path, master-preserving
    const lpForChem = lp === 11 ? 11 : lp === 22 ? 22 : lp === 33 ? 33 : lp;
    const thisYear = new Date().getFullYear();
    const py = personalYear(month, day, thisYear);
    const uy = universalYear(thisYear);

    const chem = planeChemistry(lpForChem, py);
    const cusp = personalYearCusp(month, day);
    const nextMeaning = cusp ? meaningFor(cusp.nextPy) : null;
    const lpMeaning = meaningFor(lp);
    const pyMeaning = meaningFor(py);

    if (!chem) {
      el.hidden = false;
      el.innerHTML = `<p class="bp-error">Could not compute the reading for this combination.</p>`;
      return;
    }

    const relLabel = chem.relationship === 'reinforcement' ? 'Reinforcement' : 'Stretch';
    const relClass = chem.relationship === 'reinforcement' ? 'bp-reinforce' : 'bp-stretch';

    el.hidden = false;
    el.innerHTML = `
      <div class="bp-numbers">
        <div class="bp-num-card">
          <span class="bp-num-lab">Your Life Path</span>
          <span class="bp-num num-hero" data-plane="${chem.lifePathPlane}">${lp}</span>
          <span class="bp-num-name">${lpMeaning.title}</span>
          <span class="bp-num-plane">${PLANE_NAME[chem.lifePathPlane]} plane · ${PLANE_VERB[chem.lifePathPlane]}</span>
        </div>
        <div class="bp-num-join">
          <span class="bp-join-rel ${relClass}">${relLabel}</span>
        </div>
        <div class="bp-num-card">
          <span class="bp-num-lab">${thisYear} Personal Year</span>
          <span class="bp-num num-hero" data-plane="${chem.yearPlane}">${py}</span>
          <span class="bp-num-name">${pyMeaning.title}</span>
          <span class="bp-num-plane">${PLANE_NAME[chem.yearPlane]} plane · ${PLANE_VERB[chem.yearPlane]}</span>
        </div>
      </div>

      <div class="bp-reading ${relClass}">
        <p>${chem.reading}</p>
      </div>
${cusp && nextMeaning ? `
      <p class="bp-cusp"><span class="bp-cusp-lab">The changeover</span>Since ${MONTHS[cusp.startMonth - 1]} 1, the ${thisYear + 1} number, ${cusp.nextPy === 8 ? 'an' : 'a'} ${cusp.nextPy} (${nextMeaning.title}), has been rising while the ${py} fades. Phillips calls this stretch the cusp, and reads the two years as overlapping until January.</p>` : ''}

      <div class="bp-cycle">
        <p class="bp-cycle-h">Your nine-year cycle</p>
        <p class="bp-cycle-sub">The numbers repeat every nine years. This list shows what each year is for, not how good it will be.</p>
        <ol class="bp-cycle-list">${Array.from({ length: 9 }, (_, i) => thisYear - (py - 1) + i)
          .map((Y) => {
            const n = personalYear(month, day, Y);
            return `<li class="${Y === thisYear ? 'now' : Y < thisYear ? 'past' : ''}"><span class="bp-cy-y">${Y}</span><span class="bp-cy-n">${n}</span><span>${YEAR_SHORT[n]}${Y === thisYear ? ' · <b>you are here</b>' : ''}</span></li>`;
          })
          .join('')}</ol>
      </div>

      <details class="bp-math">
        <summary>See the math</summary>
        <div class="bp-math-body">
          <p><strong>Life Path ${lp}</strong> comes from your full birth date reduced to a single number${lp === 11 || lp === 22 || lp === 33 ? ', held as a master number rather than reduced further' : ''}.</p>
          <p><strong>Personal Year ${py}</strong> comes from your month and day of birth (${MONTHS[month - 1]} ${day}) added to the current year (${thisYear}), then reduced. It shifts each January.</p>
          <p>The ${thisYear} <strong>Universal Year is ${uy}</strong>, the background tone everyone shares. Your Personal Year is your own current thread inside it.</p>
          <p class="bp-math-note">Phillips ties the Personal Year to the calendar year, January 1 to December 31, whatever day you were born. Some later writers turn it on the birthday instead. This site follows Phillips.</p>
        </div>
      </details>

      <div class="bp-doors">
        <a href="/life-path/${lp}/" class="bp-door">Read your Life Path ${lp} in full &rarr;</a>
        <a href="/methodology/" class="bp-door bp-door-quiet">How we read this &rarr;</a>
      </div>`;

    // Recolor the two numerals to their planes.
    el.querySelectorAll('[data-plane]').forEach((n) => {
      const plane = (n as HTMLElement).dataset.plane;
      (n as HTMLElement).style.color = `var(--plane-${plane === 'phys' ? 'physical' : plane})`;
    });

    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

customElements.define('blueprint-tool', BlueprintTool);
