/**
 * cycles.ts — the "where am I now" numbers: Personal Year, Personal Day, Universal Day.
 *
 * Personal Year = month + day of birth + current calendar year, reduced.
 * (We use the calendar-year convention; the birthday-transition convention is
 * noted on the page, per the site's dual-lens honesty about timing.)
 */

import { base } from './core';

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
