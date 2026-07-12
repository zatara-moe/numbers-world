/**
 * meanings.ts — the single source of number meanings.
 *
 * Voice: descriptive, never prescriptive. No "you will," "you are," "you must."
 * Findings are stated as sourced tradition ("in the Pythagorean tradition this is
 * read as…"), leaving meaning with the reader. One correction here propagates to
 * every page that consumes it.
 */

export interface Meaning {
  title: string; // archetype name
  keyword: string; // one-word essence
  plain: string; // plain-language read, mirror voice
  reflective: string; // fuller reflective read
  teaches: string;
  watch: string;
  rarity?: string;
  note?: string; // dual-lens / master notes
}

export const MEANINGS: Record<number, Meaning> = {
  1: {
    title: 'The Pioneer',
    keyword: 'Initiation',
    plain: 'The 1 is read as the number of beginnings and independent action — arriving first, moving before permission.',
    reflective:
      'In the Pythagorean tradition the 1 carries initiation and courage: the impulse to lead, and the long lesson of leading without needing the credit.',
    teaches: 'Leading without ego',
    watch: 'Self-centredness, going it alone',
    rarity: 'Common',
  },
  2: {
    title: 'The Harmonizer',
    keyword: 'Cooperation',
    plain: 'The 2 is read as sensitivity and cooperation — attunement to what a room is holding before it is spoken.',
    reflective:
      'The 2 is traditionally read as the number of partnership and deep feeling, and the work is often framed as trusting that sensitivity as a strength rather than a flaw.',
    teaches: 'Trusting sensitivity',
    watch: 'Disappearing into others’ needs',
    rarity: 'Rare — only totals of 20 produce a pure 2.',
  },
  3: {
    title: 'The Storyteller',
    keyword: 'Expression',
    plain: 'The 3 is read as expression and joy — meaning made by putting the inner world into words, colour, or play.',
    reflective:
      'In tradition the 3 carries creativity and communication; the pattern often described is a need to express in order to feel real.',
    teaches: 'Expressing without fear',
    watch: 'Scattering, performing over feeling',
    rarity: 'Common',
  },
  4: {
    title: 'The Builder',
    keyword: 'Foundation',
    plain: 'The 4 is read as foundation and discipline — turning effort into structure that lasts.',
    reflective:
      'The 4 is traditionally the number of the builder: reliability and patient work, with a described lesson of leaving a door in the structure for oneself.',
    teaches: 'Building a door for yourself too',
    watch: 'Rigidity, holding it all alone',
    rarity: 'Common',
  },
  5: {
    title: 'The Adventurer',
    keyword: 'Freedom',
    plain: 'The 5 is read as freedom and change — a need for variety and direct experience.',
    reflective:
      'In tradition the 5 carries versatility and restlessness; the discovery often described is that freedom is the presence of choice, not the absence of commitment.',
    teaches: 'Freedom through choice',
    watch: 'Never finishing, restlessness',
    rarity: 'Common',
  },
  6: {
    title: 'The Nurturer',
    keyword: 'Responsibility',
    plain: 'The 6 is read as responsibility and care — a pull toward home, service, and the people nearby.',
    reflective:
      'The 6 is traditionally the number of love and duty, with a described lesson that care given from an empty tank is a pattern rather than devotion.',
    teaches: 'Care without depletion',
    watch: 'Martyrdom, over-giving',
    rarity: 'Common',
  },
  7: {
    title: 'The Seeker',
    keyword: 'Wisdom',
    plain: 'The 7 is read as analysis and depth — a mind that processes everything through a filter first.',
    reflective:
      'In tradition the 7 carries wisdom and solitude; the pattern often described is trusting intuitive knowing as much as what can be proven.',
    teaches: 'Trusting inner knowing',
    watch: 'Isolation, losing the thread back',
    rarity: 'Common',
  },
  8: {
    title: 'The Powerhouse',
    keyword: 'Authority',
    plain: 'The 8 is read as authority and material mastery — a grasp of how systems, money, and power move.',
    reflective:
      'The 8 is traditionally the number of executive vision, with a described lifelong lesson that real authority serves something beyond itself.',
    teaches: 'Power with heart',
    watch: 'Dominance, proving worth',
    rarity: 'Common',
  },
  9: {
    title: 'The Visionary',
    keyword: 'Compassion',
    plain: 'The 9 is read as breadth and compassion — the wide view, and a care that reaches beyond the immediate.',
    reflective:
      'As the last single digit the 9 is traditionally read as the number that has absorbed all that came before; the described work is holding the wide view while learning to let go.',
    teaches: 'Releasing, compassion',
    watch: 'Idealism, burnout',
    rarity: 'Common',
  },
  11: {
    title: 'The Illuminator',
    keyword: 'Intuition',
    plain: 'The 11 is read as a master number: heightened intuition and sensitivity, a doubled 1 held un-reduced.',
    reflective:
      'In modern numerology the 11 is read as a channel for perception, carrying both the described gift of strong intuition and the strain of picking up a great deal at once.',
    teaches: 'Trusting the inner signal',
    watch: 'Nervous tension, overwhelm',
    rarity: 'Master number. Uncommon.',
    note: 'As a Life Path, the 11 is conventionally written as 11 and not reduced to 2.',
  },
  22: {
    title: 'The Architect',
    keyword: 'Master builder',
    plain: 'The 22 is read as the master builder: large vision made structural and lasting.',
    reflective:
      'The 22 is traditionally read as the double 11 grounded by the practical 4 — vision paired with the capacity to make it material.',
    teaches: 'Building at scale',
    watch: 'The pressure of the vision',
    rarity: 'Master number. Rare.',
    note: 'As a Life Path, the 22 is conventionally written as 22 and not reduced to 4.',
  },
  33: {
    title: 'The Teacher',
    keyword: 'Devotion',
    plain: 'The 33 is read by many as the master teacher — care and creativity turned outward at scale.',
    reflective:
      'Modern systems often read the 33 as devotion turned toward the whole. Phillips holds it is not a true master number, only a powerful 6. Both positions are shown here, and neither is asserted.',
    teaches: 'Devotion turned outward',
    watch: 'Self-sacrifice, idealism',
    rarity: 'Master number in some systems; a powerful 6 in others. Extremely rare.',
    note: 'A genuine disagreement in the tradition: some treat 33 as a master number, Phillips treats it as a 6. The site shows both.',
  },
};

/** Look up a meaning, falling back to the single-digit base for compounds. */
export function meaningFor(n: number): Meaning {
  if (MEANINGS[n]) return MEANINGS[n];
  let b = n;
  while (b > 9) b = String(b).split('').map(Number).reduce((a, c) => a + c, 0);
  return MEANINGS[b];
}
