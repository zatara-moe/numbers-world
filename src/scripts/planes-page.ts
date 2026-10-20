/**
 * planes-page.ts (island), the personal-first planes hub.
 *
 * Two states:
 *   A. empty , date form, skip link to the generic explainer below
 *   B. filled, your reading grid, contextual tabs teaching on YOUR grid,
 *               contextual doors surfacing what is interesting about YOUR chart
 *
 * All computation comes from the existing engine (parse, planeWeights,
 * findIsolated, ARROW_LINES, PLANE_OF). All contextual reading text comes from
 * planes-deep-dive.ts. Nothing new is invented here; this is pure wiring.
 */

import { parse } from '../lib/numerology/structural-parser';
import {
  ARROW_LINES,
  type Plane,
  type Counts,
} from '../lib/numerology/planes';
import { planesDeepDive } from '../data/planes-deep-dive';
import { setStoredDate } from './presence-store';
import { getStoredDate, onPresenceChange, mountDateBars } from './presence-prefill';
import { buildPlaneGrid, type PlaneGridController } from './plane-grid-core';

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

// ── Encyclopedia reading assembly ───────────────────────────────────────────
// Builds flat, sourced sections for any chart from planesDeepDive. All prose is
// pulled from the data (essence, fullRow, emptyRow, overweight, pivot). Nothing
// is invented here; this only selects which sourced passages apply to the chart.

const PLANE_ORDER: Plane[] = ['mind', 'soul', 'phys'];

function planeData(plane: Plane) {
  return planesDeepDive.planes.find((p) => p.plane === plane);
}

function escR(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
}

const PHILLIPS_CITE =
  'Source: David A. Phillips, <span class="pp-cite-title">The Complete Book of Numerology</span>. Row and arrow names are his; the descriptive framing is ours.';

function section(heading: string, sub: string, paras: string[], cite = false, link?: { href: string; text: string }): string {
  const body = paras.map((p) => `<p class="pp-read-p">${p}</p>`).join('');
  const citeHTML = cite ? `<p class="pp-read-cite">${PHILLIPS_CITE}</p>` : '';
  const linkHTML = link ? `<p class="pp-read-link"><a href="${link.href}">${link.text} &rarr;</a></p>` : '';
  return `
    <section class="pp-read-sec">
      <h3 class="pp-read-h">${heading}</h3>
      <p class="pp-read-sub">${sub}</p>
      ${body}${citeHTML}${linkHTML}
    </section>`;
}

const PLANE_PAGE_HREF: Record<Plane, string> = {
  phys: '/planes/phys/',
  soul: '/planes/soul/',
  mind: '/planes/mind/',
};
const ROW_CELLS: Record<Plane, string> = { mind: '3 · 6 · 9', soul: '2 · 5 · 8', phys: '1 · 4 · 7' };

const ROW_NUMS: Record<Plane, number[]> = {
  mind: [3, 6, 9],
  soul: [2, 5, 8],
  phys: [1, 4, 7],
};

/** How many of a plane's three cells are filled (distinct, not occurrences). */
function filledInRow(plane: Plane, counts: Counts): number {
  return ROW_NUMS[plane].filter((n) => (counts[n] || 0) > 0).length;
}

function buildReading(counts: Counts): string {
  const sections: string[] = [];

  const state: Record<Plane, number> = {
    mind: filledInRow('mind', counts),
    soul: filledInRow('soul', counts),
    phys: filledInRow('phys', counts),
  };
  const nameOf: Record<Plane, string> = { mind: 'Mind', soul: 'Soul', phys: 'Physical' };
  const completePlanes = PLANE_ORDER.filter((p) => state[p] === 3).map((p) => nameOf[p]);
  const emptyPlanes = PLANE_ORDER.filter((p) => state[p] === 0).map((p) => nameOf[p]);
  const rowsTouched = PLANE_ORDER.filter((p) => state[p] > 0).length;

  let lead = `This chart lands on ${rowsTouched} of the three rows.`;
  if (completePlanes.length) lead += ` The <b>${completePlanes.join('</b> and <b>')}</b> ${completePlanes.length === 1 ? 'row is' : 'rows are'} complete.`;
  if (emptyPlanes.length) lead += ` The <b>${emptyPlanes.join('</b> and <b>')}</b> ${emptyPlanes.length === 1 ? 'row is' : 'rows are'} empty.`;
  sections.push(`<p class="pp-read-lead">${lead} The reading below moves through each plane, the central pivot, and the lines that form.</p>`);

  for (const plane of PLANE_ORDER) {
    const d = planeData(plane);
    if (!d) continue;
    const filled = state[plane];
    const paras: string[] = [escR(d.essence)];
    let label = '';
    if (filled === 3) {
      label = 'complete row';
      paras.push(escR(d.fullRow.line));
      paras.push(escR(d.overweight));
    } else if (filled === 0) {
      label = 'empty row';
      paras.push(escR(d.emptyRow.line));
    } else {
      label = `${filled} of 3 filled`;
      paras.push(`In this chart the row is partial: ${filled} of its three cells ${filled === 1 ? 'is' : 'are'} filled. It reads as present but still forming, neither the complete-row strength nor the empty-row growth edge.`);
    }
    sections.push(
      section(
        `The ${d.name} plane`,
        `Rows ${ROW_CELLS[plane]} · the register of ${d.verb} · ${label}`,
        paras,
        true,
        { href: PLANE_PAGE_HREF[plane], text: `Read the ${d.name} plane in full` },
      ),
    );
  }

  const has5 = (counts[5] || 0) > 0;
  const pivot = planesDeepDive.pivotFive;
  sections.push(
    section(
      'The pivot',
      `The 5 · ${has5 ? 'present' : 'absent'}`,
      [escR(pivot.essence), escR(has5 ? pivot.present : pivot.absent)],
      false,
      { href: '/planes/the-five/', text: 'Read the pivot in full' },
    ),
  );

  const completeLines = ARROW_LINES.filter((l) => l.n.every((n) => (counts[n] || 0) > 0));
  const linePara = completeLines.length
    ? `${completeLines.length === 1 ? 'One line completes' : `${completeLines.length} lines complete`} across the grid: ${completeLines.map((l) => l.s).join(', ')}. A line reads as a natural strength when all three of its cells are filled, a quality that tends to arrive without being consciously built.`
    : 'No line completes across this grid. That is common and not a lack: a complete line names a default strength, and its absence names where a quality gets developed by choice instead. The incomplete lines are growth edges, not verdicts.';
  sections.push(
    section(
      'Lines through the grid',
      completeLines.length ? `${completeLines.length} complete` : 'none complete',
      [linePara],
      true,
    ),
  );

  return sections.join('');
}

