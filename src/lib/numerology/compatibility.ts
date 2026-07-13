/**
 * compatibility.ts — reading two Life Paths together.
 *
 * The honest model: numerology has no proven way to score a relationship, so we
 * do not produce a percentage. Instead we read the PLANE RELATIONSHIP between two
 * Life Paths (the same plane system the rest of the site uses) and describe what
 * that tends to mean, per context. Same plane means easy recognition and shared
 * defaults, with the risk of shared blind spots. Different planes mean more
 * friction and more genuine complementarity.
 *
 * Descriptive, mirror-not-oracle. No scores, no verdicts, no "you are meant to be."
 */

import { pairedSignals } from '../../data/paired-signals';
import { PLANE_OF, PLANE_NAME, type Plane } from './planes';
import { base } from './core';

export type Context = 'love' | 'work' | 'friendship';

export interface CompatReading {
  planeA: Plane;
  planeB: Plane;
  samePlane: boolean;
  /** The shared texture, before context. */
  overall: string;
  /** Per-context readings. */
  love: string;
  work: string;
  friendship: string;
}

const PLANE_TRAIT: Record<Plane, string> = {
  phys: 'lives through doing, action and the concrete',
  soul: 'lives through feeling, sensitivity and connection',
  mind: 'lives through thinking, ideas and expression',
};

function samePlaneReading(plane: Plane): Omit<CompatReading, 'planeA' | 'planeB' | 'samePlane'> {
  const trait = PLANE_TRAIT[plane];
  const name = PLANE_NAME[plane];
  return {
    overall: `Both of you sit on the ${name} plane, which means you meet the world the same way: each of you ${trait}. That tends to feel like instant recognition, a sense of speaking the same language without translating. The catch is the shared blind spot. What neither of you naturally does, neither of you covers, so the gap in the pairing is the same as the gap in each of you.`,
    love: `In love, shared-plane pairs often feel understood in a way that is rare and easy. You want similar things in similar registers. The work is making sure the thing you both under-tend does not quietly go missing from the relationship, since neither of you is wired to notice it first.`,
    work: `Working together, you move at a compatible pace and value the same kind of contribution, which makes collaboration smooth. The risk is an echo chamber. Two people strong in the same mode can miss what a different mode would have caught, so this pairing benefits from a third perspective on the things you both skip.`,
    friendship: `As friends, this is the easy, low-translation bond, the person who gets it without explanation. It runs deep on shared wavelength. It grows most when one of you occasionally stretches into the modes neither of you defaults to, so the friendship does not only ever confirm what you both already are.`,
  };
}

function crossPlaneReading(a: Plane, b: Plane): Omit<CompatReading, 'planeA' | 'planeB' | 'samePlane'> {
  const nameA = PLANE_NAME[a];
  const nameB = PLANE_NAME[b];
  const traitA = PLANE_TRAIT[a];
  const traitB = PLANE_TRAIT[b];
  return {
    overall: `One of you sits on the ${nameA} plane and the other on the ${nameB} plane. One ${traitA}; the other ${traitB}. This is a complementary pairing, and complementary means both things at once: you cover each other's gaps, and you sometimes genuinely puzzle each other. The friction is real, and so is the reach. What comes naturally to one is the growth edge for the other.`,
    love: `In love, cross-plane pairs bring each other into rooms they would not enter alone. The attraction is often exactly the difference. The strain shows up in the small daily register, where what feels obvious to one reads as neglect or pressure to the other. It lasts when both stop treating their own plane as the correct one.`,
    work: `Working together, you cover more ground than a matched pair, because between you the doing, the feeling, and the thinking are better represented. The tax is translation. You will have to explain things to each other that you would never have to explain to someone on your own plane. When that translation is treated as the work rather than a nuisance, this pairing is strong.`,
    friendship: `As friends, this is the bond that broadens you. Your friend is fluent in a mode you are not, and time with them rubs some of it off. It asks a little more patience than a same-plane friendship, since you are not starting from the same defaults. What you get back is a genuinely wider view.`,
  };
}

export function readCompatibility(lifePathA: number, lifePathB: number): CompatReading {
  const planeA = PLANE_OF[base(lifePathA)];
  const planeB = PLANE_OF[base(lifePathB)];
  const same = planeA === planeB;
  const body = same ? samePlaneReading(planeA) : crossPlaneReading(planeA, planeB);
  return { planeA, planeB, samePlane: same, ...body };
}

