/**
 * planes-page.ts (island) — the personal-first planes hub.
 *
 * Two states:
 *   A. empty  — date form, skip link to the generic explainer below
 *   B. filled — your reading grid, contextual tabs teaching on YOUR grid,
 *               contextual doors surfacing what is interesting about YOUR chart
 *
 * All computation comes from the existing engine (parse, planeWeights,
 * findIsolated, ARROW_LINES, PLANE_OF). All contextual reading text comes from
 * planes-deep-dive.ts. Nothing new is invented here; this is pure wiring.
 */

import { parse } from '../lib/numerology/structural-parser';
import {
  PLANE_OF,
  PLANE_NAME,
  PLANE_VERB,
  ARROW_LINES,
  planeWeights,
  tally,
  type Plane,
  type Counts,
} from '../lib/numerology/planes';
import { findIsolated, CORNER_LINKS } from '../lib/numerology/isolation';
import { planesDeepDive } from '../data/planes-deep-dive';

const LAYOUT = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];
const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

// Map plane keys to deep-dive data for contextual doors.
const PLANE_DATA: Record<Plane, (typeof planesDeepDive.planes)[number]> = Object.fromEntries(
  planesDeepDive.planes.map((p) => [p.plane, p]),
) as Record<Plane, (typeof planesDeepDive.planes)[number]>;

const PLANE_PAGE: Record<Plane, string> = {
  phys: '/planes/phys/',
  soul: '/planes/soul/',
  mind: '/planes/mind/',
};

const PLANE_COL: Record<Plane, string> = {
  phys: 'var(--plane-physical)',
  soul: 'var(--plane-soul)',
  mind: 'var(--plane-mind)',
};

// ── Contextual generators ───────────────────────────────────────────────────

function summarise(counts: Counts): string {
  const weights = planeWeights(counts);
  const filled = Object.entries(counts).filter(([, v]) => v > 0).length;
  const empty = 9 - filled;
  const emptyPlanes = weights.filter((w) => w.count === 0);
  const fullPlanes = weights.filter((w) => w.count === 3);

  let s = `Your grid has <b>${filled}</b> filled ${filled === 1 ? 'cell' : 'cells'} and <b>${empty}</b> empty.`;
  if (emptyPlanes.length) {
    s += ` Nothing on the <b>${emptyPlanes.map((p) => p.name).join(', ')}</b> ${emptyPlanes.length === 1 ? 'plane' : 'planes'}.`;
  }
  if (fullPlanes.length) {
    s += ` The <b>${fullPlanes.map((p) => p.name).join(', ')}</b> ${fullPlanes.length === 1 ? 'row is' : 'rows are'} complete.`;
  }
  return s;
}

function contextCaption(tab: 'planes' | 'pivot' | 'arrows', counts: Counts): string {
  if (tab === 'planes') {
    const weights = planeWeights(counts);
    const heavy = weights.reduce((a, b) => (a.pct > b.pct ? a : b));
    const emptyPlanes = weights.filter((w) => w.count === 0);
    if (emptyPlanes.length) {
      return `Your chart has nothing on the ${emptyPlanes.map((p) => p.name).join(' or ')} ${emptyPlanes.length === 1 ? 'plane' : 'planes'}. It leans toward the ${heavy.name} plane, the register of ${heavy.note}. Each row is a mode of being: Physical (doing), Soul (feeling), Mind (thinking).`;
    }
    return `Your chart sits across all three planes, leaning toward the ${heavy.name} plane (${heavy.note}). Physical at the base (doing), Soul in the middle (feeling), Mind on top (thinking).`;
  }
  if (tab === 'pivot') {
    const has5 = (counts[5] || 0) > 0;
    return has5
      ? 'Your chart has a 5, so the centre holds. The 5 is the only cell in contact with every other, and with it present, every corner stays connected to the rest of the chart.'
      : 'Your chart has no 5. The centre cell is empty, which means a corner number can cut off from the rest of the chart if its linking cells are also missing.';
  }
  // arrows
  const complete = ARROW_LINES.filter((l) => l.n.every((n) => counts[n] > 0));
  if (complete.length) {
    return `Your chart completes ${complete.length} arrow ${complete.length === 1 ? 'line' : 'lines'}: ${complete.map((l) => l.s).join(', ')}. Phillips reads a complete line as a strength, not a guarantee. The arrows are the most speculative part of the system.`;
  }
  return 'Your chart does not complete any full arrow lines. That is normal and does not mean absence of those qualities. The arrows are the most speculative part of the system, and we hold them most lightly.';
}

