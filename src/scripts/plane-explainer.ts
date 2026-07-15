/**
 * plane-explainer.ts (island) — the calm, static explainer on the /planes hub.
 *
 * One 3x3 grid, centred, with three tab buttons above it (planes, pivot,
 * arrows) and a caption below. No scroll driving, no sticky positioning: the
 * reader taps a tab, the grid re-annotates, the caption changes. The pivot tab
 * carries a live toggle so the one genuinely interactive beat (breaking the
 * pivot) stays a real button the reader controls.
 *
 * Replaces the earlier scroll-narrated <plane-stage>, which introduced a
 * different design genre mid-page and depended on fragile sticky-height
 * relationships. All values are fixed engine constants (planes.ts); nothing is
 * computed here.
 */

import { PLANE_OF, type Plane } from '../lib/numerology/planes';

const LAYOUT = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
const CORNERS = [1, 3, 7, 9];
const ARROW_LINE = [3, 5, 7];

const PLANE_COL: Record<Plane, string> = {
  phys: 'var(--plane-physical)',
  soul: 'var(--plane-soul)',
  mind: 'var(--plane-mind)',
};
const PLANE_TX: Record<Plane, string> = {
  phys: 'var(--phys-tx)',
  soul: 'var(--soul-tx)',
  mind: 'var(--mind-tx)',
};

const TABS = [
  { key: 'planes', label: 'The planes' },
  { key: 'pivot', label: 'The pivot 5' },
  { key: 'arrows', label: 'The arrows' },
];

const CAPTIONS: Record<string, string> = {
  planes:
    'The rows are registers of being: the Physical at the base (doing), the Soul in the middle (feeling), the Mind on top (thinking). Every number belongs to exactly one.',
  pivot:
    'The 5 is the only cell in contact with every other. When it is present, the four corners stay connected to the chart; when it is absent, a corner can cut off on its own.',
  arrows:
    'When a full row, column, or diagonal fills, the tradition reads it as an arrow of strength. The 3 to 5 to 7 line shown here is the one Phillips labels Spirituality. This is the most speculative part of the system, and we hedge it plainly.',
};

class PlaneExplainer extends HTMLElement {
  private active = 'planes';
  private pivotOn = true;
  private cellEls: HTMLElement[] = [];

  connectedCallback() {
    this.innerHTML = `
      <div class="pe-tabs" role="tablist" aria-label="How the grid works">
        ${TABS.map(
          (t) =>
            `<button class="pe-tab" data-key="${t.key}" role="tab" aria-selected="${t.key === this.active}">${t.label}</button>`,
        ).join('')}
      </div>
      <div class="pe-grid" role="img" aria-label="A three by three numerology grid.">
        ${LAYOUT.map(
          (row) =>
            `<div class="pe-row">${row.map((n) => `<div class="pe-cell" data-n="${n}">${n}</div>`).join('')}</div>`,
        ).join('')}
      </div>
      <div class="pe-caption">
        <p class="pe-cap-text"></p>
        <div class="pe-toggle-wrap" hidden>
          <button class="pe-toggle" type="button" aria-pressed="true">
            <span class="pe-toggle-track"><span class="pe-toggle-knob"></span></span>
            <span class="pe-toggle-lab">Remove the 5</span>
          </button>
        </div>
      </div>`;

    this.cellEls = Array.from(this.querySelectorAll('.pe-cell'));

    this.querySelectorAll('.pe-tab').forEach((el) => {
      el.addEventListener('click', () => {
        this.active = (el as HTMLElement).dataset.key as string;
        if (this.active === 'pivot') this.pivotOn = true;
        this.paint();
      });
    });

    const toggle = this.querySelector('.pe-toggle') as HTMLButtonElement;
    toggle.addEventListener('click', () => {
      this.pivotOn = !this.pivotOn;
      toggle.setAttribute('aria-pressed', String(this.pivotOn));
      (this.querySelector('.pe-toggle-lab') as HTMLElement).textContent = this.pivotOn
        ? 'Remove the 5'
        : 'Place the 5';
      this.paint();
    });

    this.paint();
  }

  private paint() {
    this.querySelectorAll('.pe-tab').forEach((el) => {
      const on = (el as HTMLElement).dataset.key === this.active;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-selected', String(on));
    });

    for (const c of this.cellEls) {
      const n = Number(c.dataset.n);
      const plane = PLANE_OF[n];
      c.classList.remove('pe-plane', 'pe-pivot', 'pe-off', 'pe-arrow', 'pe-dim');
      c.style.removeProperty('--pc');
      c.style.removeProperty('--pt');

      if (this.active === 'planes') {
        c.classList.add('pe-plane');
        c.style.setProperty('--pc', PLANE_COL[plane]);
        c.style.setProperty('--pt', PLANE_TX[plane]);
      } else if (this.active === 'pivot') {
        if (n === 5) c.classList.toggle('pe-pivot', this.pivotOn);
        else if (CORNERS.includes(n)) c.classList.toggle('pe-off', !this.pivotOn);
      } else if (this.active === 'arrows') {
        if (ARROW_LINE.includes(n)) c.classList.add('pe-arrow');
        else c.classList.add('pe-dim');
      }
    }

    (this.querySelector('.pe-cap-text') as HTMLElement).textContent = CAPTIONS[this.active];
    (this.querySelector('.pe-toggle-wrap') as HTMLElement).hidden = this.active !== 'pivot';
  }
}

customElements.define('plane-explainer', PlaneExplainer);
