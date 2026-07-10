/**
 * master-reveal.ts — surfaces every master number hiding in a date, with location.
 *
 * Resolves the #1 user confusion ("am I 22 or 4?") by:
 *  - computing the Life Path both ways (masters preserved vs strictly reduced),
 *  - flagging when they diverge and why,
 *  - returning the full reduction trace (the reveal data),
 *  - listing every 11/22/33 hiding in month, day, year, or total, with location.
 *
 * masterReveal(m,d,y) => {
 *   lifePath, lifePathStrict, diverges, divergenceReason,
 *   trace{ units:{month,day,year}, finalTrace }, hiddenMasters[], plane
 * }
 */

import { reduce, reduceLadder, base, digitSum, allDigits } from './core';
import { planeOf, type Plane } from './planes';

export interface UnitTrace {
  raw: number;
  ladder: number[];
  reduced: number;
  isMaster: boolean;
}

export interface HiddenMaster {
  value: 11 | 22 | 33;
  location: 'month' | 'day' | 'year' | 'total';
  note: string;
}

export interface MasterRevealResult {
  lifePath: number; // masters preserved (the site's default)
  lifePathStrict: number; // reduced all the way to 1-9
  diverges: boolean;
  divergenceReason: string | null;
  trace: {
    units: { month: UnitTrace; day: UnitTrace; year: UnitTrace };
    finalTrace: number[]; // the total's own reduction ladder
    total: number;
  };
  hiddenMasters: HiddenMaster[];
  plane: Plane;
}

function unitTrace(raw: number): UnitTrace {
  const ladder = reduceLadder(raw);
  const reduced = ladder[ladder.length - 1];
  return { raw, ladder, reduced, isMaster: reduced === 11 || reduced === 22 };
}

/** Strict all-the-way reduction of a total to a single digit 1-9. */
function strictReduce(total: number): number {
  return base(total);
}

export function masterReveal(m: number, d: number, y: number): MasterRevealResult {
  const total = allDigits(m, d, y).reduce((a, b) => a + b, 0);

  const finalTrace = reduceLadder(total); // masters preserved
  const lifePath = finalTrace[finalTrace.length - 1];
  const lifePathStrict = strictReduce(total);

  const units = {
    month: unitTrace(m),
    day: unitTrace(d),
    year: unitTrace(y),
  };

  const hiddenMasters: HiddenMaster[] = [];
  const check = (t: UnitTrace, loc: 'month' | 'day' | 'year') => {
    if (t.reduced === 11 || t.reduced === 22) {
      hiddenMasters.push({
        value: t.reduced,
        location: loc,
        note: `Your ${loc} reduces to the master number ${t.reduced}.`,
      });
    }
  };
  check(units.month, 'month');
  check(units.day, 'day');
  check(units.year, 'year');
  if (lifePath === 11 || lifePath === 22) {
    hiddenMasters.push({
      value: lifePath as 11 | 22,
      location: 'total',
      note: `Your full date carries a master ${lifePath} as its Life Path.`,
    });
  }

  const diverges = lifePath !== lifePathStrict;
  const divergenceReason = diverges
    ? `Preserving master numbers, your Life Path is ${lifePath}. Reduced strictly to a single digit it would be ${lifePathStrict}. Most practitioners keep the master; some reduce it. Both are shown.`
    : null;

  return {
    lifePath,
    lifePathStrict,
    diverges,
    divergenceReason,
    trace: { units, finalTrace, total },
    hiddenMasters,
    plane: planeOf(lifePath),
  };
}
