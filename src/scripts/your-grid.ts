/**
 * your-grid.ts (island) : the living matrix.
 *
 * One shared 3x3 grid with three modes and a cell inspector:
 *  - solo  : your birth chart, isolation, tap-to-fill (Phase 1)
 *  - name  : a name overlays the grid, relationship read (Phase 2)
 *  - pair  : a second birth date, both-direction filling read (Phase 3)
 * Tap any cell to inspect its plane, the arrows through it, and its state
 * (Phase 4). All logic comes from the engine (parse, findIsolated, CORNER_LINKS,
 * letterBreakdown, classifyNameGrid, arrowsThrough); readings come from data
 * files. The birth chart never changes; name and partner are separate layers.
 */

import { parse } from '../lib/numerology/structural-parser';
import { findIsolated, CORNER_LINKS } from '../lib/numerology/isolation';
import { PLANE_OF, PLANE_NAME, arrowsThrough, type Plane } from '../lib/numerology/planes';
import { letterBreakdown } from '../lib/numerology/name';
import { classifyNameGrid } from '../lib/numerology/name-grid-classify';
import { nameGrid } from '../data/name-grid';
import { mutualFilling } from '../data/mutual-filling';
import { setStoredDate } from './presence-store';
import { buildRecognitionChip, getStoredDate, onPresenceChange } from './presence-prefill';

type Counts = Record<number, number>;
type Mode = 'solo' | 'name' | 'pair';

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

function monthOptions(): string {
  return MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('');
}

class YourGrid extends HTMLElement {
  private birth: Counts = {};
  private birthDate: { m: number; d: number; y: number } | null = null;
  private added: Counts = {};
  private name: Counts = {};
  private nameText = '';
  private partner: Counts = {};
  private partnerSet = false;
  private mode: Mode = 'solo';
  private selected: number | null = null;
  private hasChart = false;

