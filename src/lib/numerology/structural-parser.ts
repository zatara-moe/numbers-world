/**
 * structural-parser.ts — reads the STRUCTURE of a date's digits, not just their sum.
 *
 * The brief's differentiator: repetition, palindromes, plane concentration, and
 * absent planes are meaningful in themselves. Digit-sum is the final, thinnest layer.
 *
 * parse(m,d,y) => { digits, structure[], lifePath, dayNum, plane, signature }
 * where structure[] flags repetition | palindrome | plane_concentration | absent_plane.
 */

import { allDigits, reduce, base } from './core';
import { tally, planeWeights, planeOf, PLANE_NAME, type Plane, type Counts } from './planes';

export type StructureKind =
  | 'repetition'
  | 'palindrome'
  | 'plane_concentration'
  | 'absent_plane';

export interface StructureFlag {
  kind: StructureKind;
  detail: string;
  /** The digits or plane involved, for UI highlighting. */
  focus: number[] | Plane;
}

export interface ParseResult {
  digits: number[];
  structure: StructureFlag[];
  lifePath: number;
  dayNum: number;
  plane: Plane;
  signature: string;
  counts: Counts;
}

function isPalindrome(seq: number[]): boolean {
  if (seq.length < 3) return false;
  for (let i = 0, j = seq.length - 1; i < j; i++, j--) {
    if (seq[i] !== seq[j]) return false;
  }
  return true;
}

/**
 * Parse a birth date structurally.
 * lifePath preserves 11 and 22 as masters; 33 reduces to 6, following the
 * site's default (Phillips reads 33 as a powerful 6, not a true master). The
 * contested 33 reading is surfaced separately via masterReveal, not here.
 * dayNum reduces the day (11 and 22 preserved).
 */
export function parse(m: number, d: number, y: number): ParseResult {
  const digits = allDigits(m, d, y);
  const counts = tally(digits.filter((n) => n >= 1 && n <= 9));
  const lifePath = reduce(digits.reduce((a, b) => a + b, 0));
  const dayNum = reduce(d);
  const plane = planeOf(lifePath);

  const structure: StructureFlag[] = [];

  // Repetition: any digit 1-9 appearing 3+ times is a genuine concentration.
  for (let n = 1; n <= 9; n++) {
    if (counts[n] >= 3) {
      structure.push({
        kind: 'repetition',
        detail: `The digit ${n} appears ${counts[n]} times.`,
        focus: [n],
      });
    }
  }

  // Palindrome: the whole digit sequence reads the same both ways.
  if (isPalindrome(digits)) {
    structure.push({
      kind: 'palindrome',
      detail: 'The digits read the same forwards and backwards.',
      focus: digits,
    });
  }

  // Plane concentration / absence, from the grid weighting.
  const weights = planeWeights(counts);
  const filled = weights.reduce((a, w) => a + w.count, 0) || 1;
  for (const w of weights) {
    if (w.count / filled >= 0.6 && w.count >= 3) {
      structure.push({
        kind: 'plane_concentration',
        detail: `${w.count} of your ${filled} digits sit on the ${PLANE_NAME[w.plane]} plane.`,
        focus: w.plane,
      });
    }
    if (w.count === 0) {
      structure.push({
        kind: 'absent_plane',
        detail: `No digit falls on the ${PLANE_NAME[w.plane]} plane.`,
        focus: w.plane,
      });
    }
  }

  // Signature: a compact human-readable descriptor of the structure.
  const sig: string[] = [];
  const reps = structure.filter((s) => s.kind === 'repetition');
  if (reps.length) sig.push('repeating');
  if (structure.some((s) => s.kind === 'palindrome')) sig.push('mirror');
  const conc = structure.find((s) => s.kind === 'plane_concentration');
  if (conc) sig.push(`${PLANE_NAME[conc.focus as Plane].toLowerCase()}-weighted`);
  if (!sig.length) sig.push('balanced');
  const signature = `Life Path ${lifePath}, ${sig.join(', ')}`;

  return { digits, structure, lifePath, dayNum, plane, signature, counts };
}
