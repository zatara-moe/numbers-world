/**
 * plane-grid-core.ts: the single 3x3 grid renderer for the whole site.
 *
 * Every tool that shows a Pythagorean grid (calculator, planes, your-grid,
 * compatibility, blueprint) calls buildPlaneGrid instead of hand-rolling its
 * own cells. One cell design, one state language, one keyword source, one arrow
 * overlay. Changing the grid look is now one file, not five.
 *
 * Two orthogonal axes, kept separate on purpose so they never collide:
 *   - CHART state: which numbers are present (counts), plus optional overlay
 *     counts (a name, a partner) a host tool supplies. The grid does not compute
 *     these; the host owns its own chart logic and passes counts in.
 *   - DISPLAY mode: how the present chart is shown. 'numbers' | 'keywords' |
 *     'arrows'. One active at a time. This is the layered reveal.
 *
 * Cell design (locked standard):
 *   - Source Serif 4 numeral, sized with clamp() so it scales with the cell
 *   - lit cells carry a soft plane tint, no border
 *   - a superscript count appears only when a number is present more than once
 *   - empty cells recede to a faint solid outline
 *   - aspect-ratio:1 fluid squares, no fixed pixel sizes
 *
 * Keywords come from MEANINGS (authored, sourced). Arrow lines come from the
 * planes engine. Nothing here invents content.
 *
 * Framework-free. Returns a small controller so hosts can drive it.
 */

import { MEANINGS } from '../data/meanings';
import { PLANE_OF, PLANE_NAME, type Plane } from '../lib/numerology/planes';

export type DisplayMode = 'numbers' | 'keywords' | 'arrows';

/** Canonical layout, Mind row on top. */
const LAYOUT: number[][] = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
];

/** Lines through the grid, mirroring the planes engine's arrow set.
 *  present label when all three are filled; absent label when all three empty. */
const LINES: { cells: number[]; present: string; absent: string }[] = [
  { cells: [3, 6, 9], present: 'Intellect', absent: 'Practicality' },
  { cells: [2, 5, 8], present: 'Emotional balance', absent: 'Sensitivity gap' },
  { cells: [1, 4, 7], present: 'The physical', absent: 'Wandering focus' },
  { cells: [3, 2, 1], present: 'Planner', absent: 'Poor memory' },
  { cells: [6, 5, 4], present: 'Will', absent: 'Frustration' },
  { cells: [9, 8, 7], present: 'Activity', absent: 'Hesitancy' },
  { cells: [1, 5, 9], present: 'Determination', absent: 'Hesitancy' },
  { cells: [3, 5, 7], present: 'Spirituality', absent: 'Scepticism' },
];

export interface CellData {
  /** Times this number appears in the birth chart. */
  count: number;
  /** Optional overlay contribution (a name, a partner) the host supplies. */
  overlay?: number;
  /** True if the host flags this as an isolated number. */
  isolated?: boolean;
}

export interface PlaneGridOptions {
  /** Present counts, 1..9. Missing keys read as 0. */
  counts: Record<number, number>;
  /** Optional per-number overlay counts (name/partner), rendered as a badge. */
  overlay?: Record<number, number>;
  /** Which numbers the host considers isolated (drawn with an accent ring). */
  isolated?: number[];
  /** Show the Mind/Soul/Physical row labels. Default true. */
  showLabels?: boolean;
  /** Show the numbers / keywords / arrows mode switch. Default true. */
  showModes?: boolean;
  /** Allow tapping a lit cell to select it. Default true. */
  interactive?: boolean;
  /** Starting display mode. Default 'numbers'. */
  mode?: DisplayMode;
  /** Called when a lit cell is tapped (interactive only). */
  onSelect?: (n: number) => void;
  /** Called when an empty cell is tapped. Enables your-grid's fill-on-tap.
   *  When omitted, empty cells are inert. */
  onEmptyTap?: (n: number) => void;
  /** Overlay label for the badge, e.g. 'name' or 'pair'. */
  overlayKind?: string;
}

export interface PlaneGridController {
  /** The root element to append. */
  el: HTMLElement;
  /** Switch display mode programmatically. */
  setMode: (mode: DisplayMode) => void;
  /** Replace the chart data and re-render cells in place. */
  setCounts: (counts: Record<number, number>, overlay?: Record<number, number>) => void;
  /** Mark a cell selected (adds the selected ring). */
  select: (n: number | null) => void;
  /** Current display mode. */
  getMode: () => DisplayMode;
}

