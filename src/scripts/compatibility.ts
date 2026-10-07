/**
 * compatibility.ts (island), read two people's Life Paths together.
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
import { computePairArrows, isUniversalShare, type ArrowStatus } from '../lib/numerology/pair-arrows';
import { DIRECTION_FRAME } from '../data/arrows';
import { enhanceArrows } from './arrow-overlay';
import { setStoredDate } from './presence-store';
import { buildRecognitionChip, getStoredDate, onPresenceChange } from './presence-prefill';
import { buildPlaneGrid } from './plane-grid-core';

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

// Status -> display label + color class for the arrow section.
const ARROW_STATUS_META: Record<ArrowStatus, { label: string; cls: string; ours: boolean }> = {
  partnership: { label: 'forms together', cls: 'cm-arw-partnership', ours: true },
  shared: { label: 'you both carry', cls: 'cm-arw-shared', ours: true },
  a: { label: 'Person A', cls: 'cm-arw-a', ours: false },
  b: { label: 'Person B', cls: 'cm-arw-b', ours: false },
  'shared-gap': { label: 'empty in both', cls: 'cm-arw-gap', ours: true },
};

// Build the "who completes it" line for a pair-arrow, grounded in the actual cells.
function arrowWhoLine(
  status: ArrowStatus,
  aCells: number[],
  bCells: number[],
  missing: number[],
): string {
  const list = (ns: number[]) => ns.join(', ');
  switch (status) {
    case 'partnership': {
      const onlyA = aCells.filter((n) => !bCells.includes(n));
      const onlyB = bCells.filter((n) => !aCells.includes(n));
      const shared = aCells.filter((n) => bCells.includes(n));
      const parts: string[] = [];
      if (onlyA.length) parts.push(`A brings the ${list(onlyA)}`);
      if (onlyB.length) parts.push(`B brings the ${list(onlyB)}`);
      if (shared.length) parts.push(`you share the ${list(shared)}`);
      return `${parts.join(', ')}. The line completes only with both charts together.`;
    }
    case 'shared':
      return `You each carry the whole line independently.`;
    case 'a':
      return `A carries all three cells. This line is complete in A's own chart.`;
    case 'b':
      return `B carries all three cells. This line is complete in B's own chart.`;
    case 'shared-gap':
      return `Neither of you holds the ${list(missing)}, so both charts carry this empty line. Phillips reads an empty arrow as a weakness to overcome with the chart's strengths, not a verdict.`;
  }
}

// Static arrow section (Step A): all arrows listed as cards, grouped by status,
// with the Phillips-grounded reading. No interactivity yet; the grid overlay
// above already shows the cells. Partnership and shared-gap results are flagged
// as our extension.
function arrowSection(
  gridA: Record<number, number>,
  gridB: Record<number, number>,
  yearA: number,
  yearB: number,
): string {
  const arrows = computePairArrows(gridA, gridB);
  if (!arrows.length) {
    return `<p class="cm-arw-empty">No complete arrows form across your two charts, and no line is empty in both. Every line is partly filled by one of you.</p>`;
  }

  const cards = arrows
    .map((pa) => {
      const meta = ARROW_STATUS_META[pa.status];
      const isEmpty = pa.status === 'shared-gap';
      const name = isEmpty ? pa.def.emptyName : pa.def.filledName;
      const reading = isEmpty ? pa.def.empty : pa.def.filled;
      const geoLabel =
        pa.def.kind === 'row' ? 'Row' : pa.def.kind === 'column' ? 'Column' : 'Diagonal';
      const cellStr = pa.def.cells.join(isEmpty ? ' · ' : ' \u2192 ');
      const oursFlag = meta.ours
        ? `<span class="cm-five-flag">our extension, not Phillips</span>`
        : '';
      return `
        <div class="cm-arw-card ${meta.cls}" data-arrow="${pa.def.id}">
          <div class="cm-arw-card-head">
            <span class="cm-arw-name">${name}</span>
            <span class="cm-arw-tag">${meta.label}</span>
          </div>
          <p class="cm-arw-geo">${geoLabel} · ${cellStr}</p>
          <p class="cm-arw-desc">${reading}</p>
          <p class="cm-arw-who">${arrowWhoLine(pa.status, pa.aCells, pa.bCells, pa.missing)} ${oursFlag}</p>
        </div>`;
    })
    .join('');

  // interactive chips (progressive enhancement; hidden until JS adds the class)
  const chips = arrows
    .map((pa) => {
      const meta = ARROW_STATUS_META[pa.status];
      const isEmpty = pa.status === 'shared-gap';
      const name = isEmpty ? pa.def.emptyName : pa.def.filledName;
      return `<button class="cm-arw-chip ${meta.cls}" data-arrow="${pa.def.id}" type="button">${name}</button>`;
    })
    .join('');

  // honest synthesis: name partnership completions and shared gaps plainly.
  const partnership = arrows.filter((a) => a.status === 'partnership').map((a) => a.def.filledName);
  const gaps = arrows.filter((a) => a.status === 'shared-gap').map((a) => a.def.emptyName);
  const synthParts: string[] = [];
  if (partnership.length)
    synthParts.push(
      `Read together, your charts complete ${partnership.length === 1 ? 'one line neither has alone' : `${partnership.length} lines neither has alone`}: <b>${partnership.join('</b>, <b>')}</b>.`,
    );
  if (gaps.length)
    synthParts.push(
      `${gaps.length === 1 ? 'One line is' : `${gaps.length} lines are`} empty in both of you: <b>${gaps.join('</b>, <b>')}</b>, shared ground to build rather than a flaw.`,
    );
  const synth = synthParts.length
    ? `<p class="cm-arw-synth">${synthParts.join(' ')}</p>`
    : '';

  return `
    ${synth}
    <div class="cm-arw-chips">${chips}</div>
    <p class="cm-arw-prompt">3 lines cross your two charts${partnership.length ? `, ${partnership.length} form${partnership.length === 1 ? 's' : ''} only together` : ''}. <b>Tap a line above to read it.</b></p>
    <div class="cm-arw-cards">${cards}</div>
    <details class="cm-arw-about">
      <summary class="cm-arw-about-sum">About Phillips' arrows</summary>
      <p class="cm-arw-intro">When three numbers line up in a row, a column, or a diagonal on the grid, Phillips calls it an arrow, a named strength or a lesson depending on whether the line is full or empty. ${DIRECTION_FRAME.row} ${DIRECTION_FRAME.column} ${DIRECTION_FRAME.diagonal}</p>
    </details>`;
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
        <input id="cm-year-${n}" type="number" min="1900" max="${new Date().getFullYear()}" placeholder="Year" aria-label="${who} year" />
      </div>
    </div>`;
}

class CompatTool extends HTMLElement {
  connectedCallback() {
    const stored = getStoredDate();
    const firstLabel = stored ? 'You' : 'First person';
    this.innerHTML = `
      <div class="cm">
        <div class="cm-chip-slot"></div>
        <form class="cm-form" id="cm-form">
          ${dateInputs(firstLabel, 1)}
          ${dateInputs('Second person', 2)}
          <button type="submit" class="cm-go">Read the pairing</button>
        </form>
        <div class="cm-result" id="cm-result" hidden></div>
      </div>`;

    const form = this.querySelector('#cm-form') as HTMLFormElement;
    const result = this.querySelector('#cm-result') as HTMLElement;

    // Prefill the first person from the shared date; the second stays manual.
    if (stored) {
      (this.querySelector('#cm-month-1') as HTMLSelectElement).value = String(stored.month);
      (this.querySelector('#cm-day-1') as HTMLInputElement).value = String(stored.day);
      (this.querySelector('#cm-year-1') as HTMLInputElement).value = String(stored.year);
    }
    this.refreshChip();
    onPresenceChange(() => this.refreshChip());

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
      // The first person is "you": keep the site in sync if it changed here.
      if (d1 >= 1 && d1 <= 31 && y1 >= 1900 && y1 <= new Date().getFullYear()) setStoredDate(m1, d1, y1);
      this.render(result, m1, d1, y1, m2, d2, y2);
    });
  }

  private refreshChip() {
    const slot = this.querySelector('.cm-chip-slot') as HTMLElement;
    if (!slot) return;
    slot.innerHTML = '';
    const chip = buildRecognitionChip({
      prefix: 'You',
      onChange: () => {
        (this.querySelector('#cm-day-1') as HTMLInputElement).value = '';
        (this.querySelector('#cm-year-1') as HTMLInputElement).value = '';
        (this.querySelector('#cm-month-1') as HTMLSelectElement).selectedIndex = 0;
        slot.innerHTML = '';
        (this.querySelector('#cm-day-1') as HTMLInputElement).focus();
      },
    });
    if (chip) slot.appendChild(chip);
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

    // Overlay grid, one 3x3 colored by who fills each cell:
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
    // Prefer non-universal shared cells for the synthesis: every 20th-century
    // date carries the 1 and 9, so those overlaps are shared with the whole
    // century, not distinctive to the pair. If the only shared cells are
    // universal, say so plainly rather than dressing it as a special bond.
    const distinctiveShared = sharedCells.filter((n) => !isUniversalShare(n, y1, y2));
    const onlyUniversal = sharedCells.length > 0 && distinctiveShared.length === 0;
    const synthWords = (distinctiveShared.length ? distinctiveShared : sharedCells).map((n) => TRAIT_WORDS[n]);
    const overlaySynthesis = sharedCells.length
      ? (sharedPlaneTraits.length
          ? `You are both <b>${sharedPlaneTraits.join('</b> and <b>')}</b>.`
          : onlyUniversal
            ? `Your only shared cells are the 1 and 9, which every 20th-century birth date carries. That overlap is common to the whole century, not distinctive to you two.`
            : `You are both <b>${synthWords.slice(0, 3).join('</b>, <b>')}</b>.`)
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

        <div class="cm-arrows-wrap">
          <div class="cm-overlay-head">
            <span class="cm-overlay-title">The lines that form</span>
          </div>
          ${arrowSection(gridA, gridB, y1, y2)}
        </div>

        <details class="cm-behind">
          <summary class="cm-behind-sum">Behind the reading</summary>
          <div class="cm-behind-body">
            <div class="cm-grids">
              <div class="cm-grid-col"><div class="cm-grid-mount" data-who="a"></div><span class="cm-grid-lab">Person A</span></div>
              <div class="cm-grid-col"><div class="cm-grid-mount" data-who="b"></div><span class="cm-grid-lab">Person B</span></div>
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
        </details>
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

    // Standardized single grids for the two people (Behind the reading).
    // Read-only, no modes, isolation marked; the three-color overlay above is a
    // separate, deliberately distinct visualization and stays as-is.
    const mountA = el.querySelector('.cm-grid-mount[data-who="a"]') as HTMLElement;
    const mountB = el.querySelector('.cm-grid-mount[data-who="b"]') as HTMLElement;
    if (mountA) mountA.appendChild(buildPlaneGrid({ counts: gridA, isolated: isoA, showModes: false, interactive: false }).el);
    if (mountB) mountB.appendChild(buildPlaneGrid({ counts: gridB, isolated: isoB, showModes: false, interactive: false }).el);

    // Progressive enhancement: draw interactive arrow overlay over the grid.
    // Deferred to next frame so the grid has laid out and cells can be measured.
    requestAnimationFrame(() => {
      try { enhanceArrows(el, gridA, gridB); } catch { /* static cards remain */ }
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
