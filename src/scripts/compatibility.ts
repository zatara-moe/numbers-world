/**
 * compatibility.ts (island) — read two people's Life Paths together.
 *
 * Two birth dates in, both Life Paths computed (master-preserving), the plane
 * relationship read, and love/work/friendship tabs to switch context. No score.
 */

import { masterReveal } from '../lib/numerology/master-reveal';
import { readCompatibility, readFive, readBalance, readIsolationPair, isConcentrated, type Context } from '../lib/numerology/compatibility';
import { findIsolated } from '../lib/numerology/isolation';
import { pairedSignals } from '../data/paired-signals';
import { mutualFilling } from '../data/mutual-filling';
import { classifyNameGrid } from '../lib/numerology/name-grid-classify';
import { parse } from '../lib/numerology/structural-parser';
import { meaningFor } from '../data/meanings';
import { PLANE_NAME, PLANE_OF } from '../lib/numerology/planes';
import { base } from '../lib/numerology/core';
import { TRAIT_WORDS, PLANE_TRAIT } from '../data/trait-words';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const CONTEXTS: { key: Context; label: string }[] = [
  { key: 'love', label: 'Love' },
  { key: 'work', label: 'Work' },
  { key: 'friendship', label: 'Friendship' },
];

function mutualCard(title: string, res: { relation: 'reconnects' | 'balance' | 'intensify' | 'nothing'; reconnected: number[]; fills: number[]; intensifies: string[] }): string {
  const labels: Record<string, string> = {
    reconnects: 'reconnects a corner',
    balance: 'balances',
    intensify: 'intensifies',
    nothing: 'does little',
  };
  const bodyMap: Record<string, string> = {
    reconnects: mutualFilling.relationships.reconnects,
    balance: mutualFilling.relationships.balance,
    intensify: mutualFilling.relationships.intensify,
    nothing: mutualFilling.relationships.nothing,
  };
  let detail = '';
  if (res.relation === 'reconnects' && res.reconnected.length) detail = `Reaches the ${res.reconnected.join(', ')}.`;
  else if (res.relation === 'balance' && res.fills.length) detail = `Fills ${res.fills.join(', ')}.`;
  else if (res.relation === 'intensify' && res.intensifies.length) detail = `Adds to ${res.intensifies.map((p) => PLANE_NAME[p as 'phys' | 'soul' | 'mind']).join(', ')}.`;
  return `
    <div class="cm-mutual-card cm-mf-${res.relation}">
      <span class="cm-signal-lab">${title}: ${labels[res.relation]} <span class="cm-five-flag">our extension, not Phillips</span></span>
      <p class="cm-signal-body">${bodyMap[res.relation]}</p>
      ${detail ? `<p class="cm-mutual-detail">${detail}</p>` : ''}
    </div>`;
}

function dateInputs(who: string, n: number): string {
  return `
    <div class="cm-person">
      <span class="cm-person-lab">${who}</span>
      <div class="cm-inputs">
        <select id="cm-month-${n}" aria-label="${who} month">
          ${MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('')}
        </select>
        <input id="cm-day-${n}" type="number" min="1" max="31" placeholder="Day" aria-label="${who} day" />
        <input id="cm-year-${n}" type="number" min="1900" max="2025" placeholder="Year" aria-label="${who} year" />
      </div>
    </div>`;
}