  connectedCallback() {
    this.innerHTML = `
      <div class="yg-chip-slot"></div>
      <form class="yg-form" novalidate>
        <div class="yg-fields">
          <label class="yg-field"><span>Month</span><select name="m" aria-label="Birth month">${monthOptions()}</select></label>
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
      setStoredDate(m, d, y);
      this.build(m, d, y);
      this.refreshChip();
    });

    // Prefill from the site's shared date if we have one.
    this.prefillFromStore();
    onPresenceChange(() => this.prefillFromStore());
  }

  private build(m: number, d: number, y: number) {
    this.birth = parse(m, d, y).counts;
    this.birthDate = { m, d, y };
    this.added = {}; this.name = {}; this.nameText = '';
    this.partner = {}; this.partnerSet = false;
    this.mode = 'solo'; this.selected = null;
    this.hasChart = true;
    this.render();
  }

  private prefillFromStore() {
    const stored = getStoredDate();
    if (!stored) { this.refreshChip(); return; }
    const mSel = this.querySelector('select[name="m"]') as HTMLSelectElement;
    const dInp = this.querySelector('input[name="d"]') as HTMLInputElement;
    const yInp = this.querySelector('input[name="y"]') as HTMLInputElement;
    if (mSel) mSel.value = String(stored.month);
    if (dInp) dInp.value = String(stored.day);
    if (yInp) yInp.value = String(stored.year);
    this.build(stored.month, stored.day, stored.year);
    this.refreshChip();
  }

  private refreshChip() {
    const slot = this.querySelector('.yg-chip-slot') as HTMLElement;
    if (!slot) return;
    slot.innerHTML = '';
    const chip = buildRecognitionChip({
      onChange: () => {
        const dInp = this.querySelector('input[name="d"]') as HTMLInputElement;
        const yInp = this.querySelector('input[name="y"]') as HTMLInputElement;
        const mSel = this.querySelector('select[name="m"]') as HTMLSelectElement;
        if (dInp) dInp.value = '';
        if (yInp) yInp.value = '';
        if (mSel) mSel.selectedIndex = 0;
        const result = this.querySelector('.yg-result') as HTMLElement;
        this.hasChart = false;
        if (result) { result.hidden = true; result.innerHTML = ''; }
        slot.innerHTML = '';
        if (dInp) dInp.focus();
      },
    });
    if (chip) slot.appendChild(chip);
  }

  private has(n: number): boolean {
    return (this.birth[n] || 0) > 0 || (this.added[n] || 0) > 0;
  }

  private render() {
    if (!this.hasChart) return;
    const result = this.querySelector('.yg-result') as HTMLElement;
    result.hidden = false;

    result.innerHTML = `
      <div class="yg-modes" role="tablist">
        ${(['solo', 'name', 'pair'] as Mode[]).map((mo) =>
          `<button class="yg-mode ${this.mode === mo ? 'is-on' : ''}" data-mode="${mo}" role="tab" aria-selected="${this.mode === mo}">${mo === 'solo' ? 'Your grid' : mo === 'name' ? 'Add a name' : 'Add a person'}</button>`
        ).join('')}
      </div>
      <div class="yg-cols">
        <div class="yg-grid" role="grid" aria-label="Your birth chart grid">
          ${LAYOUT.map((row) => `<div class="yg-row" role="row">${row.map((n) => this.cell(n)).join('')}</div>`).join('')}
        </div>
        <div class="yg-panel">${this.panel()}</div>
      </div>
      ${this.modePanel()}
      <p class="yg-honest">The solid cells are your actual birth chart. Overlays and filled cells are hypothetical, showing what a name, a developed quality, or another person would supply. Your birth date does not change.</p>`;

    this.bind(result);
  }

  private cell(n: number): string {
    const birthCount = this.birth[n] || 0;
    const isAdded = (this.added[n] || 0) > 0;
    const nameCount = this.mode === 'name' ? (this.name[n] || 0) : 0;
    const partnerCount = this.mode === 'pair' ? (this.partner[n] || 0) : 0;
    const present = birthCount > 0 || isAdded;
    const counts: Counts = {};
    for (let k = 1; k <= 9; k++) counts[k] = (this.birth[k] || 0) + (this.added[k] || 0);
    const isIso = findIsolated(counts).some((i) => i.digit === n);
    const plane = PLANE_OF[n];

    const overlayCount = nameCount || partnerCount;
    const overlayFillsEmpty = overlayCount > 0 && !present;

    let cls = 'yg-empty';
    if (isIso) cls = 'yg-iso';
    else if (isAdded) cls = 'yg-added';
    else if (present) cls = 'yg-on';
    else if (overlayFillsEmpty) cls = this.mode === 'name' ? 'yg-name-fill' : 'yg-pair-fill';
    if (this.selected === n) cls += ' yg-sel';

    const total = birthCount + (isAdded ? 1 : 0);
    const badge = total > 1 ? `<sub class="yg-count">${total}</sub>` : '';
    const overlayBadge = overlayCount > 0 ? `<sup class="yg-ov-badge yg-ov-${this.mode}">+${overlayCount}</sup>` : '';

    return `<span class="yg-cell ${cls} yg-p-${plane}" data-n="${n}" role="gridcell" tabindex="0" title="${PLANE_NAME[plane]} plane">${n}${badge}${overlayBadge}</span>`;
  }

  private panel(): string {
    if (this.selected !== null) return this.inspector(this.selected);
    const counts: Counts = {};
    for (let n = 1; n <= 9; n++) counts[n] = (this.birth[n] || 0) + (this.added[n] || 0);
    const isolated = findIsolated(counts);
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
      return `<div class="yg-note yg-note-ok"><span class="yg-note-lab">Reconnected</span><p>Nothing is isolated now. The filled cells are what a balancing name could supply, the technique Phillips describes for developing an empty chart.</p></div>`;
    }
    const empties: number[] = [];
    for (let n = 1; n <= 9; n++) if (!this.has(n)) empties.push(n);
    return `<div class="yg-note"><span class="yg-note-lab">No isolated corners</span><p>${empties.length ? `Your chart has ${empties.length} empty ${empties.length === 1 ? 'cell' : 'cells'} (${empties.join(', ')}). Tap a cell to inspect it, or use a mode above.` : 'Your chart is unusually full. Tap any cell to inspect it.'}</p></div>`;
  }

  private inspector(n: number): string {
    const counts: Counts = {};
    for (let k = 1; k <= 9; k++) counts[k] = (this.birth[k] || 0) + (this.added[k] || 0);
    const plane = PLANE_OF[n];
    const birthCount = this.birth[n] || 0;
    const isAdded = (this.added[n] || 0) > 0;
    const present = birthCount > 0 || isAdded;
    const isIso = findIsolated(counts).some((i) => i.digit === n);
    const through = arrowsThrough(n, counts);

    let state = 'empty in your chart';
    if (isIso) state = 'isolated';
    else if (isAdded) state = 'filled hypothetically';
    else if (birthCount > 1) state = `present ${birthCount} times`;
    else if (present) state = 'present';

    const arrowList = through.length
      ? through.map((a) => `<li class="yg-arr yg-arr-${a.kind}">${a.label}<span class="yg-arr-k">${a.kind}</span></li>`).join('')
      : '<li class="yg-arr">On no arrow lines.</li>';

    return `
      <div class="yg-note yg-note-inspect">
        <span class="yg-note-lab">The ${n} <button class="yg-close" aria-label="Close inspector">clear</button></span>
        <p class="yg-insp-plane">${PLANE_NAME[plane]} plane. This cell is ${state}.</p>
        <span class="yg-insp-sub">Arrows through this cell</span>
        <ul class="yg-arrows">${arrowList}</ul>
      </div>`;
  }

  private modePanel(): string {
    if (this.selected !== null) return '';
    if (this.mode === 'name') {
      return `
        <div class="yg-layer">
          <label class="yg-name-field"><span>A name on the grid</span>
            <input class="yg-name-input" type="text" value="${this.escape(this.nameText)}" placeholder="The name you go by" aria-label="Name to overlay" /></label>
          <p class="yg-name-help">${nameGrid.whichName}</p>
          ${Object.keys(this.name).length ? this.nameReading() : ''}
        </div>`;
    }
    if (this.mode === 'pair') {
      return `
        <div class="yg-layer">
          <span class="yg-name-field"><span>Another person's birth date</span></span>
          <div class="yg-fields yg-partner">
            <label class="yg-field"><span>Month</span><select class="yg-p-m" aria-label="Partner month">${monthOptions()}</select></label>
            <label class="yg-field"><span>Day</span><input class="yg-p-d" inputmode="numeric" placeholder="5" aria-label="Partner day" /></label>
            <label class="yg-field"><span>Year</span><input class="yg-p-y" inputmode="numeric" placeholder="1985" aria-label="Partner year" /></label>
            <button class="yg-p-go">Read the pair</button>
          </div>
          ${this.partnerSet ? this.pairReading() : ''}
        </div>`;
    }
    return '';
  }

  private nameReading(): string {
    const res = classifyNameGrid(this.birth, this.name);
    const labels: Record<string, string> = { reconnects: 'The name reconnects a corner', balance: 'The name balances', intensify: 'The name intensifies', nothing: 'The name does little' };
    const body: Record<string, string> = { reconnects: nameGrid.reconnects, balance: nameGrid.relationships.balance, intensify: nameGrid.relationships.intensify, nothing: nameGrid.relationships.nothing };
    let detail = '';
    if (res.relation === 'reconnects' && res.reconnected.length) detail = `In this chart, the name reaches the ${res.reconnected.join(', ')}.${res.fills.length ? ` It also fills ${res.fills.join(', ')}.` : ''}`;
    else if (res.relation === 'balance' && res.fills.length) detail = `In this chart, the name fills ${res.fills.join(', ')}, which your birth date left empty.`;
    else if (res.relation === 'intensify' && res.intensifies.length) detail = `In this chart, the name adds weight to ${res.intensifies.map((p) => PLANE_NAME[p]).join(', ')}, a plane already leaned on.`;
    return `<div class="yg-name-read yg-nr-${res.relation}"><span class="yg-note-lab">${labels[res.relation]}</span><p>${body[res.relation]}</p>${detail ? `<p class="yg-hint">${detail}</p>` : ''}<p class="yg-name-mirror">${nameGrid.mirror}</p></div>`;
  }

  private pairReading(): string {
    const theyGiveYou = classifyNameGrid(this.birth, this.partner);
    const youGiveThem = classifyNameGrid(this.partner, this.birth);
    const card = (title: string, res: ReturnType<typeof classifyNameGrid>) => {
      const labels: Record<string, string> = { reconnects: 'reconnects a corner', balance: 'balances', intensify: 'intensifies', nothing: 'does little' };
      const body: Record<string, string> = { reconnects: mutualFilling.relationships.reconnects, balance: mutualFilling.relationships.balance, intensify: mutualFilling.relationships.intensify, nothing: mutualFilling.relationships.nothing };
      let detail = '';
      if (res.relation === 'reconnects' && res.reconnected.length) detail = `Reaches the ${res.reconnected.join(', ')}.`;
      else if (res.relation === 'balance' && res.fills.length) detail = `Fills ${res.fills.join(', ')}.`;
      else if (res.relation === 'intensify' && res.intensifies.length) detail = `Adds to ${res.intensifies.map((p) => PLANE_NAME[p]).join(', ')}.`;
      return `<div class="yg-pair-card yg-nr-${res.relation}"><span class="yg-note-lab">${title}: ${labels[res.relation]} <span class="yg-flag">our extension, not Phillips</span></span><p>${body[res.relation]}</p>${detail ? `<p class="yg-hint">${detail}</p>` : ''}</div>`;
    };
    return `
      <div class="yg-pair-read">
        <p class="yg-pair-intro">${mutualFilling.intro}</p>
        <div class="yg-pair-cards">
          ${card('They give you', theyGiveYou)}
          ${card('You give them', youGiveThem)}
        </div>
        <p class="yg-pair-dir">${mutualFilling.directionality}</p>
        <p class="yg-name-mirror">${mutualFilling.mirror}</p>
      </div>`;
  }

  private bind(result: HTMLElement) {
    result.querySelectorAll('.yg-mode').forEach((el) => {
      el.addEventListener('click', () => { this.mode = (el as HTMLElement).dataset.mode as Mode; this.selected = null; this.render(); });
    });
    result.querySelectorAll('.yg-cell').forEach((el) => {
      const n = Number((el as HTMLElement).dataset.n);
      const activate = () => {
        // In solo mode an empty cell fills; otherwise a tap inspects. A filled
        // hypothetical cell always clears on tap. Inspector toggles off on re-tap.
        const present = this.has(n);
        if (this.mode === 'solo' && !present && this.selected === null) { this.added[n] = 1; this.render(); return; }
        if ((this.added[n] || 0) > 0 && this.selected === null) { delete this.added[n]; this.render(); return; }
        this.selected = this.selected === n ? null : n;
        this.render();
      };
      el.addEventListener('click', activate);
      el.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter' || (e as KeyboardEvent).key === ' ') { e.preventDefault(); activate(); } });
    });
    const close = result.querySelector('.yg-close');
    if (close) close.addEventListener('click', () => { this.selected = null; this.render(); });

    const nameInput = result.querySelector('.yg-name-input') as HTMLInputElement;
    if (nameInput) nameInput.addEventListener('input', () => {
      this.nameText = nameInput.value; this.name = nameCounts(nameInput.value); this.render();
      const again = this.querySelector('.yg-name-input') as HTMLInputElement;
      if (again) { again.focus(); const v = again.value.length; again.setSelectionRange(v, v); }
    });

    const pGo = result.querySelector('.yg-p-go');
    if (pGo) pGo.addEventListener('click', () => {
      const m = Number((result.querySelector('.yg-p-m') as HTMLSelectElement).value);
      const d = Number((result.querySelector('.yg-p-d') as HTMLInputElement).value);
      const y = Number((result.querySelector('.yg-p-y') as HTMLInputElement).value);
      if (!d || !y || d < 1 || d > 31 || y < 1000) return;
      this.partner = parse(m, d, y).counts; this.partnerSet = true; this.render();
    });
  }

  private escape(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
  }
}

customElements.define('your-grid', YourGrid);
