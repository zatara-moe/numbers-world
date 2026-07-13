/**
 * your-grid.ts (island) : the completable birth-chart grid, with the name layer.
 *
 * Reads a birth date and builds the 3x3 grid. Flags isolated corners and lets
 * the visitor fill empty cells hypothetically. Phase 2 adds the Name Chart: type
 * a name, its letters land on the same grid as a distinct layer, and the engine
 * classifies the relationship (reconnects / balance / intensify / nothing) per
 * Phillips. All logic comes from the engine (findIsolated, CORNER_LINKS,
 * letterBreakdown, classifyNameGrid); nothing is recomputed here. Readings come
 * from name-grid.ts. The birth chart never changes; the name is a separate layer.
 */

import { parse } from '../lib/numerology/structural-parser';
import { findIsolated, CORNER_LINKS } from '../lib/numerology/isolation';
import { PLANE_OF, PLANE_NAME, type Plane } from '../lib/numerology/planes';
import { letterBreakdown } from '../lib/numerology/name';
import { classifyNameGrid } from '../lib/numerology/name-grid-classify';
import { nameGrid } from '../data/name-grid';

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

function nameCounts(name: string): Counts {
  const c: Counts = {};
  for (const l of letterBreakdown(name)) if (l.value >= 1 && l.value <= 9) c[l.value] = (c[l.value] || 0) + 1;
  return c;
}

class YourGrid extends HTMLElement {
  private birth: Counts = {};
  private added: Counts = {};
  private name: Counts = {};
  private nameText = '';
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
      this.name = {};
      this.nameText = '';
      this.hasChart = true;
      this.render();
    });
  }

  private has(n: number): boolean {
    return (this.birth[n] || 0) > 0 || (this.added[n] || 0) > 0;
  }

  private nameActive(): boolean {
    return Object.keys(this.name).length > 0;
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
        <div class="yg-panel">${this.panel(isolated)}</div>
      </div>
      ${Object.keys(this.added).length ? `<button class="yg-reset">Reset to my real chart</button>` : ''}
      <p class="yg-honest">The solid cells are your actual birth chart. Any cells you fill are hypothetical, showing what a balancing name or a developed quality would supply. Your birth date does not change.</p>

      <div class="yg-name">
        <label class="yg-name-field"><span>Add a name to the grid</span>
          <input class="yg-name-input" type="text" value="${this.escape(this.nameText)}" placeholder="The name you go by" aria-label="Name to overlay" />
        </label>
        <p class="yg-name-help">${nameGrid.whichName}</p>
        ${this.nameActive() ? this.nameReading() : ''}
      </div>`;

    result.querySelectorAll('.yg-cell').forEach((el) => {
      const cell = el as HTMLElement;
      const n = Number(cell.dataset.n);
      if (cell.dataset.click === 'empty') cell.addEventListener('click', () => { this.added[n] = 1; this.render(); });
      else if (cell.dataset.click === 'added') cell.addEventListener('click', () => { delete this.added[n]; this.render(); });
    });
    const reset = result.querySelector('.yg-reset');
    if (reset) reset.addEventListener('click', () => { this.added = {}; this.render(); });

    const nameInput = result.querySelector('.yg-name-input') as HTMLInputElement;
    if (nameInput) {
      nameInput.addEventListener('input', () => {
        this.nameText = nameInput.value;
        this.name = nameCounts(nameInput.value);
        this.render();
        const again = this.querySelector('.yg-name-input') as HTMLInputElement;
        if (again) { again.focus(); const v = again.value.length; again.setSelectionRange(v, v); }
      });
    }
  }

  private cell(n: number): string {
    const birthCount = this.birth[n] || 0;
    const isAdded = (this.added[n] || 0) > 0;
    const nameCount = this.name[n] || 0;
    const present = birthCount > 0 || isAdded;
    const counts: Counts = {};
    for (let k = 1; k <= 9; k++) counts[k] = (this.birth[k] || 0) + (this.added[k] || 0);
    const isIso = findIsolated(counts).some((i) => i.digit === n);
    const plane = PLANE_OF[n];

    // A name cell that lands on an EMPTY birth cell is the interesting overlay.
    const nameFillsEmpty = nameCount > 0 && !present;

    let cls = 'yg-empty';
    let click = 'empty';
    if (isIso) { cls = 'yg-iso'; click = 'on'; }
    else if (isAdded) { cls = 'yg-added'; click = 'added'; }
    else if (present) { cls = 'yg-on'; click = 'on'; }
    else if (nameFillsEmpty) { cls = 'yg-name-fill'; click = 'empty'; }

    const total = birthCount + (isAdded ? 1 : 0);
    const badge = total > 1 ? `<sub class="yg-count">${total}</sub>` : '';
    const nameBadge = nameCount > 0 ? `<sup class="yg-name-badge" title="${nameCount} from the name">+${nameCount}</sup>` : '';

    return `<span class="yg-cell ${cls} yg-p-${plane}" data-n="${n}" data-click="${click}" title="${PLANE_NAME[plane]} plane">${n}${badge}${nameBadge}</span>`;
  }

  private panel(isolated: ReturnType<typeof findIsolated>): string {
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
        <p>${empties.length ? `Your chart has ${empties.length} empty ${empties.length === 1 ? 'cell' : 'cells'} (${empties.join(', ')}). Tap one to see what filling it would do, or add a name below.` : 'Your chart is unusually full. Every cell is present.'}</p>
      </div>`;
  }

  private nameReading(): string {
    // Classify against the REAL birth chart (not hypothetical fills), per Phillips.
    const res = classifyNameGrid(this.birth, this.name);
    const labels: Record<string, string> = {
      reconnects: 'The name reconnects a corner',
      balance: 'The name balances',
      intensify: 'The name intensifies',
      nothing: 'The name does little',
    };
    const bodyMap: Record<string, string> = {
      reconnects: nameGrid.reconnects,
      balance: nameGrid.relationships.balance,
      intensify: nameGrid.relationships.intensify,
      nothing: nameGrid.relationships.nothing,
    };
    const detail = this.nameDetail(res);
    return `
      <div class="yg-name-read yg-nr-${res.relation}">
        <span class="yg-note-lab">${labels[res.relation]}</span>
        <p>${bodyMap[res.relation]}</p>
        ${detail ? `<p class="yg-hint">${detail}</p>` : ''}
        <p class="yg-name-mirror">${nameGrid.mirror}</p>
      </div>`;
  }

  private nameDetail(res: ReturnType<typeof classifyNameGrid>): string {
    if (res.relation === 'reconnects' && res.reconnected.length) {
      const more = res.fills.filter((f) => !CORNER_LINKS[res.reconnected[0]]?.includes(f));
      const fillNote = res.fills.length ? ` It also fills ${res.fills.join(', ')}.` : '';
      return `In this chart, the name reaches the ${res.reconnected.join(', ')}.${fillNote}`;
    }
    if (res.relation === 'balance' && res.fills.length) {
      return `In this chart, the name fills ${res.fills.join(', ')}, which your birth date left empty.`;
    }
    if (res.relation === 'intensify' && res.intensifies.length) {
      return `In this chart, the name adds more weight to ${res.intensifies.map((p) => PLANE_NAME[p]).join(', ')}, a plane already leaned on.`;
    }
    return '';
  }

  private escape(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
  }
}

customElements.define('your-grid', YourGrid);