interface Door {
  text: string;
  detail: string;
  href: string;
  highlight: boolean;
}

function contextDoors(counts: Counts): Door[] {
  const doors: Door[] = [];
  const weights = planeWeights(counts);
  const isolated = findIsolated(counts);

  // Isolated corners (highest priority — most actionable).
  for (const iso of isolated) {
    doors.push({
      text: `Your ${iso.digit} is isolated`,
      detail: iso.reading.split('.')[0] + '.',
      href: '/planes/your-grid/',
      highlight: true,
    });
  }

  // Empty planes.
  for (const w of weights) {
    if (w.count === 0) {
      const data = PLANE_DATA[w.plane];
      doors.push({
        text: `Nothing on the ${w.name} plane`,
        detail: data.emptyRow.line.split('.')[0] + '.',
        href: PLANE_PAGE[w.plane],
        highlight: true,
      });
    }
  }

  // Pivot absent.
  if ((counts[5] || 0) === 0) {
    doors.push({
      text: 'Your centre is empty (no 5)',
      detail: 'The pivot that connects every corner is missing from your chart.',
      href: '/planes/the-five/',
      highlight: true,
    });
  }

  // Heavy planes (softer signal).
  const heavy = weights.filter((w) => w.pct >= 50);
  for (const w of heavy) {
    const data = PLANE_DATA[w.plane];
    doors.push({
      text: `Leaning on the ${w.name} plane`,
      detail: data.overweight.split('.')[0] + '.',
      href: PLANE_PAGE[w.plane],
      highlight: false,
    });
  }

  // Always offer compatibility as a bridge.
  doors.push({
    text: 'See how another person overlays your grid',
    detail: 'The comparative reading, laid over your chart.',
    href: '/compatibility/',
    highlight: false,
  });

  return doors;
}

// ── Component ───────────────────────────────────────────────────────────────

class PlanesPage extends HTMLElement {
  private counts: Counts = {};
  private filled = false;
  private tab: 'planes' | 'pivot' | 'arrows' = 'planes';
  private dateLabel = '';

  connectedCallback() {
    this.renderEmpty();
  }

