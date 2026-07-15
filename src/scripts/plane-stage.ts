/**
 * plane-stage.ts (island) — the scroll-narrated grid on the /planes hub.
 *
 * One 3x3 grid, pinned in a sticky column, that annotates itself as the reader
 * scrolls through four narrative panels:
 *   0 planes  — each row colours to its plane
 *   1 pivot   — the centre 5 lights; corners loosen when it is absent
 *   2 arrows  — one arrow line highlights, hedged in the copy (not here)
 *   3 handoff — grid returns to neutral, cueing the live <your-grid> below
 *
 * Desktop: an IntersectionObserver drives the active step from scroll position.
 * Mobile (no sticky support / narrow): the same panels stack and a prev/next
 * stepper drives the grid instead, so there is no scroll-jacking on small
 * screens.
 *
 * The pivot (step 1) auto-demonstrates the connected state on entry, then stays
 * a live toggle the reader can break themselves — motion for teaching, agency
 * kept. All values are fixed engine constants (planes.ts); nothing is computed.
 */

import { PLANE_OF, type Plane } from '../lib/numerology/planes';

const LAYOUT = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
const CORNERS = [1, 3, 7, 9];
// The arrow highlighted in step 2: the 3-5-7 diagonal (Spirituality), a full
// line through the centre, chosen because it visibly threads the pivot.
const ARROW_STEP = [3, 5, 7];

const PLANE_TX: Record<Plane, string> = {
  phys: 'var(--phys-tx)',
  soul: 'var(--soul-tx)',
  mind: 'var(--mind-tx)',
};
const PLANE_COL: Record<Plane, string> = {
  phys: 'var(--plane-physical)',
  soul: 'var(--plane-soul)',
  mind: 'var(--plane-mind)',
};

class PlaneStage extends HTMLElement {
  private step = 0;
  private pivotOn = true;
  private cellEls: HTMLElement[] = [];
  private eyeEl!: HTMLElement;
  private toggleWrap!: HTMLElement;
  private stepperEls: HTMLElement[] = [];
  private panelEls: HTMLElement[] = [];
  private observer?: IntersectionObserver;

  private readonly eyebrows = ['The planes', 'The pivot 5', 'The arrows', 'Your grid'];

  connectedCallback() {
    this.render();
    this.paint();
    this.wire();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  private render() {
    const grid = LAYOUT.map(
      (row) =>
        `<div class="ps-row" role="row">${row
          .map((n) => `<div class="ps-cell" data-n="${n}" role="gridcell">${n}</div>`)
          .join('')}</div>`,
    ).join('');

    this.innerHTML = `
      <div class="ps-sticky">
        <span class="ps-eye" aria-live="polite">The planes</span>
        <div class="ps-grid" role="img" aria-label="A three by three numerology grid that annotates itself as you read.">
          ${grid}
        </div>
        <div class="ps-toggle-wrap" hidden>
          <button class="ps-toggle" type="button" aria-pressed="true">
            <span class="ps-toggle-track"><span class="ps-toggle-knob"></span></span>
            <span class="ps-toggle-lab">Remove the 5</span>
          </button>
        </div>
        <div class="ps-stepper" role="tablist" aria-label="Walk through the grid">
          ${this.eyebrows
            .map(
              (label, i) =>
                `<button class="ps-dot ${i === 0 ? 'is-on' : ''}" data-step="${i}" role="tab" aria-selected="${i === 0}">${label}</button>`,
            )
            .join('')}
        </div>
      </div>`;

    this.cellEls = Array.from(this.querySelectorAll('.ps-cell'));
    this.eyeEl = this.querySelector('.ps-eye') as HTMLElement;
    this.toggleWrap = this.querySelector('.ps-toggle-wrap') as HTMLElement;
    this.stepperEls = Array.from(this.querySelectorAll('.ps-dot'));
    // Panels live outside this element, as siblings in the scroll column.
    const scope = this.closest('.ps-scope') ?? document;
    this.panelEls = Array.from(scope.querySelectorAll('.ps-panel')) as HTMLElement[];
  }

  private paint() {
    this.eyeEl.textContent = this.eyebrows[this.step];
    this.toggleWrap.hidden = this.step !== 1;

    for (const c of this.cellEls) {
      const n = Number(c.dataset.n);
      const plane = PLANE_OF[n];
      // reset
      c.classList.remove('ps-plane', 'ps-pivot', 'ps-corner-off', 'ps-arrow', 'ps-dim');
      c.style.removeProperty('--pc');
      c.style.removeProperty('--pt');

      if (this.step === 0) {
        c.classList.add('ps-plane');
        c.style.setProperty('--pc', PLANE_COL[plane]);
        c.style.setProperty('--pt', PLANE_TX[plane]);
      } else if (this.step === 1) {
        if (n === 5) c.classList.toggle('ps-pivot', this.pivotOn);
        else if (CORNERS.includes(n)) c.classList.toggle('ps-corner-off', !this.pivotOn);
      } else if (this.step === 2) {
        if (ARROW_STEP.includes(n)) c.classList.add('ps-arrow');
        else c.classList.add('ps-dim');
      }
      // step 3: neutral, nothing added
    }

    this.stepperEls.forEach((el, i) => {
      const on = i === this.step;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-selected', String(on));
    });
  }

  private setStep(next: number, scroll = false) {
    if (next === this.step) return;
    this.step = next;
    // Entering the pivot step always re-arms the connected demonstration.
    if (next === 1) this.pivotOn = true;
    this.paint();
    if (scroll && this.panelEls[next]) {
      this.panelEls[next].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  private wire() {
    // Pivot toggle — live agency, kept even after the auto-demo.
    const btn = this.querySelector('.ps-toggle') as HTMLButtonElement;
    btn.addEventListener('click', () => {
      this.pivotOn = !this.pivotOn;
      btn.setAttribute('aria-pressed', String(this.pivotOn));
      (this.querySelector('.ps-toggle-lab') as HTMLElement).textContent = this.pivotOn
        ? 'Remove the 5'
        : 'Place the 5';
      this.paint();
    });

    // Stepper (drives on mobile, mirrors on desktop).
    this.stepperEls.forEach((el) => {
      el.addEventListener('click', () => this.setStep(Number(el.dataset.step), true));
    });

    // Scroll driver (desktop). Guarded so it degrades to the stepper if the
    // reader prefers reduced motion or the panels are stacked on mobile.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window && this.panelEls.length) {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              const idx = this.panelEls.indexOf(e.target as HTMLElement);
              if (idx >= 0) this.setStep(idx);
            }
          }
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
      );
      this.panelEls.forEach((p) => this.observer!.observe(p));
    }
  }
}

customElements.define('plane-stage', PlaneStage);
