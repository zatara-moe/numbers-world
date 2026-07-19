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
import { buildPlaneGrid, type PlaneGridController } from './plane-grid-core';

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
          <div class="pp-grid-mount"></div>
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

    // Mount the shared grid (read-only tour; planes-page's own tabs drive mode).
    const mount = this.querySelector('.pp-grid-mount') as HTMLElement;
    this.grid = buildPlaneGrid({
      counts: this.counts,
      showLabels: true,
      showModes: false,
      interactive: false,
      mode: this.tab === 'arrows' ? 'arrows' : 'numbers',
    });
    mount.appendChild(this.grid.el);

    this.bind();
  }

  private grid: PlaneGridController | null = null;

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
        (this.querySelector('.pp-cap') as HTMLElement).textContent = contextCaption(this.tab, this.counts);
        // Planes and pivot are number views; arrows switches the overlay on.
        this.grid?.setMode(this.tab === 'arrows' ? 'arrows' : 'numbers');
        const legend = this.querySelector('.pp-legend') as HTMLElement;
        legend.hidden = this.tab !== 'arrows';
      });
    });
  }

  private esc(s: string): string {
    return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
  }
}

customElements.define('planes-page', PlanesPage);
