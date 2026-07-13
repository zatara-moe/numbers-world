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

/**
 * The raw total's master value if it lands on one before strict reduction.
 * 33 is included here because the site's policy is to SURFACE a hidden 33
 * (Phillips reads it as a powerful 6, so it is not the default Life Path, but
 * the calculator still shows it). 11 and 22 are the preserved defaults.
 */
function masterAt(raw: number): 11 | 22 | 33 | null {
  const ladder = reduceLadder(raw, true); // keep33 so a 33 is visible
  const end = ladder[ladder.length - 1];
  return end === 11 || end === 22 || end === 33 ? end : null;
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
  const check = (raw: number, loc: 'month' | 'day' | 'year') => {
    const master = masterAt(raw);
    if (master === 11 || master === 22) {
      hiddenMasters.push({
        value: master,
        location: loc,
        note: `Your ${loc} reduces to the master number ${master}.`,
      });
    } else if (master === 33) {
      hiddenMasters.push({
        value: 33,
        location: loc,
        note: `Your ${loc} sums to 33, a contested master. Many read it as the master teacher; Phillips reads it as a powerful 6. Both are shown.`,
      });
    }
  };
  check(m, 'month');
  check(d, 'day');
  check(y, 'year');

  const totalMaster = masterAt(total);
  if (lifePath === 11 || lifePath === 22) {
    hiddenMasters.push({
      value: lifePath as 11 | 22,
      location: 'total',
      note: `Your full date carries a master ${lifePath} as its Life Path.`,
    });
  } else if (totalMaster === 33) {
    hiddenMasters.push({
      value: 33,
      location: 'total',
      note: `Your full date sums to 33. Read as a master, that is the 33 Life Path; reduced (Phillips) it is a 6. Both are shown.`,
    });
  }

  const diverges = lifePath !== lifePathStrict || totalMaster === 33;
  const divergenceReason =
    lifePath !== lifePathStrict
      ? `Preserving master numbers, your Life Path is ${lifePath}. Reduced strictly to a single digit it would be ${lifePathStrict}. Most practitioners keep the master; some reduce it. Both are shown.`
      : totalMaster === 33
        ? `Your date sums to 33, a contested master. We follow Phillips in reading the Life Path as 6, but many systems read a 33 here. Both readings are shown.`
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
