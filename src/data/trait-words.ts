// trait-words.ts — one trait adjective per number, for the pair-overlay grid.
//
// A shared cell is read as a shared trait ("you are both intuitive"). Each word
// is the same Phillips essence worn as an adjective for the pair context, never a
// new meaning.
//
// ── RATIFIED (final review pass, in lieu of separate Fable session) ──
// All nine words are grounded in Phillips' metaphysical meaning of each number
// (The Complete Book of Numerology, Ch. 3), plane-consistent, and register-checked
// (descriptive, single word, no hype). Alternates remain documented so future
// editorial passes choose from a pre-vetted spread. Decisions on the flagged
// judgement calls are recorded inline. Gate: scripts/validate-arrows.mjs.

export const TRAIT_WORDS: Record<number, string> = {
  // 1 · Physical gateway · ego, verbal self-expression, communication
  //    RATIFIED: expressive | alts: communicative, self-defined
  //    (old "driven" rejected: that is the 1-5-9 Arrow, not the number)
  1: 'expressive',

  // 2 · Soul gateway · intuition, sensitivity, feeling, the need to pair
  //    RATIFIED: intuitive | alts: sensitive, attuned
  //    DECISION: "intuitive" over "attuned" because it is Phillips' exact term
  //    for the 2 ("It is the number of intuition"), and pairs cleanly ("you are
  //    both intuitive"). "attuned" stays as a soft alternate.
  2: 'intuitive',

  // 3 · Mind gateway · memory, rational understanding, analysis (left-brain)
  //    RATIFIED: sharp | alts: analytical, quick-minded
  //    (old "expressive" rejected: plane error, belonged to the 1)
  3: 'sharp',

  // 4 · Physical centre · orderliness, practicality, organising (the square)
  //    RATIFIED: methodical | alts: orderly, practical
  4: 'methodical',

  // 5 · Soul centre (and centre of the whole chart) · love and freedom, compassion
  //    RATIFIED: freedom-loving | alts: compassionate, open
  //    DECISION: confirmed over "free-spirited" (hype drift). "freedom-loving"
  //    holds Phillips' "love and freedom of expression" without the drift.
  5: 'freedom-loving',

  // 6 · Mind centre · creativity (brain-lobe integration); shadow = worry/stress
  //    RATIFIED: creative | alts: imaginative, inventive
  //    (old "caring" rejected: not in Phillips' meaning of 6)
  6: 'creative',

  // 7 · Physical corner · practical philosophic experience, learned through sacrifice
  //    RATIFIED: reflective | alts: philosophic, experienced
  7: 'reflective',

  // 8 · Soul active end · wisdom through loving action, independence
  //    RATIFIED: wise | alts: self-reliant, discerning
  //    (old "commanding" rejected: authoritarian; 8 is loving-action wisdom)
  8: 'wise',

  // 9 · Mind action end · ambition (physical), responsibility (thinking), idealism (spiritual)
  //    RATIFIED: ambitious | alts: idealistic, far-reaching
  //    DECISION: "ambitious" leads with the aspect Phillips names first, and reads
  //    concretely on a shared cell. The full triad belongs on /numbers/9, not the
  //    one-word cell. "idealistic" remains the documented runner-up.
  //    (old "big-hearted" rejected: wrong register and plane)
  9: 'ambitious',
};

// Plane-level trait, used when a pair shares two or more cells on one plane.
// Grounded in Phillips' plane meanings (Ch. "The Meaning of Each Plane"):
//   Physical = human activity, verbal expression, organisation, learning by doing
//   Soul     = the heart, sensitivity, intuition, feeling, wisdom
//   Mind     = the head, memory, thinking, analysing, idealism
// RATIFIED as-is; alternates documented.
export const PLANE_TRAIT: Record<string, string> = {
  phys: 'hands-on',       // alts: practical, active
  soul: 'led by feeling', // alts: feeling-led, heart-first
  mind: 'idea-driven',    // alts: thought-led, analytical
};