const PLANE_CLASS: Record<Plane, string> = {
  phys: 'phys',
  soul: 'soul',
  mind: 'mind',
};

/** Build one grid. Returns a controller the host drives. */
export function buildPlaneGrid(opts: PlaneGridOptions): PlaneGridController {
  const showLabels = opts.showLabels ?? true;
  const showModes = opts.showModes ?? true;
  const interactive = opts.interactive ?? true;
  let mode: DisplayMode = opts.mode ?? 'numbers';
  let counts = { ...opts.counts };
  let overlay = { ...(opts.overlay ?? {}) };
  let isolated = new Set(opts.isolated ?? []);
  let selected: number | null = null;

  const root = document.createElement('div');
  root.className = 'pg-root';

  // Mode switch
  let modeBar: HTMLDivElement | null = null;
  if (showModes) {
    modeBar = document.createElement('div');
    modeBar.className = 'pg-modes';
    modeBar.setAttribute('role', 'tablist');
    (['numbers', 'keywords', 'arrows'] as DisplayMode[]).forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pg-mode' + (m === mode ? ' is-on' : '');
      b.dataset.mode = m;
      b.setAttribute('role', 'tab');
      b.textContent = m === 'numbers' ? 'Numbers' : m === 'keywords' ? 'Keywords' : 'Arrows';
      b.addEventListener('click', () => setMode(m));
      modeBar!.appendChild(b);
    });
    root.appendChild(modeBar);
  }

  // Grid stage (cells + arrow overlay share this positioned box)
  const stage = document.createElement('div');
  stage.className = 'pg-stage';

  const gridEl = document.createElement('div');
  gridEl.className = 'pg-grid' + (showLabels ? ' pg-has-labels' : '');
  gridEl.setAttribute('role', 'grid');
  gridEl.setAttribute('aria-label', 'Pythagorean birth chart grid');

  const arrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  arrowSvg.setAttribute('class', 'pg-arrows');
  arrowSvg.setAttribute('viewBox', '0 0 300 300');
  arrowSvg.setAttribute('preserveAspectRatio', 'none');
  arrowSvg.setAttribute('aria-hidden', 'true');

  stage.append(gridEl, arrowSvg);
  root.appendChild(stage);

  applyModeClass();
  renderCells();
  renderArrows();

  function applyModeClass() {
    gridEl.classList.toggle('show-kw', mode === 'keywords');
    gridEl.classList.toggle('show-arw', mode === 'arrows');
    arrowSvg.classList.toggle('is-on', mode === 'arrows');
    if (modeBar) {
      modeBar.querySelectorAll('.pg-mode').forEach((b) => {
        b.classList.toggle('is-on', (b as HTMLElement).dataset.mode === mode);
      });
    }
  }

  function renderCells() {
    gridEl.innerHTML = '';
    LAYOUT.forEach((row, ri) => {
      if (showLabels) {
        const plane = PLANE_OF[row[0]];
        const lab = document.createElement('div');
        lab.className = `pg-rowlab pg-lab-${PLANE_CLASS[plane]}`;
        lab.innerHTML = `<span>${PLANE_NAME[plane]}</span>`;
        gridEl.appendChild(lab);
      }
      row.forEach((n) => gridEl.appendChild(buildCell(n)));
      void ri;
    });
  }

  function buildCell(n: number): HTMLElement {
    const count = counts[n] || 0;
    const ov = overlay[n] || 0;
    const present = count > 0;
    const plane = PLANE_OF[n];
    const meaning = MEANINGS[n];

    const clickable = interactive && (present || !!opts.onEmptyTap);
    const cell = document.createElement(clickable ? 'button' : 'div');
    cell.className = 'pg-cell pg-p-' + PLANE_CLASS[plane];
    cell.dataset.n = String(n);
    cell.setAttribute('role', 'gridcell');
    if (cell instanceof HTMLButtonElement) cell.type = 'button';

    if (present) {
      cell.classList.add('pg-on');
      if (count > 1) cell.classList.add('pg-hot');
    } else {
      cell.classList.add('pg-empty');
    }
    if (isolated.has(n)) cell.classList.add('pg-iso');
    if (selected === n) cell.classList.add('pg-sel');
    if (ov > 0 && !present) cell.classList.add('pg-ov-fill');

    const v = document.createElement('span');
    v.className = 'pg-v';
    v.textContent = String(n);
    cell.appendChild(v);

    if (count > 1) {
      const ct = document.createElement('span');
      ct.className = 'pg-count';
      ct.textContent = String(count);
      cell.appendChild(ct);
    }

    if (ov > 0) {
      const ob = document.createElement('span');
      ob.className = 'pg-ov-badge' + (opts.overlayKind ? ' pg-ov-' + opts.overlayKind : '');
      ob.textContent = '+' + ov;
      cell.appendChild(ob);
    }

    const kw = document.createElement('span');
    kw.className = 'pg-kw';
    kw.textContent = meaning ? meaning.keyword : '';
    cell.appendChild(kw);

    if (interactive && present) {
      cell.addEventListener('click', () => {
        select(n);
        opts.onSelect?.(n);
      });
    } else if (interactive && !present && opts.onEmptyTap) {
      // Empty cells become tappable only when the host opts in (your-grid solo).
      cell.classList.add('pg-tappable');
      if (!(cell instanceof HTMLButtonElement)) cell.setAttribute('tabindex', '0');
      const fill = () => opts.onEmptyTap!(n);
      cell.addEventListener('click', fill);
      cell.addEventListener('keydown', (e) => {
        const k = (e as KeyboardEvent).key;
        if (k === 'Enter' || k === ' ') { e.preventDefault(); fill(); }
      });
    }
    return cell;
  }

  /** Arrow overlay: draw a faint line for every line whose cells are all present.
   *  Partial and absent lines are not drawn (they would be noise); the host can
   *  surface those in its own reading text.
   *
   *  Endpoints are measured from the real rendered cell positions, so the label
   *  column (which shifts cells right) never misaligns the overlay. Measurement
   *  is deferred to the next frame because the grid must be laid out first. */
  function renderArrows() {
    arrowSvg.innerHTML = '';
    requestAnimationFrame(() => {
      const stageBox = stage.getBoundingClientRect();
      if (!stageBox.width) return;
      // Match SVG user space to the stage pixel box so 1 unit = 1px.
      arrowSvg.setAttribute('viewBox', `0 0 ${stageBox.width} ${stageBox.height}`);

      const centre = (n: number): [number, number] | null => {
        const el = gridEl.querySelector(`.pg-cell[data-n="${n}"]`) as HTMLElement | null;
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return [b.left - stageBox.left + b.width / 2, b.top - stageBox.top + b.height / 2];
      };

      LINES.forEach((line) => {
        const allPresent = line.cells.every((c) => (counts[c] || 0) > 0);
        if (!allPresent) return;
        const a = centre(line.cells[0]);
        const z = centre(line.cells[line.cells.length - 1]);
        if (!a || !z) return;
        const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        ln.setAttribute('x1', String(a[0]));
        ln.setAttribute('y1', String(a[1]));
        ln.setAttribute('x2', String(z[0]));
        ln.setAttribute('y2', String(z[1]));
        ln.setAttribute('class', 'pg-aline' + (mode === 'arrows' ? ' draw' : ''));
        arrowSvg.appendChild(ln);
      });
    });
  }

  // ── controller ────────────────────────────────────────────────────────────
  function setMode(m: DisplayMode) {
    if (m === mode) return;
    mode = m;
    applyModeClass();
    if (m === 'arrows') animateArrows();
  }

  function animateArrows() {
    arrowSvg.querySelectorAll('.pg-aline').forEach((l) => {
      const el = l as SVGLineElement;
      el.classList.remove('draw');
      // force reflow so the animation restarts
      void el.getBoundingClientRect();
      el.classList.add('draw');
    });
  }

  function setCounts(next: Record<number, number>, nextOverlay?: Record<number, number>) {
    counts = { ...next };
    overlay = { ...(nextOverlay ?? {}) };
    selected = null;
    renderCells();
    renderArrows();
    if (mode === 'arrows') animateArrows();
  }

  function select(n: number | null) {
    selected = n;
    gridEl.querySelectorAll('.pg-cell').forEach((c) => {
      c.classList.toggle('pg-sel', (c as HTMLElement).dataset.n === String(n));
    });
  }

  return { el: root, setMode, setCounts, select, getMode: () => mode };
}

/** Look up the sourced detail for a number, for a host's detail panel. */
export function cellDetail(n: number) {
  const m = MEANINGS[n];
  const plane = PLANE_OF[n];
  return {
    number: n,
    plane,
    planeName: PLANE_NAME[plane],
    title: m?.title ?? '',
    keyword: m?.keyword ?? '',
    plain: m?.plain ?? '',
    teaches: m?.teaches ?? '',
    watch: m?.watch ?? '',
  };
}
