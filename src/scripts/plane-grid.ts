/**
 * plane-grid.ts: the 3x3 Pythagorean grid, redesigned for first-timers.
 *
 * What changed from the previous version:
 *  - Row labels are HORIZONTAL, not rotated. Readability over compactness.
 *  - Intensity uses a small "x2" label rather than tiny dots. Legible at arm's length.
 *  - Arrow lines are drawn with enough weight to read as the focal pattern.
 *  - The grid is slightly wider to accommodate horizontal labels.
 *  - Master badges sit in the top-right corner of the reduced cell.
 */

import { arrows as computeArrows, type Counts, type ArrowFinding } from '../lib/numerology/planes';

const GRID = [
  [3, 6, 9], // Mind row
  [2, 5, 8], // Soul row
  [1, 4, 7], // Physical row
];

const ROWS = [
  { plane: 'mind', label: 'Mind', cssStroke: '--plane-mind', cssFill: '--mind-bg', cssTx: '--mind-tx' },
  { plane: 'soul', label: 'Soul', cssStroke: '--plane-soul', cssFill: '--soul-bg', cssTx: '--soul-tx' },
  { plane: 'phys', label: 'Physical', cssStroke: '--plane-physical', cssFill: '--phys-bg', cssTx: '--phys-tx' },
] as const;

