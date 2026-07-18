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
import { setStoredDate } from './presence-store';
import { getStoredDate, onPresenceChange } from './presence-prefill';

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
      return `Your numbers land on ${3 - emptyPlanes.length} of 3 rows. Nothing on ${emptyPlanes.map((p) => p.name).join(' or ')}, which is where you grow.`;
    }
    return `You cover all three rows, leaning toward ${heavy.name} (${heavy.note}).`;
  }
  if (tab === 'pivot') {
    const has5 = (counts[5] || 0) > 0;
    return has5
      ? 'Your 5 is present. The centre holds and every corner stays connected.'
      : 'Your centre is empty. Corner numbers can get cut off from the rest.';
  }
  // arrows
  const complete = ARROW_LINES.filter((l) => l.n.every((n) => counts[n] > 0));
  if (complete.length) {
    return `You complete ${complete.length} full ${complete.length === 1 ? 'line' : 'lines'}: ${complete.map((l) => l.s).join(', ')}. Read as natural strengths.`;
  }
  return 'No full lines completed. Normal. Names where you build, not what you lack.';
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

  // Isolated corners (highest priority, most actionable).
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
    const stored = getStoredDate();
    if (stored) {
      this.counts = parse(stored.month, stored.day, stored.year).counts;
      this.dateLabel = `${MONTHS[stored.month - 1]} ${stored.day}, ${stored.year}`;
      this.filled = true;
      this.tab = 'planes';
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
      }
    });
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
      setStoredDate(m, d, y);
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
        <div class="pp-tabs" role="tablist">
          <button class="pp-tab ${this.tab === 'planes' ? 'is-on' : ''}" data-t="planes" role="tab">Your planes</button>
          <button class="pp-tab ${this.tab === 'pivot' ? 'is-on' : ''}" data-t="pivot" role="tab">The pivot</button>
          <button class="pp-tab ${this.tab === 'arrows' ? 'is-on' : ''}" data-t="arrows" role="tab">Arrows</button>
        </div>
        <div class="pp-grid-wrap">
          <div class="pp-stage">
            <div class="pp-grid-slot">
              ${this.gridHTML(this.tab)}
            </div>
            <svg class="pp-arrows" aria-hidden="true"></svg>
          </div>
          <p class="pp-summary">${summary}</p>
          <p class="pp-cap">${contextCaption(this.tab, this.counts)}</p>
          <div class="pp-legend" ${this.tab !== 'arrows' ? 'hidden' : ''}>
            <span><span class="pp-legend-line pp-legend-complete"></span> Complete</span>
            <span><span class="pp-legend-line pp-legend-incomplete"></span> Incomplete</span>
          </div>
        </div>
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
    if (this.tab === 'arrows') this.drawArrows();
  }

  private gridHTML(mode: 'plain' | 'planes' | 'pivot' | 'arrows'): string {
    const c = this.counts;
    const has5 = (c[5] || 0) > 0;
    const ROW_LABELS: Record<number, { label: string; plane: Plane }> = {
      0: { label: 'Mind', plane: 'mind' },
      1: { label: 'Soul', plane: 'soul' },
      2: { label: 'Body', plane: 'phys' },
    };
    return `<div class="pp-grid" role="img" aria-label="Your birth chart grid">${LAYOUT.map(
      (row, ri) => {
        const { label, plane: rowPlane } = ROW_LABELS[ri];
        const labelHTML = `<div class="pp-label pp-label-${rowPlane}">${label}</div>`;
        const cellsHTML = row
          .map((n) => {
            const present = (c[n] || 0) > 0;
            const plane = PLANE_OF[n];
            const count = c[n] || 0;
            let cls = present ? 'pp-cell pp-on' : 'pp-cell pp-empty';

            if (mode === 'plain' || mode === 'planes') {
              if (present) cls += ` pp-p-${plane}`;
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

            const badge = count > 1 ? `<sub class="pp-count">\u00d7${count}</sub>` : '';
            return `<div class="${cls}" data-n="${n}">${n}${badge}</div>`;
          })
          .join('');
        return labelHTML + cellsHTML;
      },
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
        const gridSlot = this.querySelector('.pp-grid-slot') as HTMLElement;
        gridSlot.innerHTML = this.gridHTML(this.tab);
        (this.querySelector('.pp-cap') as HTMLElement).textContent = contextCaption(this.tab, this.counts);

        const svg = this.querySelector('.pp-arrows') as SVGElement;
        const legend = this.querySelector('.pp-legend') as HTMLElement;
        if (this.tab === 'arrows') {
          this.drawArrows();
          legend.hidden = false;
        } else {
          svg.innerHTML = '';
          svg.style.display = 'none';
          legend.hidden = true;
        }
      });
    });
  }

  private drawArrows() {
    const svg = this.querySelector('.pp-arrows') as SVGElement;
    const stage = this.querySelector('.pp-stage') as HTMLElement;
    if (!svg || !stage) return;

    svg.innerHTML = '';
    svg.style.display = 'block';
    const stageRect = stage.getBoundingClientRect();
    svg.setAttribute('width', String(stage.offsetWidth));
    svg.setAttribute('height', String(stage.offsetHeight));

    const cells = this.querySelectorAll('.pp-cell[data-n]');
    const cellMap = new Map<number, HTMLElement>();
    cells.forEach((c) => cellMap.set(Number((c as HTMLElement).dataset.n), c as HTMLElement));

    for (const line of ARROW_LINES) {
      const first = cellMap.get(line.n[0]);
      const last = cellMap.get(line.n[line.n.length - 1]);
      if (!first || !last) continue;

      const r1 = first.getBoundingClientRect();
      const r2 = last.getBoundingClientRect();
      const x1 = r1.left - stageRect.left + r1.width / 2;
      const y1 = r1.top - stageRect.top + r1.height / 2;
      const x2 = r2.left - stageRect.left + r2.width / 2;
      const y2 = r2.top - stageRect.top + r2.height / 2;

      const complete = line.n.every((nn) => (this.counts[nn] || 0) > 0);
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      el.setAttribute('x1', String(x1));
      el.setAttribute('y1', String(y1));
      el.setAttribute('x2', String(x2));
      el.setAttribute('y2', String(y2));
      el.setAttribute('class', complete ? 'pp-arrow-complete' : 'pp-arrow-incomplete');
      svg.appendChild(el);
    }
  }

  private esc(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
  }
}

customElements.define('planes-page', PlanesPage);