  private renderEmpty() {
    this.innerHTML = `
      <div class="pp-form-wrap">
        <form class="pp-form" novalidate>
          <div class="pp-fields">
            <label class="pp-field pp-mo"><span>Month</span><select name="m" aria-label="Birth month">${MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('')}</select></label>
            <label class="pp-field pp-dy"><span>Day</span><input name="d" inputmode="numeric" placeholder="7" aria-label="Birth day" /></label>
            <label class="pp-field pp-yr"><span>Year</span><input name="y" inputmode="numeric" placeholder="1968" aria-label="Birth year" /></label>
            <button type="submit" class="pp-go">Read my grid</button>
          </div>
        </form>
      </div>`;

    const form = this.querySelector('.pp-form') as HTMLFormElement;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const m = Number(data.get('m')), d = Number(data.get('d')), y = Number(data.get('y'));
      if (!d || !y || d < 1 || d > 31 || y < 1000) return;
      this.counts = parse(m, d, y).counts;
      this.dateLabel = `${MONTHS[m - 1]} ${d}, ${y}`;
      this.filled = true;
      this.tab = 'planes';
      this.renderFilled();
    });
  }

  private renderFilled() {
    const summary = summarise(this.counts);
    const doors = contextDoors(this.counts);

    this.innerHTML = `
      <div class="pp-bar">
        <span class="pp-bar-label">Reading for <b>${this.esc(this.dateLabel)}</b></span>
        <button class="pp-bar-edit" type="button">Change date</button>
      </div>

      <div class="pp-reading">
        <div class="pp-grid-wrap">
          ${this.gridHTML('plain')}
          <p class="pp-summary">${summary}</p>
        </div>
      </div>

      <div class="pp-explain">
        <p class="pp-explain-h">What you are looking at</p>
        <p class="pp-explain-sub">The three ideas behind every reading on this site, shown on your grid.</p>
        <div class="pp-tabs" role="tablist">
          <button class="pp-tab ${this.tab === 'planes' ? 'is-on' : ''}" data-t="planes" role="tab">Your planes</button>
          <button class="pp-tab ${this.tab === 'pivot' ? 'is-on' : ''}" data-t="pivot" role="tab">The pivot 5</button>
          <button class="pp-tab ${this.tab === 'arrows' ? 'is-on' : ''}" data-t="arrows" role="tab">Your arrows</button>
        </div>
        <div class="pp-tab-grid">
          ${this.gridHTML(this.tab)}
        </div>
        <p class="pp-cap">${contextCaption(this.tab, this.counts)}</p>
      </div>

      <div class="pp-doors">
        <p class="pp-doors-h">What stands out in your chart</p>
        <div class="pp-doorlist">
          ${doors.map((d) => `<a class="pp-door${d.highlight ? ' pp-door-hl' : ''}" href="${d.href}"><span class="pp-door-text">${d.text}</span><span class="pp-door-detail">${d.detail}</span></a>`).join('')}
        </div>
      </div>

      <div class="pp-full-link">
        <a href="/planes/your-grid/">Open the full interactive grid</a>
        <span>Add a name, a second person, or tap any cell to inspect it.</span>
      </div>`;

    this.bind();
  }

  private gridHTML(mode: 'plain' | 'planes' | 'pivot' | 'arrows'): string {
    const c = this.counts;
    const has5 = (c[5] || 0) > 0;
    return `<div class="pp-grid" role="img" aria-label="Your birth chart grid">${LAYOUT.map(
      (row) =>
        `<div class="pp-row">${row
          .map((n) => {
            const present = (c[n] || 0) > 0;
            const plane = PLANE_OF[n];
            const count = c[n] || 0;
            let cls = present ? 'pp-cell pp-on' : 'pp-cell pp-empty';
            let style = '';

            if (mode === 'plain' || mode === 'planes') {
              if (present) {
                cls += ` pp-p-${plane}`;
                if (mode === 'planes') style = `color:${PLANE_COL[plane]}`;
              }
            } else if (mode === 'pivot') {
              if (n === 5 && present) cls += ' pp-pivot-on';
              else if ([1, 3, 7, 9].includes(n) && present && !has5) cls += ' pp-corner-loose';
              else if (present) cls += ` pp-p-${plane}`;
            } else if (mode === 'arrows') {
              const onAnyComplete = ARROW_LINES.some(
                (l) => l.n.includes(n) && l.n.every((nn) => (c[nn] || 0) > 0),
              );
              if (onAnyComplete && present) cls += ' pp-arrow-on';
              else cls += present ? ' pp-arrow-dim' : '';
            }

            const badge = count > 1 ? `<sub class="pp-count">${count}</sub>` : '';
            return `<div class="${cls}"${style ? ` style="${style}"` : ''}>${n}${badge}</div>`;
          })
          .join('')}</div>`,
    ).join('')}</div>`;
  }

  private bind() {
    this.querySelector('.pp-bar-edit')?.addEventListener('click', () => {
      this.filled = false;
      this.renderEmpty();
    });

    this.querySelectorAll('.pp-tab').forEach((el) => {
      el.addEventListener('click', () => {
        this.tab = (el as HTMLElement).dataset.t as 'planes' | 'pivot' | 'arrows';
        this.querySelectorAll('.pp-tab').forEach((t) => {
          t.classList.toggle('is-on', t === el);
          t.setAttribute('aria-selected', String(t === el));
        });
        const gridWrap = this.querySelector('.pp-tab-grid') as HTMLElement;
        gridWrap.innerHTML = this.gridHTML(this.tab);
        (this.querySelector('.pp-cap') as HTMLElement).textContent = contextCaption(this.tab, this.counts);
      });
    });
  }

  private esc(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
  }
}

customElements.define('planes-page', PlanesPage);
