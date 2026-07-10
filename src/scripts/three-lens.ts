/**
 * three-lens.ts — the signature engagement component.
 *
 * Shows one number through three lenses (Structure / Practical / Feeling).
 * The tabs let anyone EXPLORE all three framings freely — that teaches the
 * three-plane idea by doing it. But the "which lens is you" conclusion is
 * drawn from the person's REAL grid weighting, never from which tab they tap.
 * That is the honesty line: the tap invites, the data concludes.
 *
 * Usage: <three-lens data-number="5" data-dominant="soul"></three-lens>
 *   data-number   : the number to read (required)
 *   data-dominant : the person's dominant plane, if known (phys|soul|mind).
 *                   When present, a data-note names the fitting lens from real
 *                   weighting. When absent, the component is a pure teaching tool
 *                   with no "this is you" claim.
 */

import { facetsFor, LENS_META, type LensKey } from '../data/facets';
import { meaningFor } from '../data/meanings';
import type { Plane } from '../lib/numerology/planes';

const PLANE_HEX: Record<Plane, { stroke: string; tx: string; bg: string }> = {
  mind: { stroke: 'var(--plane-mind)', tx: 'var(--mind-tx)', bg: 'var(--mind-bg)' },
  soul: { stroke: 'var(--plane-soul)', tx: 'var(--soul-tx)', bg: 'var(--soul-bg)' },
  phys: { stroke: 'var(--plane-physical)', tx: 'var(--phys-tx)', bg: 'var(--phys-bg)' },
};

const PLANE_NAME: Record<Plane, string> = { mind: 'Mind', soul: 'Soul', phys: 'Physical' };

/** Ordered lens list for rendering tabs. */
const LENSES: { key: LensKey; label: string; question: string; plane: Plane }[] = [
  { key: 'mind', label: LENS_META.mind.label, question: LENS_META.mind.verb, plane: 'mind' },
  { key: 'phys', label: LENS_META.phys.label, question: LENS_META.phys.verb, plane: 'phys' },
  { key: 'soul', label: LENS_META.soul.label, question: LENS_META.soul.verb, plane: 'soul' },
];

/** Map from dominant plane to the fitting lens key. */
const PLANE_TO_LENS: Record<Plane, LensKey> = { mind: 'mind', phys: 'phys', soul: 'soul' };

class ThreeLens extends HTMLElement {
  connectedCallback() {
    const num = parseInt(this.dataset.number || '0', 10);
    if (!num) return;
    const dominant = (this.dataset.dominant as Plane | undefined) || null;
    const facet = facetsFor(num);
    const meaning = meaningFor(num);

    const openKey: LensKey = dominant ? PLANE_TO_LENS[dominant] : 'mind';

    this.innerHTML = `
      <div class="tl">
        <div class="tl-eyebrow">Your ${meaning.title.replace(/^The /, '')} number, three ways</div>
        <h3 class="tl-h">The same number reads differently by plane</h3>
        <p class="tl-sub">Numerology sorts energy into three planes \u2014 Mind, Soul, and Physical. Most people lean toward one. Read your ${num} through each lens and notice which lands.</p>
        <div class="tl-tabs" role="tablist">
          ${LENSES.map((l) => {
            const c = PLANE_HEX[l.plane];
            return `<button class="tl-tab" role="tab" data-key="${l.key}" data-plane="${l.plane}"
              style="--tab-c:${c.stroke};--tab-tx:${c.tx}">
              <span class="tl-tab-lens">${l.label}</span>
              <span class="tl-tab-q">${l.question}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="tl-panel" id="tl-panel">
          <p class="tl-lead" id="tl-lead"></p>
          <p class="tl-body" id="tl-body"></p>
        </div>
        ${dominant ? `<p class="tl-note" id="tl-note"></p>` : ''}
      </div>`;

    const panel = this.querySelector('#tl-panel') as HTMLElement;
    const leadEl = this.querySelector('#tl-lead') as HTMLElement;
    const bodyEl = this.querySelector('#tl-body') as HTMLElement;
    const noteEl = this.querySelector('#tl-note') as HTMLElement | null;
    const tabs = Array.from(this.querySelectorAll('.tl-tab')) as HTMLElement[];

    const show = (key: LensKey) => {
      const lensMeta = LENSES.find((l) => l.key === key)!;
      const c = PLANE_HEX[lensMeta.plane];
      const lens = facet[key];
      leadEl.textContent = lens.lead;
      bodyEl.textContent = lens.body;
      panel.style.borderLeftColor = c.stroke;
      panel.style.background = c.bg;
      tabs.forEach((t) => {
        const on = t.dataset.key === key;
        t.classList.toggle('active', on);
        t.style.borderColor = on ? (t.style.getPropertyValue('--tab-c') || 'var(--border-strong)') : 'var(--border)';
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    };

    // The data-driven conclusion — from weighting, not from the tap.
    if (dominant && noteEl) {
      const fittingLens = LENSES.find((l) => l.plane === dominant)!;
      noteEl.innerHTML =
        `<span class="tl-note-mark">\u25C6</span><span>Your chart leans ${PLANE_NAME[dominant]} \u2014 so the ` +
        `<strong>${fittingLens.label}</strong> lens is the one that likely fits you. ` +
        `Not a guess from what you tapped; it is in your numbers.</span>`;
    }

    tabs.forEach((t) =>
      t.addEventListener('click', () => show(t.dataset.key as LensKey))
    );
    show(openKey);
  }
}

customElements.define('three-lens', ThreeLens);
