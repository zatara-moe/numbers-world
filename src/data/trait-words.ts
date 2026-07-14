// trait-words.ts — a short trait adjective per number, for the pair-overlay grid.
//
// PROVISIONAL COPY. These are derived from each number's canon keyword
// (Foundation -> grounded, Freedom -> free-spirited) so a shared cell can be
// read as a shared trait ("you're both grounded"). They are the same Phillips
// essence worn as an adjective for the pair context, never a new meaning.
//
// FABLE: ratify or revise these nine before this is treated as final. A few are
// judgement calls (1 driven/pioneering, 7 reflective/deep, 8 commanding/capable,
// 9 big-hearted/giving). Register: descriptive, plain, no hype.

export const TRAIT_WORDS: Record<number, string> = {
  1: 'driven',
  2: 'attuned',
  3: 'expressive',
  4: 'grounded',
  5: 'free-spirited',
  6: 'caring',
  7: 'reflective',
  8: 'commanding',
  9: 'big-hearted',
};

// Plane-level trait, used when a pair shares two or more cells on one plane.
export const PLANE_TRAIT: Record<string, string> = {
  phys: 'hands-on',
  soul: 'led by feeling',
  mind: 'idea-driven',
};
