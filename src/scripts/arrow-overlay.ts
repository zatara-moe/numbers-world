/**
 * arrow-overlay.ts — progressive-enhancement layer that draws Phillips' arrows
 * as an SVG over the pair overlay grid, and wires click-to-focus interaction.
 *
 * Robustness: trace geometry is computed from ACTUAL rendered cell positions
 * (offsetLeft/Top/Width), never hardcoded, so it survives any viewport or font
 * change and recomputes on resize. If this module never runs (no JS), the static
 * Step A cards remain the reading; nothing here is load-bearing for content.
 */

import { computePairArrows, type ArrowStatus, type PairArrow } from '../lib/numerology/pair-arrows';

// grid cell order matches the rendered overlay: 3 6 9 / 2 5 8 / 1 4 7
const GRID_ORDER = [3, 6, 9, 2, 5, 8, 1, 4, 7];

const STATUS_COLOR: Record<ArrowStatus, string> = {
  partnership: 'var(--accent)',
  shared: 'var(--plane-soul)',
  a: 'var(--plane-physical)',
  b: 'var(--plane-mind)',
  'shared-gap': 'var(--border-strong)',
};

interface Pt { x: number; y: number; }

/** Read the nine cell centers relative to the grid element. */
function measureCenters(grid: HTMLElement): Map<number, Pt> {
  const cells = Array.from(grid.querySelectorAll<HTMLElement>('.cm-ov-cell'));
  const centers = new Map<number, Pt>();
  cells.forEach((cell, i) => {
    const n = GRID_ORDER[i];
    if (n == null) return;
    centers.set(n, {
      x: cell.offsetLeft + cell.offsetWidth / 2,
      y: cell.offsetTop + cell.offsetHeight / 2,
    });
  });
  return centers;
}

/** Build the SVG markup for all arrows, given measured centers. */
function buildSvg(arrows: PairArrow[], centers: Map<number, Pt>, w: number, h: number): string {
  const HEAD = 9; // arrowhead half-size in px

  const parts: string[] = [];
  arrows.forEach((pa) => {
    const [c1, c2, c3] = pa.def.cells;
    const p1 = centers.get(c1), p2 = centers.get(c2), p3 = centers.get(c3);
    if (!p1 || !p2 || !p3) return;
    const color = STATUS_COLOR[pa.status];
    const isGap = pa.status === 'shared-gap';
    const dash = isGap ? 'stroke-dasharray="7 5"' : '';

    // the trace: a polyline through all three centers
    parts.push(
      `<polyline data-arrow="${pa.def.id}" class="cm-arw-trace" points="${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${dash} />`,
    );

    // single arrowhead at the destination (p3), pointing along p2 -> p3.
    // gap arrows have no direction of flow, so no head.
    if (!isGap) {
      const ang = Math.atan2(p3.y - p2.y, p3.x - p2.x);
      const tip = { x: p3.x, y: p3.y };
      const back = HEAD;
      const spread = HEAD * 0.7;
      const bx = tip.x - Math.cos(ang) * back;
      const by = tip.y - Math.sin(ang) * back;
      const lx = bx - Math.sin(ang) * spread, ly = by + Math.cos(ang) * spread;
      const rx = bx + Math.sin(ang) * spread, ry = by - Math.cos(ang) * spread;
      parts.push(
        `<polygon data-arrow="${pa.def.id}" class="cm-arw-head" points="${tip.x},${tip.y} ${lx},${ly} ${rx},${ry}" fill="${color}" />`,
      );
    }
  });

  return `<svg class="cm-arw-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${parts.join('')}</svg>`;
}

/**
 * Enhance a compatibility result: draw the arrow SVG over the overlay grid and
 * wire chip/cell/line clicks to focus. Idempotent and resize-aware.
 */
