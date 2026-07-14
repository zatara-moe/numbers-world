/**
 * planes.ts — the Pythagorean 3x3 grid, plane weighting, and arrows.
 *
 * Source of truth (Phillips): Physical = 1,4,7 · Soul = 2,5,8 · Mind = 3,6,9.
 * Arrows are the grid's complete lines, framed as modern practitioner tradition
 * (Decoz / Phillips lineage), never as ancient or as capability.
 */

import { base } from './core';

export type Plane = 'phys' | 'soul' | 'mind';

/** Grid position [row, col] for each digit, per the standard Pythagorean layout. */
export const GRID_POS: Record<number, [number, number]> = {
  3: [0, 0], 6: [0, 1], 9: [0, 2],
  2: [1, 0], 5: [1, 1], 8: [1, 2],
  1: [2, 0], 4: [2, 1], 7: [2, 2],
};

export const PLANE_OF: Record<number, Plane> = {
  1: 'phys', 4: 'phys', 7: 'phys',
  2: 'soul', 5: 'soul', 8: 'soul',
  3: 'mind', 6: 'mind', 9: 'mind',
};

export const PLANE_NAME: Record<Plane, string> = {
  phys: 'Physical',
  soul: 'Soul',
  mind: 'Mind',
};

export const PLANE_VERB: Record<Plane, string> = {
  phys: 'doing',
  soul: 'feeling',
  mind: 'thinking',
};

/** Plane of any number, reduced to its single-digit base first. */
export function planeOf(n: number): Plane {
  return PLANE_OF[base(n)];
}

/** The eight arrow lines. `s` = strength when present, `g` = the quality when absent. */
export const ARROW_LINES: { n: [number, number, number]; s: string; g: string }[] = [
  { n: [1, 4, 7], s: 'Practicality', g: 'Frustration' },
  { n: [2, 5, 8], s: 'Emotional balance', g: 'Hypersensitivity' },
  { n: [3, 6, 9], s: 'Intellect', g: 'Poor memory' },
  { n: [1, 2, 3], s: 'The planner', g: 'Scattered focus' },
  { n: [4, 5, 6], s: 'Will', g: 'Frustrated will' },
  { n: [7, 8, 9], s: 'Action', g: 'Inactivity' },
  { n: [1, 5, 9], s: 'Determination', g: 'Hesitancy' },
  { n: [3, 5, 7], s: 'Spirituality', g: 'Scepticism' },
];

export interface Counts {
  [digit: number]: number;
}

/** Tally how many times each 1-9 appears in a digit list. */
export function tally(digits: number[]): Counts {
  const c: Counts = {};
  for (let i = 1; i <= 9; i++) c[i] = 0;
  digits.forEach((d) => {
    if (d >= 1 && d <= 9) c[d]++;
  });
  return c;
}

export interface PlaneWeight {
  plane: Plane;
  name: string;
  note: string;
  count: number;
  pct: number;
}

/** Weight of each plane as a count and percentage of filled cells. */
export function planeWeights(counts: Counts): PlaneWeight[] {
  const groups: { plane: Plane; name: string; note: string; nums: number[] }[] = [
    { plane: 'phys', name: 'Physical', note: 'doing', nums: [1, 4, 7] },
    { plane: 'soul', name: 'Soul', note: 'feeling', nums: [2, 5, 8] },
    { plane: 'mind', name: 'Mind', note: 'thinking', nums: [3, 6, 9] },
  ];
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  return groups.map((g) => {
    const count = g.nums.reduce((a, n) => a + counts[n], 0);
    return {
      plane: g.plane,
      name: g.name,
      note: g.note,
      count,
      pct: Math.round((count / total) * 100),
    };
  });
}

export interface ArrowFinding {
  line: [number, number, number];
  label: string;
  kind: 'present' | 'absent';
}

/** Present arrows (all three cells filled) and absent arrows (all three empty). */
export function arrows(counts: Counts): ArrowFinding[] {
  const out: ArrowFinding[] = [];
  for (const l of ARROW_LINES) {
    if (l.n.every((n) => counts[n] > 0)) {
      out.push({ line: l.n, label: l.s, kind: 'present' });
    } else if (l.n.every((n) => counts[n] === 0)) {
      out.push({ line: l.n, label: l.g, kind: 'absent' });
    }
  }
  return out;
}

/**
 * The arrow lines that pass through a given cell, with their present/absent
 * state for a chart. Used by the cell inspector. A line is 'present' when all
 * three of its cells are filled, 'absent' when all three are empty, and
 * 'partial' otherwise (the cell sits on the line but the line is incomplete).
 */
export function arrowsThrough(
  n: number,
  counts: Counts
): { label: string; kind: 'present' | 'absent' | 'partial' }[] {
  const out: { label: string; kind: 'present' | 'absent' | 'partial' }[] = [];
  for (const l of ARROW_LINES) {
    if (!l.n.includes(n)) continue;
    if (l.n.every((c) => counts[c] > 0)) out.push({ label: l.s, kind: 'present' });
    else if (l.n.every((c) => counts[c] === 0)) out.push({ label: l.g, kind: 'absent' });
    else out.push({ label: l.s, kind: 'partial' });
  }
  return out;
}
