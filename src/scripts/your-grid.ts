/**
 * your-grid.ts (island) : the completable birth-chart grid.
 *
 * Reads a birth date, builds the 3x3 grid, flags isolated corners, and lets the
 * visitor fill empty cells to see a corner reconnect. Filling is explicitly a
 * hypothetical ("what a name or developed quality would supply"), not a change
 * to the real chart, which is stated in the UI. All isolation logic comes from
 * the engine (findIsolated, CORNER_LINKS); nothing is recomputed here.
 */

import { parse } from '../lib/numerology/structural-parser';
import { findIsolated, CORNER_LINKS } from '../lib/numerology/isolation';
import { PLANE_OF, PLANE_NAME, type Plane } from '../lib/numerology/planes';

type Counts = Record<number, number>;
const LAYOUT = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

class YourGrid extends HTMLElement {
  private birth: Counts = {};
  private added: Counts = {};
  private hasChart = false;

  connectedCallback() {
    this.innerHTML = `
      <form class="yg-form" novalidate>
        <div class="yg-fields">
          <label class="yg-field"><span>Month</span>
            <select name="m" aria-label="Birth month">${MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('')}</select>
          </label>
          <label class="yg-field"><span>Day</span><input name="d" inputmode="numeric" placeholder="7" aria-label="Birth day" /></label>
          <label class="yg-field"><span>Year</span><input name="y" inputmode="numeric" placeholder="1968" aria-label="Birth year" /></label>
          <button type="submit" class="yg-go">Build my grid</button>
        </div>
      </form>
      <div class="yg-result" hidden></div>`;

    const form = this.querySelector('.yg-form') as HTMLFormElement;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const m = Number(data.get('m')), d = Number(data.get('d')), y = Number(data.get('y'));
      if (!d || !y || d < 1 || d > 31 || y < 1000) return;
      this.birth = parse(m, d, y).counts;
      this.added = {};
      this.hasChart = true;
      this.render();
    });
  }

  private has(n: number): boolean {
    return (this.birth[n] || 0) > 0 || (this.added[n] || 0) > 0;
  }

  private render() {
    if (!this.hasChart) return;
    const result = this.querySelector('.yg-result') as HTMLElement;
    result.hidden = false;

    const counts: Counts = {};
    for (let n = 1; n <= 9; n++) counts[n] = (this.birth[n] || 0) + (this.added[n] || 0);
    const isolated = findIsolated(counts);

    result.innerHTML = `
      <div class="yg-cols">
        <div class="yg-grid" role="img" aria-label="Your birth chart grid">
          ${LAYOUT.map((row) => `<div class="yg-row">${row.map((n) => this.cell(n)).join('')}</div>`).join('')}
        </div>
        <div class="yg-panel">${this.panel(isolated, counts)}</div>
      </div>
      ${Object.keys(this.added).length ? `<button class="yg-reset">Reset to my real chart</button>` : ''}
      <p class="yg-honest">The solid cells are your actual birth chart. Any cells you fill are hypothetical, showing what a balancing name or a developed quality would supply. Your birth date does not change.</p>`;

    result.querySelectorAll('.yg-cell').forEach((el) => {
      const cell = el as HTMLElement;
      const n = Number(cell.dataset.n);
      if (cell.dataset.state === 'empty') cell.addEventListener('click', () => { this.added[n] = 1; this.render(); });
      else if (cell.dataset.state === 'added') cell.addEventListener('click', () => { delete this.added[n]; this.render(); });
    });
    const reset = result.querySelector('.yg-reset');
    if (reset) reset.addEventListener('click', () => { this.added = {}; this.render(); });
  }

  private cell(n: number): string {
    const birthCount = this.birth[n] || 0;
    const isAdded = (this.added[n] || 0) > 0;
    const present = birthCount > 0 || isAdded;
    const counts: Counts = {};
    for (let k = 1; k <= 9; k++) counts[k] = (this.birth[k] || 0) + (this.added[k] || 0);
    const isIso = findIsolated(counts).some((i) => i.digit === n);
    const plane = PLANE_OF[n];
    let state = 'empty';
    if (isIso) state = 'iso';
    else if (isAdded) state = 'added';
    else if (present) state = 'on';
    const label = present && birthCount > 1 ? String(n).repeat(Math.min(birthCount, 3)) : String(n);
    return `<span class="yg-cell yg-${state} yg-p-${plane}" data-n="${n}" data-state="${isIso ? 'on' : isAdded ? 'added' : present ? 'on' : 'empty'}" title="${PLANE_NAME[plane]} plane">${label}</span>`;
  }

  private panel(isolated: ReturnType<typeof findIsolated>, counts: Counts): string {
    if (isolated.length) {
      const iso = isolated[0];
      const links = CORNER_LINKS[iso.digit].filter((l) => !this.has(l));
      return `
        <div class="yg-note yg-note-iso">
          <span class="yg-note-lab">Isolated: the ${iso.digit}</span>
          <p>${iso.reading}</p>
          <p class="yg-hint">Fill ${links.join(', ')} to reconnect it. The 5 alone would do it.</p>
        </div>`;
    }
    if (Object.keys(this.added).length) {
      return `
        <div class="yg-note yg-note-ok">
          <span class="yg-note-lab">Reconnected</span>
          <p>Nothing is isolated now. The filled cells are what a balancing name could supply, which is exactly the technique Phillips describes for developing an empty chart.</p>
        </div>`;
    }
    const empties: number[] = [];
    for (let n = 1; n <= 9; n++) if (!this.has(n)) empties.push(n);
    return `
      <div class="yg-note">
        <span class="yg-note-lab">No isolated corners</span>
        <p>${empties.length ? `Your chart has ${empties.length} empty ${empties.length === 1 ? 'cell' : 'cells'} (${empties.join(', ')}). Tap one to see what filling it would do.` : 'Your chart is unusually full. Every cell is present.'}</p>
      </div>`;
  }
}

customElements.define('your-grid', YourGrid);
