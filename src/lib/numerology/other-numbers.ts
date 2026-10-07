/**
 * other-numbers.ts: numbers from other authors that Phillips does not use.
 *
 * Kept apart from the Phillips engine on purpose. Source for both methods:
 * Matthew Oliver Goodwin, Numerology: The Complete Guide, Vol. 1, chapters on
 * the Karmic Debt and the Challenge.
 *
 *  Karmic Debt: a 13, 14, 16, or 19 "behind" a reduced number. We check the
 *  Life Path (added up both common ways) and the day of birth.
 *
 *  Challenge: month, day, and year each reduced to one digit (masters reduced
 *  too). First = month minus day, second = day minus year, and the Challenge
 *  is the difference between those two. Always the larger minus the smaller.
 */

import { allDigits, base, reduceLadder } from './core';

export const KARMIC = [13, 14, 16, 19] as const;
export type KarmicNumber = (typeof KARMIC)[number];

export interface KarmicHit {
  value: KarmicNumber;
  /** Where it appears. */
  where: 'life-path' | 'birthday';
  /** The reduced number it sits behind. */
  over: number;
  /** The reduction steps, for showing the work. */
  steps: number[];
  /** How the sum was made. */
  method: 'all-digits' | 'parts' | 'day';
}

export function karmicDebts(m: number, d: number, y: number): KarmicHit[] {
  const out: KarmicHit[] = [];
  const isK = (n: number) => (KARMIC as readonly number[]).includes(n);
  // Two common ways to add up a Life Path: every digit at once (this site's
  // way), or month, day, and year reduced first (Goodwin's way). A Karmic
  // Debt found by either one is shown, with the method named.
  const total = allDigits(m, d, y).reduce((a, b) => a + b, 0);
  const parts = reduceLadder(m)[reduceLadder(m).length - 1] + reduceLadder(d)[reduceLadder(d).length - 1] + reduceLadder(y)[reduceLadder(y).length - 1];
  for (const [ladder, method] of [[reduceLadder(total), 'all-digits'], [reduceLadder(parts), 'parts']] as const) {
    const hit = ladder.find(isK);
    if (hit && !out.some((o) => o.where === 'life-path' && o.value === hit)) {
      out.push({ value: hit as KarmicNumber, where: 'life-path', over: base(hit), steps: [...ladder], method });
    }
  }
  if (isK(d)) out.push({ value: d as KarmicNumber, where: 'birthday', over: base(d), steps: [d, base(d)], method: 'day' });
  return out;
}

export interface ChallengeResult {
  month: number;
  day: number;
  year: number;
  first: number;
  second: number;
  main: number;
}

export function challenge(m: number, d: number, y: number): ChallengeResult {
  const bm = base(m);
  const bd = base(d);
  const by = base(y);
  const first = Math.abs(bm - bd);
  const second = Math.abs(bd - by);
  return { month: bm, day: bd, year: by, first, second, main: Math.abs(first - second) };
}
