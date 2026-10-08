/**
 * cycles.ts: the "where am I now" numbers: Personal Year, Personal Day, Universal Day.
 *
 * Personal Year = month + day of birth + current calendar year, reduced.
 * The year runs January 1 to December 31 for everyone, per Phillips: "our
 * Personal Year Numbers are functions of the calendar year, irrespective of
 * how far into the year our birth date might fall." The birthday convention
 * other writers use is noted on the page as a real disagreement.
 */

import { base } from './core';

/**
 * dayWord, a short, descriptive phrase for the Universal Day, shown in the nav
 * strip as "a day for ___". Drawn from each number's keyword but phrased as a
 * day, and kept descriptive ("a day for", never "favors"/"expect") to stay in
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

/**
 * Phillips's cusp table: the month (1 to 12) in which next year's number starts
 * to rise while the current one fades, keyed by the current Personal Year.
 * Fixed source values from The Complete Book of Numerology, ch. 9 ("PY9 to PY1,
 * October 1 ... PY7 to PY8, August 1"). Never recompute these.
 */
export const CUSP_START_MONTH: Record<number, number> = {
  1: 11, 2: 9, 3: 10, 4: 11, 5: 9, 6: 10, 7: 8, 8: 9, 9: 10,
};

export interface PersonalYearCusp {
  py: number;
  nextPy: number;
  /** 1-12, the month the changeover begins. */
  startMonth: number;
}

/** The changeover into next year's number, when today falls inside it; else null. */
export function personalYearCusp(month: number, day: number, date = new Date()): PersonalYearCusp | null {
  const year = date.getFullYear();
  const py = personalYear(month, day, year);
  const startMonth = CUSP_START_MONTH[py];
  if (!startMonth || date.getMonth() + 1 < startMonth) return null;
  return { py, nextPy: personalYear(month, day, year + 1), startMonth };
}

/** The nine-year arc, for the timeline UI. Returns [{ year, personalYear }]. */
export function personalYearArc(month: number, day: number, centerYear = new Date().getFullYear()) {
  const arc: { year: number; py: number }[] = [];
  for (let y = centerYear - 4; y <= centerYear + 4; y++) {
    arc.push({ year: y, py: personalYear(month, day, y) });
  }
  return arc;
}

/**
 * season: the almanac's six named stretches of the year.
 *
 * SYNTHESIS, NOT SOURCED. The six season-phases (Waking up, Full steam,
 * The lull, Second wind, Bringing in, Rest) and their month boundaries are
 * the site's own way of naming the year's shape. They are not drawn from
 * Phillips, Cheiro, Johari, or any tradition. They mirror the six day-phases
 * of the clock so a day and a year read as the same shape. Hemisphere
 * dependent: the boundaries below are northern; the south is shifted six
 * months so the felt season matches the reader's actual sky.
 *
 * Kept descriptive, never predictive, in the mirror-not-oracle register.
 * A phase describes a background tone, the way a season has a feel without
 * deciding what happens in it.
 */
export type Hemisphere = 'north' | 'south';

export interface Season {
  key: string;
  name: string;
  line: string;
}

/** The six phases in year order, north-canonical. index 0 = January. */
const SEASONS: Season[] = [
  { key: 'rest',       name: 'Rest',        line: 'The quiet middle of winter. The year is pulled in.' },
  { key: 'rest',       name: 'Rest',        line: 'Still winter. The year is holding, not yet moving.' },
  { key: 'waking',     name: 'Waking up',   line: 'Early spring. The year is starting to stir.' },
  { key: 'waking',     name: 'Waking up',   line: 'Spring proper. Things are getting going again.' },
  { key: 'fullsteam',  name: 'Full steam',  line: 'Late spring into summer. The year is running at full pace.' },
  { key: 'fullsteam',  name: 'Full steam',  line: 'Early summer. Everything is growing at once.' },
  { key: 'lull',       name: 'The lull',    line: 'The middle of summer. The year is coasting.' },
  { key: 'lull',       name: 'The lull',    line: 'High summer still. A slow, warm holding pattern.' },
  { key: 'secondwind', name: 'Second wind', line: 'Early autumn. A cooler, sharper energy returns.' },
  { key: 'bringingin', name: 'Bringing in', line: 'Harvest time. The year is being gathered and stored.' },
  { key: 'bringingin', name: 'Bringing in', line: 'Late autumn. The last of the year is brought in.' },
  { key: 'rest',       name: 'Rest',        line: 'Early winter. The year settles down to rest.' },
];

/** Northern season names by month index, for the strip's in-browser correction. */
export const SEASON_NAMES: string[] = SEASONS.map((s) => s.name);

/**
 * The season-phase for a given date and hemisphere. Northern is the stored
 * order; southern reads the month six positions away, so July (northern lull)
 * becomes the southern rest, and the felt season matches the reader's sky.
 */
export function season(date = new Date(), hemisphere: Hemisphere = 'north'): Season {
  const monthIndex = date.getMonth();
  const shifted = hemisphere === 'south' ? (monthIndex + 6) % 12 : monthIndex;
  return SEASONS[shifted];
}
