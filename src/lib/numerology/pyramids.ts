/**
 * pyramids.ts: Phillips's Pyramids (ch. 11) and Three Phases of Life (ch. 10).
 *
 * Method, exactly as Phillips gives it:
 *  1. Reduce month, day, and year each to a single digit, kept separate.
 *  2. Peak 1 = month + day. Peak 2 = day + year. Both reduced to one digit.
 *  3. Peak 3 = Peak 1 + Peak 2. Peak 4 = month + year. These two keep 10 and
 *     11 as they are; anything else is reduced to one digit.
 *  4. The first peak comes at age 36 minus the Ruling Number. The others follow
 *     every nine years. Each peak year is always a Personal Year 9.
 *
 * Ruling Number (Phillips ch. 7): the sum of every digit, reduced, except that
 * a sum reducing through 10 stays 10 (he has no Ruling Number 1), 11 stays 11,
 * and 22 is read as 22/4 (the 4 sets the age). Phillips reads 33 as 33/6,
 * Ruling Number 6, not a master number.
 *
 * Checked against both of Phillips's worked examples:
 *  April 21, 1926  -> base 4 3 9, peaks 7 3 10 4, first peak at 29 (1955).
 *  June 10, 1921   -> base 6 1 4, peaks 7 5 3 10, first peak at 34 (1955).
 */

import { allDigits, base, digitSum } from './core';

export interface PyramidPeak {
  /** 1 to 4. */
  n: number;
  /** The two numbers at the base of this pyramid. */
  from: [number, number];
  /** The raw total before reduction. */
  total: number;
  /** The Peak Number. */
  peak: number;
  age: number;
  year: number;
}

export interface Pyramids {
  base: { month: number; day: number; year: number };
  rulingNumber: number;
  /** The number Phillips subtracts from 36 (4 for 22/4, 6 for 33). */
  rulingForAge: number;
  rulingLabel: string;
  peaks: PyramidPeak[];
  /** Phases of life, by age. */
  phases: { adolescence: [number, number]; maturity: [number, number]; fulfilment: number };
}

/** Phillips's Ruling Number from a full digit total. */
export function rulingNumber(total: number): { value: number; forAge: number; label: string } {
  let n = total;
  while (n > 11 && n !== 22 && n !== 33) n = digitSum(n);
  if (n === 22) return { value: 22, forAge: 4, label: '22/4' };
  if (n === 33) return { value: 6, forAge: 6, label: '6' };
  if (n === 10 || n === 11) return { value: n, forAge: n, label: String(n) };
  const b = base(n);
  return { value: b, forAge: b, label: String(b) };
}

/** Peaks 3 and 4 keep 10 and 11; everything else reduces. */
function keepTenEleven(total: number): number {
  let n = total;
  while (n > 11) n = digitSum(n);
  return n;
}

export function pyramids(m: number, d: number, y: number): Pyramids {
  const bm = base(m);
  const bd = base(d);
  const by = base(y);
  const total = allDigits(m, d, y).reduce((a, b) => a + b, 0);
  const rn = rulingNumber(total);
  const firstAge = 36 - rn.forAge;

  const p1 = base(bm + bd);
  const p2 = base(bd + by);
  const raw = [
    { from: [bm, bd] as [number, number], total: bm + bd, peak: p1 },
    { from: [bd, by] as [number, number], total: bd + by, peak: p2 },
    { from: [p1, p2] as [number, number], total: p1 + p2, peak: keepTenEleven(p1 + p2) },
    { from: [bm, by] as [number, number], total: bm + by, peak: keepTenEleven(bm + by) },
  ];
  const peaks = raw.map((r, i) => ({ n: i + 1, ...r, age: firstAge + 9 * i, year: y + firstAge + 9 * i }));

  return {
    base: { month: bm, day: bd, year: by },
    rulingNumber: rn.value,
    rulingForAge: rn.forAge,
    rulingLabel: rn.label,
    peaks,
    phases: {
      adolescence: [0, firstAge],
      maturity: [firstAge, firstAge + 27],
      fulfilment: firstAge + 27,
    },
  };
}