/**
 * The liberating 5, OUR EXTENSION of Phillips, not his claim.
 *
 * Phillips reads the 5 as the balancing pivot of a SINGLE chart. We extend that
 * to pairs: a 5 in either person's chart is read as a potential bridge for the
 * two of them. This is inference, not sourced tradition, and every reading it
 * returns is flagged as such. Keyed off how many people in the pair carry a 5
 * (0, 1, or 2), from each person's own grid counts.
 */
export interface FiveReading {
  /** How many of the two people carry at least one 5. */
  carriers: 0 | 1 | 2;
  /** True when exactly one carries it (the possible bridge). */
  oneCarries: boolean;
  reading: string;
}

export function readFive(hasFiveA: boolean, hasFiveB: boolean): FiveReading {
  const carriers = ((hasFiveA ? 1 : 0) + (hasFiveB ? 1 : 0)) as 0 | 1 | 2;
  if (carriers === 0) {
    return {
      carriers: 0,
      oneCarries: false,
      reading:
        "Neither chart carries a 5. We read this as a pair that may have to build its bridging quality consciously, the way a single chart without a 5 develops emotional freedom by choice rather than default. This is our inference from Phillips' pivot idea, not a sourced reading, so hold it lightly.",
    };
  }
  if (carriers === 2) {
    return {
      carriers: 2,
      oneCarries: false,
      reading:
        'Both charts carry a 5. We read the pair as doubly free and doubly mobile, with scatter as the matching risk: two pivots and no fixed point. Again, our reading rather than a sourced one.',
    };
  }
  return {
    carriers: 1,
    oneCarries: true,
    reading:
      "One chart carries a 5 and the other does not. We read that person as the one who may find it easier to hold the pair's balance, to loosen a stuck dynamic. A tendency, not a role: nothing here says that person must lead, and the reading is our extension of Phillips, not his claim.",
  };
}

/**
 * BALANCE, the second of the three paired signals.
 *
 * Whether each chart's digits spread across the planes or concentrate on one.
 * Uses the exact shipped rule from structural-parser.ts: a chart is
 * CONCENTRATED when >= 60% of its filled digits sit on one plane AND that
 * plane holds >= 3 digits. Independent of the 5 and of isolation.
 */
export function isConcentrated(counts: Record<number, number>): boolean {
  const planes: Record<string, number> = { phys: 0, soul: 0, mind: 0 };
  let filled = 0;
  for (let n = 1; n <= 9; n++) {
    const c = counts[n] || 0;
    planes[PLANE_OF[n]] += c;
    filled += c;
  }
  if (!filled) return false;
  return Object.values(planes).some((c) => c / filled >= 0.6 && c >= 3);
}

export interface BalanceReading {
  concentratedCount: 0 | 1 | 2;
  reading: string;
}

export function readBalance(concA: boolean, concB: boolean): BalanceReading {
  const concentratedCount = ((concA ? 1 : 0) + (concB ? 1 : 0)) as 0 | 1 | 2;
  const reading =
    concentratedCount === 0
      ? pairedSignals.balance.bothBalanced
      : concentratedCount === 2
        ? pairedSignals.balance.bothConcentrated
        : pairedSignals.balance.mixed;
  return { concentratedCount, reading };
}

/**
 * ISOLATION, the third paired signal.
 *
 * Whether each chart actually has a cut-off corner right now (per the
 * isolation rules in isolation.ts). Distinct from balance and from merely
 * lacking a 5: a chart without a 5 can still have every corner linked.
 */
export interface IsolationPairReading {
  isolatedCount: 0 | 1 | 2;
  reading: string;
}

export function readIsolationPair(isoA: boolean, isoB: boolean): IsolationPairReading {
  const isolatedCount = ((isoA ? 1 : 0) + (isoB ? 1 : 0)) as 0 | 1 | 2;
  const reading =
    isolatedCount === 0
      ? pairedSignals.isolation.neither
      : isolatedCount === 2
        ? pairedSignals.isolation.both
        : pairedSignals.isolation.one;
  return { isolatedCount, reading };
}