class CompatTool extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="cm">
        <form class="cm-form" id="cm-form">
          ${dateInputs('First person', 1)}
          ${dateInputs('Second person', 2)}
          <button type="submit" class="cm-go">Read the pairing</button>
        </form>
        <div class="cm-result" id="cm-result" hidden></div>
      </div>`;

    const form = this.querySelector('#cm-form') as HTMLFormElement;
    const result = this.querySelector('#cm-result') as HTMLElement;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const get = (id: string) => parseInt((this.querySelector(id) as HTMLInputElement).value, 10);
      const m1 = get('#cm-month-1'), d1 = get('#cm-day-1'), y1 = get('#cm-year-1');
      const m2 = get('#cm-month-2'), d2 = get('#cm-day-2'), y2 = get('#cm-year-2');

      if (!d1 || !y1 || !d2 || !y2) {
        result.hidden = false;
        result.innerHTML = `<p class="cm-error">Enter both full birth dates.</p>`;
        return;
      }
      this.render(result, m1, d1, y1, m2, d2, y2);
    });
  }

  render(el: HTMLElement, m1: number, d1: number, y1: number, m2: number, d2: number, y2: number) {
    const lpA = masterReveal(m1, d1, y1).lifePath;
    const lpB = masterReveal(m2, d2, y2).lifePath;
    const reading = readCompatibility(lpA, lpB);
    const gridA = parse(m1, d1, y1).counts;
    const gridB = parse(m2, d2, y2).counts;
    const five = readFive((gridA[5] || 0) > 0, (gridB[5] || 0) > 0);
    const balance = readBalance(isConcentrated(gridA), isConcentrated(gridB));
    const isoA = findIsolated(gridA).map((i) => i.digit);
    const isoB = findIsolated(gridB).map((i) => i.digit);
    // classifyNameGrid(recipient, filler): what the filler does to the recipient's chart.
    // "B gives to A" => A is recipient. "A gives to B" => B is recipient.
    const bGivesA = classifyNameGrid(gridA, gridB);
    const aGivesB = classifyNameGrid(gridB, gridA);
    const isoPair = readIsolationPair(isoA.length > 0, isoB.length > 0);
    const miniGrid = (counts: Record<number, number>, iso: number[]) =>
      `<div class="cm-grid">${[[3,6,9],[2,5,8],[1,4,7]].map(
        (row) => `<div class="cm-grid-row">${row.map((n) => {
          const c = counts[n] || 0;
          const cls = c > 0 ? (n === 5 ? ' cm-cell-five' : iso.includes(n) ? ' cm-cell-iso' : ' cm-cell-on') : ' cm-cell-off';
          return `<span class="cm-cell${cls}">${c > 1 ? String(n).repeat(Math.min(c, 3)) : n}</span>`;
        }).join('')}</div>`
      ).join('')}</div>`;

    // Overlay grid — one 3x3 coloured by who fills each cell:
    //   A only, B only, both (the blend), or neither. The "both" and pairing
    //   reading is OUR EXTENSION (see mutual-filling.ts), flagged in the UI.
    const owner = (n: number): 'a' | 'b' | 'ab' | null => {
      const a = (gridA[n] || 0) > 0, b = (gridB[n] || 0) > 0;
      return a && b ? 'ab' : a ? 'a' : b ? 'b' : null;
    };
    const overlayGrid = () =>
      `<div class="cm-overlay">${[[3,6,9],[2,5,8],[1,4,7]].map(
        (row) => `<div class="cm-grid-row">${row.map((n) => {
          const o = owner(n);
          const trait = TRAIT_WORDS[n] || '';
          return `<span class="cm-ov-cell${o ? ' cm-ov-' + o : ' cm-ov-none'}">
            <span class="cm-ov-num">${n}</span>
            <span class="cm-ov-trait">${trait}</span>
          </span>`;
        }).join('')}</div>`
      ).join('')}</div>`;
    // Shared-trait synthesis line: the cells both people carry.
    const sharedCells = [1,2,3,4,5,6,7,8,9].filter((n) => owner(n) === 'ab');
    const sharedByPlane: Record<string, number[]> = { phys: [], soul: [], mind: [] };
    sharedCells.forEach((n) => sharedByPlane[PLANE_OF[n]].push(n));
    const sharedPlaneTraits = Object.keys(sharedByPlane)
      .filter((p) => sharedByPlane[p].length >= 2)
      .map((p) => PLANE_TRAIT[p]);
    const sharedTraitWords = sharedCells.map((n) => TRAIT_WORDS[n]);
    const overlaySynthesis = sharedCells.length
      ? (sharedPlaneTraits.length
          ? `You are both <b>${sharedPlaneTraits.join('</b> and <b>')}</b>.`
          : `You are both <b>${sharedTraitWords.slice(0, 3).join('</b>, <b>')}</b>.`)
      : 'You share no cells in common; each of you brings different numbers to the grid.';
    const mA = meaningFor(lpA), mB = meaningFor(lpB);
    const planeA = PLANE_OF[base(lpA)], planeB = PLANE_OF[base(lpB)];
    const relLabel = reading.samePlane ? 'Same plane' : 'Complementary planes';

    el.hidden = false;
    el.innerHTML = `
      <div class="cm-pair">
        <div class="cm-num-card">
          <span class="cm-num num-hero" data-plane="${planeA}">${lpA}</span>
          <span class="cm-num-name">${mA.title}</span>
          <span class="cm-num-plane">${PLANE_NAME[planeA]} plane</span>
        </div>
        <span class="cm-rel ${reading.samePlane ? 'cm-same' : 'cm-cross'}">${relLabel}</span>
        <div class="cm-num-card">
          <span class="cm-num num-hero" data-plane="${planeB}">${lpB}</span>
          <span class="cm-num-name">${mB.title}</span>
          <span class="cm-num-plane">${PLANE_NAME[planeB]} plane</span>
        </div>
      </div>

      <p class="cm-overall">${reading.overall}</p>

      <div class="cm-tabs" role="tablist">
        ${CONTEXTS.map((c, i) => `<button class="cm-tab ${i === 0 ? 'active' : ''}" data-ctx="${c.key}" role="tab">${c.label}</button>`).join('')}
      </div>
      <div class="cm-context" id="cm-context">${reading.love}</div>

      <div class="cm-signals">
        <p class="cm-synthesis">${pairedSignals.synthesis}</p>
        <div class="cm-overlay-wrap">
          <div class="cm-overlay-head">
            <span class="cm-overlay-title">Your grids, laid over each other</span>
            <span class="cm-five-flag">a lens we offer, not Phillips</span>
          </div>
          ${overlayGrid()}
          <div class="cm-overlay-legend">
            <span><i class="cm-lg cm-lg-a"></i> Person A</span>
            <span><i class="cm-lg cm-lg-b"></i> Person B</span>
            <span><i class="cm-lg cm-lg-ab"></i> both</span>
          </div>
          <p class="cm-overlay-synth">${overlaySynthesis}</p>
        </div>
        <div class="cm-grids">
          <div class="cm-grid-col">${miniGrid(gridA, isoA)}<span class="cm-grid-lab">Person A</span></div>
          <div class="cm-grid-col">${miniGrid(gridB, isoB)}<span class="cm-grid-lab">Person B</span></div>
        </div>
        <div class="cm-signal-cards">
          <div class="cm-signal cm-signal-pivot">
            <span class="cm-signal-lab">The pivot 5 <span class="cm-five-flag">our extension, not Phillips</span></span>
            <p class="cm-signal-intro">${pairedSignals.pivot.intro}</p>
            <p class="cm-signal-body">${five.reading}</p>
          </div>
          <div class="cm-signal cm-signal-balance">
            <span class="cm-signal-lab">Balance <span class="cm-five-flag">our extension, not Phillips</span></span>
            <p class="cm-signal-intro">${pairedSignals.balance.intro}</p>
            <p class="cm-signal-body">${balance.reading}</p>
          </div>
          <div class="cm-signal cm-signal-isolation">
            <span class="cm-signal-lab">Isolation <span class="cm-five-flag">our extension, not Phillips</span></span>
            <p class="cm-signal-intro">${pairedSignals.isolation.intro}</p>
            <p class="cm-signal-body">${isoPair.reading}</p>
          </div>
        </div>
      </div>

      <div class="cm-mutual">
        <p class="cm-synthesis">${mutualFilling.intro}</p>
        <div class="cm-mutual-cards">
          ${mutualCard('What B gives A', bGivesA)}
          ${mutualCard('What A gives B', aGivesB)}
        </div>
        <p class="cm-mutual-dir">${mutualFilling.directionality}</p>
        <p class="cm-mutual-mirror">${mutualFilling.mirror}</p>
      </div>

      <p class="cm-note">This is a reading of how two natures tend to meet, not a score and not a verdict. No pairing is decided by numbers. People are not their Life Paths.</p>

      <div class="cm-doors">
        <a href="/life-path/${lpA}/" class="cm-door">Read Life Path ${lpA} &rarr;</a>
        <a href="/life-path/${lpB}/" class="cm-door">Read Life Path ${lpB} &rarr;</a>
      </div>`;

    el.querySelectorAll('[data-plane]').forEach((n) => {
      const p = (n as HTMLElement).dataset.plane;
      (n as HTMLElement).style.color = `var(--plane-${p === 'phys' ? 'physical' : p})`;
    });

    const ctxEl = el.querySelector('#cm-context') as HTMLElement;
    const tabs = Array.from(el.querySelectorAll('.cm-tab')) as HTMLElement[];
    tabs.forEach((t) =>
      t.addEventListener('click', () => {
        const ctx = t.dataset.ctx as Context;
        ctxEl.textContent = reading[ctx];
        tabs.forEach((x) => x.classList.toggle('active', x === t));
      })
    );

    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

customElements.define('compat-tool', CompatTool);
