/**
 * pinnacles.ts: the four Life Pinnacles and their Challenges, as a timeline.
 *
 * The common modern method (found across 20th-century American numerology):
 *  - Reduce month, day, and year each to one digit.
 *  - Pinnacle 1 = month + day, 2 = day + year, 3 = P1 + P2, 4 = month + year.
 *    Reduced to one digit; an 11 is kept (books differ, so the 2 is shown too).
 *  - Challenge 1 = month - day, 2 = day - year, 3 = C1 - C2 (the main one,
 *    the single Challenge in Goodwin), 4 = month - year. Larger minus smaller.
 *  - The first Pinnacle runs from birth to age 36 minus the Life Path, with the
 *    Life Path reduced to one digit (11 counts as 2, 22 as 4, 33 as 6). The
 *    second and third last nine years each; the fourth runs for the rest of life.
 *
 * Phillips (ch. 11) uses the same four numbers but places them differently:
 * each is a single peak year at a turning point, and his ages differ for
 * Life Paths that reduce through 10 or 11. Both are returned, so the page can
 * show where the traditions agree and where they part.
 */

import { allDigits, base, digitSum } from './core';
import { pyramids } from './pyramids';

export interface Chapter {
  n: 1 | 2 | 3 | 4;
  startAge: number;
  /** null for the fourth chapter, which runs on. */
  endAge: number | null;
  startYear: number;
  endYear: number | null;
  pinnacle: number;
  /** The total before reduction, for showing the work. */
  pinnacleTotal: number;
  /** Set when the pinnacle is 11: the reduced form some books use. */
  pinnacleAlt: number | null;
  challenge: number;
  /** The two numbers each was made from. */
  pinnacleFrom: [number, number];
  challengeFrom: [number, number];
}

export interface PinnacleTimeline {
  base: { month: number; day: number; year: number };
  lifePathSingle: number;
  firstEnd: number;
  chapters: Chapter[];
  /** Phillips's peak ages, for the comparison note. */
  phillipsAges: number[];
  agree: boolean;
}

function reduceKeep11(n: number): number {
  while (n > 9 && n !== 11) n = digitSum(n);
  return n;
}

export function pinnacleTimeline(m: number, d: number, y: number): PinnacleTimeline {
  const bm = base(m);
  const bd = base(d);
  const by = base(y);
  const total = allDigits(m, d, y).reduce((a, b) => a + b, 0);
  const lifePathSingle = base(total);
  const firstEnd = 36 - lifePathSingle;

  const p1 = reduceKeep11(bm + bd);
  const p2 = reduceKeep11(bd + by);
  const p3 = reduceKeep11(base(p1) + base(p2));
  const p4 = reduceKeep11(bm + by);
  const c1 = Math.abs(bm - bd);
  const c2 = Math.abs(bd - by);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(bm - by);

  const spec: Array<[number, number, [number, number], number, [number, number]]> = [
    [p1, bm + bd, [bm, bd], c1, [bm, bd]],
    [p2, bd + by, [bd, by], c2, [bd, by]],
    [p3, base(p1) + base(p2), [base(p1), base(p2)], c3, [c1, c2]],
    [p4, bm + by, [bm, by], c4, [bm, by]],
  ];
  const starts = [0, firstEnd, firstEnd + 9, firstEnd + 18];
  const ends = [firstEnd, firstEnd + 9, firstEnd + 18, null];

  const chapters: Chapter[] = spec.map(([pin, pinTotal, pinFrom, ch, chFrom], i) => ({
    n: (i + 1) as Chapter['n'],
    startAge: starts[i],
    endAge: ends[i],
    startYear: y + starts[i],
    endYear: ends[i] === null ? null : y + (ends[i] as number),
    pinnacle: pin,
    pinnacleTotal: pinTotal,
    pinnacleAlt: pin === 11 ? 2 : null,
    challenge: ch,
    pinnacleFrom: pinFrom,
    challengeFrom: chFrom,
  }));

  const phillipsAges = pyramids(m, d, y).peaks.map((p) => p.age);
  return {
    base: { month: bm, day: bd, year: by },
    lifePathSingle,
    firstEnd,
    chapters,
    phillipsAges,
    agree: phillipsAges[0] === firstEnd,
  };
}

/** Age on a given date. */
export function ageOn(m: number, d: number, y: number, now = new Date()): number {
  let a = now.getFullYear() - y;
  const beforeBirthday = now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d);
  if (beforeBirthday) a -= 1;
  return a;
}

/** Which chapter an age falls in (1 to 4). */
export function chapterAt(t: PinnacleTimeline, age: number): Chapter {
  return t.chapters.find((c) => age >= c.startAge && (c.endAge === null || age < c.endAge)) ?? t.chapters[3];
}