export function enhanceArrows(root: HTMLElement, gridA: Record<number, number>, gridB: Record<number, number>): void {
  const grid = root.querySelector<HTMLElement>('.cm-overlay');
  const wrap = root.querySelector<HTMLElement>('.cm-overlay-wrap');
  if (!grid || !wrap) return;

  const arrows = computePairArrows(gridA, gridB);
  if (!arrows.length) return;

  // JS is running: switch the section from the static card-wall (the no-JS
  // fallback) into interactive mode. The wrap gets a class the CSS uses to
  // (a) reveal the chips, (b) hide all cards by default, and (c) show the
  // "tap a line" prompt. Clicking a chip or trace then reveals exactly one card.
  const section = root.querySelector<HTMLElement>('.cm-arrows-wrap');
  section?.classList.add('cm-arw-interactive');
  root.querySelector('.cm-arw-chips')?.classList.add('cm-arw-chips-ready');

  // draw / redraw the SVG sized to the grid
  const draw = () => {
    grid.querySelector('.cm-arw-svg')?.remove();
    const centers = measureCenters(grid);
    const svg = buildSvg(arrows, centers, grid.offsetWidth, grid.offsetHeight);
    grid.insertAdjacentHTML('beforeend', svg);
  };
  draw();

  // inject a default "tap a line" prompt shown when nothing is focused
  const cardsWrap = root.querySelector<HTMLElement>('.cm-arw-cards');
  if (cardsWrap && !root.querySelector('.cm-arw-prompt')) {
    const partnership = arrows.filter((a) => a.status === 'partnership').length;
    const gaps = arrows.filter((a) => a.status === 'shared-gap').length;
    const bits: string[] = [`${arrows.length} ${arrows.length === 1 ? 'line' : 'lines'} cross your two charts`];
    if (partnership) bits.push(`${partnership} form only together`);
    if (gaps) bits.push(`${gaps} ${gaps === 1 ? 'is a shared gap' : 'are shared gaps'}`);
    const prompt = document.createElement('p');
    prompt.className = 'cm-arw-prompt';
    prompt.innerHTML = `${bits.join(', ')}. <b>Tap a line above to read it.</b>`;
    cardsWrap.parentElement?.insertBefore(prompt, cardsWrap);
  }

  // focus handling: toggle a class on the wrap, dim non-active elements
  const setFocus = (id: string | null) => {
    section?.classList.toggle('cm-arw-has-focus', !!id);
    wrap.classList.toggle('cm-arw-focused', !!id);
    // SVG elements: read the attribute directly (dataset is unreliable on SVG)
    grid.querySelectorAll('[data-arrow]').forEach((el) => {
      el.classList.toggle('cm-arw-on', el.getAttribute('data-arrow') === id);
    });
    // dim cells not on the active arrow
    const active = id ? arrows.find((a) => a.def.id === id) : null;
    const cellsOn = new Set(active ? active.def.cells : []);
    const cells = Array.from(grid.querySelectorAll<HTMLElement>('.cm-ov-cell'));
    cells.forEach((cell, i) => {
      const n = GRID_ORDER[i];
      cell.classList.toggle('cm-ov-dim', !!id && !cellsOn.has(n));
    });
    // chips + detail panel
    root.querySelectorAll<HTMLElement>('.cm-arw-chip').forEach((ch) => {
      ch.classList.toggle('cm-arw-chip-on', ch.dataset.arrow === id);
    });
    root.querySelectorAll<HTMLElement>('.cm-arw-card').forEach((card) => {
      card.classList.toggle('cm-arw-card-active', card.dataset.arrow === id);
    });
  };

  // wire chips
  root.querySelectorAll<HTMLElement>('.cm-arw-chip').forEach((ch) => {
    ch.addEventListener('click', () => {
      const id = ch.dataset.arrow!;
      setFocus(ch.classList.contains('cm-arw-chip-on') ? null : id);
    });
  });

  // wire SVG lines/heads
  grid.addEventListener('click', (e) => {
    const t = (e.target as Element).closest('[data-arrow]');
    if (t) { setFocus(t.getAttribute('data-arrow')); e.stopPropagation(); }
  });

  // reset on outside click
  document.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('.cm-arrows-wrap') &&
        !(e.target as HTMLElement).closest('.cm-overlay-wrap')) {
      setFocus(null);
    }
  });

  // redraw on resize (debounced)
  let raf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  });
}
