/**
 * count-readings.ts — Phillips' qualitative readings for repeated numbers.
 *
 * Phillips doesn't just count — the MEANING changes at each threshold.
 * A single 5 is "balanced personality." Two 5s is "driving intensity."
 * Three 5s is "dominating determination." These are qualitatively different,
 * not degrees of the same thing.
 *
 * Source: Phillips, The Complete Book of Numerology, Chapter 5.
 * Rewritten in mirror-not-oracle voice (descriptive, not prescriptive).
 */

export interface CountReading {
  digit: number;
  count: number;
  reading: string;
}

const READINGS: Record<number, Record<number, string>> = {
  1: {
    1: 'A single 1: some difficulty putting inner feelings into words. Verbal expression does not come easily, but develops with maturity.',
    2: 'Two 1s: balanced self-expression. The gift of seeing both sides of a situation — often able to take the other side mid-conversation if it appears more valid.',
    3: 'Three 1s: two types emerge — the talkative, bright chatterbox who enjoys varied activity, or the quiet, introspective one who opens up in trusted company.',
    4: 'Four 1s: difficulty with verbal expression that often leads to being misunderstood. Life teaches them to mask emotional turmoil, but the work is learning to release it.',
  },
  2: {
    1: 'A single 2: a sound basic level of intuition and sensitivity to build on, though not always enough in a competitive world without conscious development.',
    2: 'Two 2s: the ideal balance of intuitive sensitivity. An innate, above-average understanding of people and circumstances — almost instant, reliable first impressions.',
    3: 'Three 2s: hypersensitivity. Deeply attuned to others, but the sensitivity can become an emotional load that needs careful, continuous grounding.',
    4: 'Four 2s: extreme impressionability. Everything is felt intensely; careful and deliberate grounding becomes essential.',
  },
  3: {
    1: 'A single 3: a natural feel for imagination, mental alertness, and a reliable memory. The gateway to the conscious mind.',
    2: 'Two 3s: heightened imaginative and intellectual power. Strong literary or artistic leanings, and a capacity for sustained mental focus.',
    3: 'Three 3s: a vivid imagination that can run to overthinking or fantasy. Phillips reads this as needing to be channelled into hands-on activity rather than left to spiral.',
    4: 'Four 3s: an intense inner world that needs deliberate grounding in practical, physical activity. The imagination, unchecked, can detach from reality.',
  },
  4: {
    1: 'A single 4: practical, organised, and comfortable with the concrete and material. A natural capacity for patience and hands-on work.',
    2: 'Two 4s: strongly utilitarian. The physical and material dominate — benefits from consciously developing the mental and spiritual to balance.',
    3: 'Three 4s: an intense practicality that tends to relate everything to the material. Phillips notes particular attention to physical health is needed.',
    4: 'Four 4s: a heavily physical emphasis that demands widening toward feeling and thought. Extremely rare — last occurred 4/24/1944.',
  },
  5: {
    1: 'A single 5: the best chance of balanced personality. It ensures no corner number is isolated, and strengthens fortitude, compassion, and emotional control.',
    2: 'Two 5s: driving intensity. Powerful, confident determination that is often more wished for than factual. The emotional freedom doubles but demands wiser guidance.',
    3: 'Three 5s: a powerful restlessness. The freedom impulse needs a steadying focus, or the intensity scatters across too many fronts.',
    4: 'Four 5s: an intense need for emotional freedom that must learn the freedom found inside commitment. The drive can dominate everything else.',
  },
  6: {
    1: 'A single 6: a natural sense of creativity, home responsibility, and care. Strong domestic awareness and a protective instinct.',
    2: 'Two 6s: a deep, sometimes self-sacrificing devotion. Anxiety about home and loved ones can dominate — the worry needs to be consciously managed.',
    3: 'Three 6s: care that can become over-responsibility, anxiety, or possessiveness toward those in the domestic circle.',
    4: 'Four 6s: an intense caretaking load. The devotion is absolute, but it needs to learn that care and control are not the same.',
  },
  7: {
    1: 'A single 7: a reflective nature that learns through direct experience and personal sacrifice. Philosophic understanding develops over time.',
    2: 'Two 7s: a marked philosophical and analytical bent. Learns most by living it, and has a deeper-than-average capacity for understanding loss and sacrifice.',
    3: 'Three 7s: a deep inner life that can isolate. The thread back to other people must be consciously maintained, or the inner world becomes the only world.',
    4: 'Four 7s: intense solitude and repeated sacrifice. Phillips reads this as asking for deliberate, conscious connection with others.',
  },
  8: {
    1: 'A single 8: a natural capacity for organisation, drive, and material competence. Comfortable with responsibility and independent action.',
    2: 'Two 8s: strong executive energy, restless and driven. Comfortable with authority and scale, but the ambition needs a cause beyond itself.',
    3: 'Three 8s: powerful drive that can over-identify with achievement and control. The question becomes whether the ambition serves something or just feeds itself.',
    4: 'Four 8s: an intense commercial and material will. The executive power is enormous, but it must learn to serve something beyond acquisition.',
  },
  9: {
    1: 'A single 9: usually the sign of ambition seeking its proper outlet, or idealism not yet grounded in action.',
    2: 'Two 9s: a strong idealism that can run ahead of the practical. The vision is broad, but it risks becoming theoretical without physical follow-through.',
    3: 'Three 9s: a vivid idealism that can exaggerate small things out of proportion and lead to outbursts when reality falls short. The lesson is proportion and objectivity.',
    4: 'Four 9s: Phillips reads this as either living in unreality or adopting a belligerent stance toward anyone who falls short of the ideal. Needs grounding and wise counsel.',
  },
};

/**
 * Get Phillips' specific reading for a digit at its count.
 * Returns null if the digit has 0 count.
 */
export function countReading(digit: number, count: number): CountReading | null {
  if (count < 1 || !READINGS[digit]) return null;
  const key = Math.min(count, 4); // Phillips caps at 4
  const reading = READINGS[digit][key];
  if (!reading) return null;
  return { digit, count, reading };
}

/**
 * Get all notable count readings for a chart (2+ appearances).
 * Single-count readings are available but reserved for the detail pages.
 */
export function notableCountReadings(counts: Record<number, number>): CountReading[] {
  const results: CountReading[] = [];
  for (let d = 1; d <= 9; d++) {
    const c = counts[d] || 0;
    if (c >= 2) {
      const r = countReading(d, c);
      if (r) results.push(r);
    }
  }
  return results;
}