// ── Component ───────────────────────────────────────────────────────────────

class PlanesPage extends HTMLElement {
  private counts: Counts = {};
  private filled = false;
  private dateLabel = '';

  connectedCallback() {
    const stored = getStoredDate();
    if (stored) {
      this.counts = parse(stored.month, stored.day, stored.year).counts;
      this.dateLabel = `${MONTHS[stored.month - 1]} ${stored.day}, ${stored.year}`;
      this.filled = true;
      this.renderFilled();
    } else {
      this.renderEmpty();
    }
    // Re-render if the date changes elsewhere (marker, another tool).
    onPresenceChange(() => {
      const s = getStoredDate();
      if (s) {
        this.counts = parse(s.month, s.day, s.year).counts;
        this.dateLabel = `${MONTHS[s.month - 1]} ${s.day}, ${s.year}`;
        this.filled = true;
        this.renderFilled();
      } else {
        this.filled = false;
        this.renderEmpty();
      }
    });
  }

  private renderEmpty() {
    this.innerHTML = `
      <div class="pp-form-wrap">
        <form class="pp-form" novalidate>
          <div class="pp-fields">
            <label class="pp-field pp-mo"><span>Month</span><select name="m" aria-label="Birth month"><option value="" selected disabled>Month</option>${MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('')}</select></label>
            <label class="pp-field pp-dy"><span>Day</span><input name="d" inputmode="numeric" placeholder="Day" aria-label="Birth day" /></label>
            <label class="pp-field pp-yr"><span>Year</span><input name="y" inputmode="numeric" placeholder="Year" aria-label="Birth year" /></label>
            <button type="submit" class="pp-go">Read my grid</button>
          </div>
          <p class="pp-err nw-datefield-err" hidden aria-live="polite"></p>
        </form>
      </div>`;

    const form = this.querySelector('.pp-form') as HTMLFormElement;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const m = Number(data.get('m')), d = Number(data.get('d')), y = Number(data.get('y'));
      const err = this.querySelector('.pp-err') as HTMLElement | null;
      if (!(m >= 1 && m <= 12 && d >= 1 && y >= 1900 && y <= 2100 && d <= new Date(y, m, 0).getDate())) {
        if (err) { err.textContent = 'Please choose a month, and enter a real day and a four-digit year.'; err.hidden = false; }
        return;
      }
      setStoredDate(m, d, y);
      this.counts = parse(m, d, y).counts;
      this.dateLabel = `${MONTHS[m - 1]} ${d}, ${y}`;
      this.filled = true;
      this.renderFilled();
    });
  }

  private renderFilled() {
    this.innerHTML = `
      <div data-nw-datebar></div>

      <div class="pp-cols">
        <div class="pp-col-grid">
          <div class="pp-grid-mount"></div>
        </div>
        <article class="pp-read">
          ${buildReading(this.counts)}
        </article>
      </div>

      <div class="pp-doors">
        <p class="pp-doors-h">Go deeper</p>
        <div class="pp-doorlist">
          <a class="pp-door" href="/planes/your-grid/"><span class="pp-door-text">Open the full interactive grid</span><span class="pp-door-detail">Add a name, a second person, or tap any cell to inspect it.</span></a>
          <a class="pp-door" href="/compatibility/"><span class="pp-door-text">See how another person overlays your grid</span><span class="pp-door-detail">The comparative reading, laid over your chart.</span></a>
        </div>
      </div>`;

    const mount = this.querySelector('.pp-grid-mount') as HTMLElement;
    this.grid = buildPlaneGrid({
      counts: this.counts,
      showLabels: true,
      showModes: true,
      interactive: false,
    });
    mount.appendChild(this.grid.el);

    this.bind();
  }

  private grid: PlaneGridController | null = null;

  private bind() {
    mountDateBars(this);
  }

  private esc(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
  }
}

customElements.define('planes-page', PlanesPage);
