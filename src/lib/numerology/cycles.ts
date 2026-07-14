/**
 * cycles.ts — the "where am I now" numbers: Personal Year, Personal Day, Universal Day.
 *
 * Personal Year = month + day of birth + current calendar year, reduced.
 * (We use the calendar-year convention; the birthday-transition convention is
 * noted on the page, per the site's dual-lens honesty about timing.)
 */

import { base } from './core';

/**
 * dayWord — a short, descriptive phrase for the Universal Day, shown in the nav
 * strip as "a day for ___". Drawn from each number's keyword but phrased as a
 * day, and kept descriptive ("a day for", never "favours"/"expect") to stay in
 * the mirror-not-oracle register. Master days reduce to their root here, since
 * the strip shows a single digit.
 */
export const DAY_WORDS: Record<number, string> = {
  1: 'starting things',
  2: 'cooperation',
  3: 'expression',
  4: 'steady work',
  5: 'change',
  6: 'tending to others',
  7: 'stepping back',
  8: 'getting things handled',
  9: 'letting go',
};

export function dayWord(date = new Date()): string {
  return DAY_WORDS[universalDay(date)] ?? '';
}


function sumDigits(...parts: number[]): number {
  return parts
    .map(String)
    .join('')
    .split('')
    .map(Number)
    .reduce((a, b) => a + b, 0);
}

export function universalYear(year = new Date().getFullYear()): number {
  return base(sumDigits(year));
}

export function universalDay(date = new Date()): number {
  return base(sumDigits(date.getMonth() + 1, date.getDate(), date.getFullYear()));
}

export function personalYear(month: number, day: number, year = new Date().getFullYear()): number {
  return base(sumDigits(month, day, year));
}

export function personalDay(month: number, day: number, date = new Date()): number {
  return base(sumDigits(month, day, date.getMonth() + 1, date.getDate(), date.getFullYear()));
}

/** The nine-year arc, for the timeline UI. Returns [{ year, personalYear }]. */
export function personalYearArc(month: number, day: number, centerYear = new Date().getFullYear()) {
  const arc: { year: number; py: number }[] = [];
  for (let y = centerYear - 4; y <= centerYear + 4; y++) {
    arc.push({ year: y, py: personalYear(month, day, y) });
  }
  return arc;
}
