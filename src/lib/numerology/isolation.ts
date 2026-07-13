/**
 * isolation.ts — detects isolated corner numbers and the pivot-5.
 *
 * Phillips: a corner number (1, 3, 7, 9) is "isolated" when all its adjacent
 * cells are empty, cutting it off from the rest of the chart. The 5 at the
 * centre is the only number with direct contact to every other cell — its
 * presence or absence determines whether corners can isolate at all.
 *
 * Isolation conditions (from Phillips, Chapter 5):
 *   Isolated 1: cells 2, 4, 5 all empty
 *   Isolated 3: cells 2, 5, 6 all empty
 *   Isolated 7: cells 4, 5, 8 all empty
 *   Isolated 9: cells 5, 6, 8 all empty
 *
 * If the 5 is present, no corner can be isolated.
 */

import type { Counts } from './planes';

export interface IsolatedNumber {
  digit: number;
  /** The cells whose absence causes the isolation. */
  missingLinks: number[];
  /** Phillips' description of what this isolation means. */
  reading: string;
}

const ISOLATION_RULES: { digit: number; requires: number[]; reading: string }[] = [
  {
    digit: 1,
    requires: [2, 4, 5],
    reading:
      'The 1 is isolated from the rest of the chart. Phillips reads this as the ego feeling cut off, difficulty putting inner feelings into words, and a tendency to feel misunderstood. Developing the qualities of the 5 (compassion, emotional freedom) reconnects it.',
  },
  {
    digit: 3,
    requires: [2, 5, 6],
    reading:
      'The 3 is isolated. Phillips reads this as strong mental potential that can easily diffuse, because it is unconnected to the rest of the chart. The imagination may run ahead of practical expression. Developing the 5 and the 2 (intuition) reconnects it.',
  },
  {
    digit: 7,
    requires: [4, 5, 8],
    reading:
      'The 7 is isolated. Phillips reads this as lessons that must be repeated, in health, love, or material life, until recognised, because learning cannot translate to the mind when cut off. Developing the 4, 5, and 8 reconnects it.',
  },
  {
    digit: 9,
    requires: [5, 6, 8],
    reading:
      'The 9 is isolated. Phillips reads this as impractical idealism or unrequited ambition, depending on the rest of the chart. The vision cannot find a channel to action. Developing the 5, 6, and 8 reconnects it.',
  },
];

/**
 * The link cells for each corner (the cells that, if filled, keep it connected).
 * Exposed for the completable-grid UI so it can drive interaction without
 * duplicating the isolation rules. Order matches Phillips: the 5 always
 * reconnects; the others are the corner-specific links.
 */
export const CORNER_LINKS: Record<number, number[]> = {
  1: [2, 4, 5],
  3: [2, 5, 6],
  7: [4, 5, 8],
  9: [5, 6, 8],
};

/**
 * Detect isolated corner numbers.
 * A corner is isolated when ALL of its linking cells are empty AND the corner itself is present.
 */
export function findIsolated(counts: Counts): IsolatedNumber[] {
  const results: IsolatedNumber[] = [];
  for (const rule of ISOLATION_RULES) {
    if (counts[rule.digit] > 0 && rule.requires.every((n) => (counts[n] || 0) === 0)) {
      results.push({
        digit: rule.digit,
        missingLinks: rule.requires,
        reading: rule.reading,
      });
    }
  }
  return results;
}

export interface PivotFiveReading {
  present: boolean;
  count: number;
  reading: string;
}

/**
 * The 5 as the chart's pivot — Phillips gives it unique treatment as the only
 * number with direct contact to every other. Its presence or absence is the
 * first thing a practitioner checks.
 */
export function pivotFive(counts: Counts): PivotFiveReading {
  const c = counts[5] || 0;
  if (c === 0) {
    return {
      present: false,
      count: 0,
      reading:
        'The 5 is absent from your chart. Phillips calls it the only number in direct contact with every other cell, its absence means corner numbers can become isolated, and emotional freedom has to be consciously developed rather than drawn on as a given.',
    };
  }
  if (c === 1) {
    return {
      present: true,
      count: 1,
      reading:
        'A single 5 sits at the centre. Phillips reads this as the best chance of achieving a balanced personality, it ensures no corner number is isolated, strengthens fortitude and compassion, and acts as a reliable intuitive guide.',
    };
  }
  if (c === 2) {
    return {
      present: true,
      count: 2,
      reading:
        'Two 5s at the centre. Phillips reads this as driving intensity, powerful determination with an air of great confidence. The emotional freedom doubles, but it demands greater intuitive guidance before leaping into action.',
    };
  }
  // 3+
  return {
    present: true,
    count: c,
    reading: `${c} fives at the centre. Phillips reads this as an intense emotional drive that needs conscious channelling, the freedom impulse is strong enough to scatter if not given a deliberate direction.`,
  };
}