/** Read a CSS custom property from :root at call time, so the grid matches the active theme. */
function token(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

/** Resolved row colors for the current theme. */
function resolveRow(row: (typeof ROWS)[number]) {
  const fb: Record<string, string> = {
    '--plane-mind': '#6d6491', '--mind-bg': '#f6f5f9', '--mind-tx': '#4a4266',
    '--plane-soul': '#5b8c7e', '--soul-bg': '#f4f8f6', '--soul-tx': '#3d6155',
    '--plane-physical': '#4a7a8c', '--phys-bg': '#f4f8f9', '--phys-tx': '#2f5361',
  };
  return {
    plane: row.plane,
    label: row.label,
    stroke: token(row.cssStroke, fb[row.cssStroke]),
    fill: token(row.cssFill, fb[row.cssFill]),
    tx: token(row.cssTx, fb[row.cssTx]),
  };
}

const CELL = 76;
const GAP = 10;
const LABEL_W = 68; // horizontal label column
const X0 = LABEL_W + 8;
const Y0 = 10;
const ARROW_COLOR_FALLBACK = '#7c5a86'; /* plum accent */

const NS = 'http://www.w3.org/2000/svg';
function svgEl(tag: string, attrs: Record<string, string | number>): SVGElement {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  return e;
}

const cellX = (col: number) => X0 + col * (CELL + GAP);
const cellY = (row: number) => Y0 + row * (CELL + GAP);
const cellCenter = (n: number): [number, number] => {
  for (let r = 0; r < 3; r++) {
    const c = GRID[r].indexOf(n);
    if (c >= 0) return [cellX(c) + CELL / 2, cellY(r) + CELL / 2];
  }
  return [0, 0];
};

export interface GridResult {
  svg: SVGSVGElement;
  presentArrows: ArrowFinding[];
  animate: (stepMs: number) => Promise<void>;
  highlightArrow: (label: string | null) => void;
}

export function buildPlaneGrid(
  counts: Counts,
  opts: {
    instant?: boolean;
    masters?: { value: number; cell: number }[];
    onArrowTap?: (label: string) => void;
  } = {}
): GridResult {
  const masters = opts.masters ?? [];
  const width = cellX(2) + CELL + 12;
  const height = cellY(2) + CELL + 12;

  // Resolve theme colors once (light/dark aware).
  const rows = ROWS.map(resolveRow);
  const ARROW_COLOR = token('--accent', ARROW_COLOR_FALLBACK);

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    width: '100%',
    role: 'img',
    'aria-label': 'Your birth-date digits on the Pythagorean plane grid.',
    class: 'plane-grid-svg',
  }) as SVGSVGElement;

  const allArrows = computeArrows(counts);
  const present = allArrows.filter((a) => a.kind === 'present');
  const arrowEls: { el: SVGLineElement; label: string }[] = [];

  // Horizontal row labels.
  rows.forEach((row, r) => {
    const midY = cellY(r) + CELL / 2;
    const lab = svgEl('text', {
      x: LABEL_W, y: midY,
      'text-anchor': 'end', 'dominant-baseline': 'central',
      'font-size': 13, 'font-weight': 500,
      'font-family': 'Inter, system-ui, sans-serif',
      fill: row.tx,
    });
    lab.textContent = row.label;
    svg.appendChild(lab);
  });

  const fills: { digit: SVGTextElement; extras: SVGElement[] }[] = [];

  // --- LAYER 0: complete lines, drawn BEHIND the cells so they show in the
  // gaps and never strike through a digit (reader testing, Phase 2). ---
  for (const a of present) {
    const [x1, y1] = cellCenter(a.line[0]);
    const [x2, y2] = cellCenter(a.line[2]);
    const line = svgEl('line', {
      x1, y1, x2, y2,
      stroke: ARROW_COLOR, 'stroke-width': 7, 'stroke-linecap': 'round',
      opacity: opts.instant ? 0.85 : 0,
      class: 'pg-arrow', 'data-arrow': a.label, style: 'cursor:pointer',
    }) as SVGLineElement;
    if (opts.onArrowTap) line.addEventListener('click', () => opts.onArrowTap!(a.label));
    svg.appendChild(line);
    arrowEls.push({ el: line, label: a.label });
  }

  // --- LAYER 1: cell background rects (opaque, over the lines). ---
  // Three states: a real digit present (solid plane fill), a master placed but
  // no real digit (dashed outline, no fill, it does NOT count toward arrows),
  // or empty (faint). Keeping master-only cells visually distinct means the
  // absence of an arrow through them reads correctly rather than as a bug.
  rows.forEach((row, r) => {
    GRID[r].forEach((num, c) => {
      const x = cellX(c);
      const y = cellY(r);
      const cnt = counts[num] || 0;
      const master = masters.find((m) => m.cell === num);
      const hasDigit = cnt > 0;
      const masterOnly = !hasDigit && !!master;

      const attrs: Record<string, string | number> = {
        x, y, width: CELL, height: CELL, rx: 8,
      };
      if (hasDigit) {
        attrs.fill = row.fill;
        attrs.stroke = row.stroke;
        attrs['stroke-width'] = 1;
      } else if (masterOnly) {
        attrs.fill = 'var(--cell-empty)';
        attrs.stroke = row.stroke;
        attrs['stroke-width'] = 1;
        attrs['stroke-dasharray'] = '4 3';
        attrs.opacity = 0.7;
      } else {
        attrs.fill = 'var(--cell-empty)';
        attrs.stroke = 'var(--cell-empty-border)';
        attrs['stroke-width'] = 0.5;
      }
      svg.appendChild(svgEl('rect', attrs));
    });
  });

  // --- LAYER 3: digits, intensity labels, master badges, ghost numbers (on top of everything). ---
  rows.forEach((row, r) => {
    GRID[r].forEach((num, c) => {
      const x = cellX(c);
      const y = cellY(r);
      const cnt = counts[num] || 0;
      const master = masters.find((m) => m.cell === num);
      const filled = cnt > 0 || !!master;

      if (filled) {
        const cx = x + CELL / 2;
        const extras: SVGElement[] = [];
        const masterOnly = cnt === 0 && !!master;

        // The digit itself. A master-only cell shows a muted digit (the number
        // isn't really in the chart, a master was placed here), so it reads as
        // distinct from a genuinely lit cell.
        const digit = svgEl('text', {
          x: cx, y: y + CELL / 2 - (cnt > 1 ? 6 : 0),
          'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-family': 'Fraunces, Georgia, serif', 'font-size': 28,
          fill: masterOnly ? 'var(--text-muted)' : row.tx, class: 'pg-digit',
          opacity: opts.instant ? (masterOnly ? 0.55 : 1) : 0,
          'data-master-only': masterOnly ? '1' : '0',
        }) as SVGTextElement;
        digit.textContent = String(num);
        svg.appendChild(digit);

        // Intensity: "x2", "x3", "x4", legible at any size.
        if (cnt >= 2) {
          const badge = svgEl('text', {
            x: cx, y: y + CELL - 14,
            'text-anchor': 'middle', 'dominant-baseline': 'central',
            'font-size': 12, 'font-weight': 500,
            'font-family': 'Inter, system-ui, sans-serif',
            fill: row.stroke, class: 'pg-count',
            opacity: opts.instant ? 1 : 0,
          });
          badge.textContent = `×${cnt}`;
          svg.appendChild(badge);
          extras.push(badge);
        }

        // Master badge (top-right pill).
        if (master) {
          const g = svgEl('g', { class: 'pg-badge', opacity: opts.instant ? 1 : 0 });
          g.appendChild(
            svgEl('rect', {
              x: x + CELL - 30, y: y + 5, width: 26, height: 16, rx: 8,
              fill: row.stroke,
            })
          );
          const bt = svgEl('text', {
            x: x + CELL - 17, y: y + 13,
            'text-anchor': 'middle', 'dominant-baseline': 'central',
            'font-size': 10, 'font-weight': 500,
            'font-family': 'Inter, system-ui, sans-serif', fill: '#fff',
          });
          bt.textContent = String(master.value);
          g.appendChild(bt);
          svg.appendChild(g);
          extras.push(g);
        }

        fills.push({ digit, extras });
      } else {
        const ghost = svgEl('text', {
          x: x + CELL / 2, y: y + CELL / 2,
          'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-family': 'Fraunces, Georgia, serif', 'font-size': 20,
          fill: 'var(--text-muted)', opacity: 0.25,
        });
        ghost.textContent = String(num);
        svg.appendChild(ghost);
      }
    });
  });

  async function animate(stepMs: number) {
    for (const f of fills) {
      const masterOnly = f.digit.getAttribute('data-master-only') === '1';
      f.digit.style.transition = 'opacity 0.26s ease';
      f.digit.style.opacity = masterOnly ? '0.55' : '1';
      f.extras.forEach((e) => {
        (e as unknown as HTMLElement).style.transition = 'opacity 0.26s ease 0.08s';
        (e as unknown as HTMLElement).style.opacity = '1';
      });
      await new Promise<void>((r) => setTimeout(r, stepMs));
    }
    for (const a of arrowEls) {
      // A grid that was replaced mid-animation is no longer rendered; skip the
      // measurement rather than throw.
      let len = 200;
      try { len = (a.el as SVGGeometryElement).getTotalLength?.() ?? 200; } catch { len = 200; }
      a.el.style.strokeDasharray = String(len);
      a.el.style.strokeDashoffset = String(len);
      a.el.style.opacity = '0.8';
      void (a.el as unknown as HTMLElement).getBoundingClientRect();
      a.el.style.transition = 'stroke-dashoffset 0.5s ease';
      a.el.style.strokeDashoffset = '0';
      await new Promise<void>((r) => setTimeout(r, 200));
    }
  }

  function highlightArrow(label: string | null) {
    for (const a of arrowEls) {
      const on = a.label === label;
      a.el.setAttribute('stroke-width', on ? '7' : '5');
      a.el.setAttribute('opacity', label == null ? '0.8' : on ? '1' : '0.3');
    }
  }

  return { svg, presentArrows: present, animate, highlightArrow };
}
