/**
 * decoder-corpus.ts : the content the sequence decoder engine composes from.
 *
 * Approved corpus (parts, shapes, roots) plus the engine-side content tables
 * the composer needs to emit a complete AngelNumber: title nouns, answer
 * phrases, season openers and root tails, and root mirrors.
 *
 * Register: quiet precision, mirror not oracle. Descriptive, never predictive.
 * No em dashes. Moment-readings (seasons), never personality verdicts.
 * Sources: Pythagorean base (Phillips) + guidance-card season framing
 * (Buchanan, themes only, fully reworded). No Cheiro compound meanings here.
 */

export interface DigitPart {
  n: number;
  title: string;
  desc: string;
  /** Short relational noun for composed titles, e.g. "The framed turn". */
  noun: string;
  /** Noun phrase for composed answers, e.g. "change held between...". */
  np: string;
  /** Single-theme word for the repeat shape, where one digit stands alone
   *  (e.g. 2 is "steadiness" held, not a "pairing"). */
  theme: string;
}

export const PARTS: Record<number, DigitPart> = {
  0: { n: 0, title: 'The open space', noun: 'space', np: 'open space', theme: 'openness', desc: "Zero is potential that hasn't taken shape yet. A blank that isn't empty so much as unclaimed." },
  1: { n: 1, title: 'The start', noun: 'start', np: 'a beginning', theme: 'beginning', desc: 'One is the opening move. Initiative, a first step taken on your own authority, before all the answers are in.' },
  2: { n: 2, title: 'The pairing', noun: 'pairing', np: 'connection', theme: 'steadiness', desc: 'Two is the other entering the frame. Cooperation, sensitivity, work done alongside rather than alone.' },
  3: { n: 3, title: 'The voice', noun: 'voice', np: 'expression', theme: 'expression', desc: 'Three is expression, the mind made audible. Ideas turned into words, sketches, drafts, jokes.' },
  4: { n: 4, title: 'The structure', noun: 'build', np: 'steady work', theme: 'structure', desc: 'Four is order and the steady work that lets a thing stand. Routine, floors, foundations, one piece on top of another.' },
  5: { n: 5, title: 'The turn', noun: 'turn', np: 'change', theme: 'movement', desc: 'Five is movement. The part of a season where routines loosen and something wants to change shape.' },
  6: { n: 6, title: 'The care', noun: 'care', np: 'care', theme: 'care', desc: 'Six is responsibility carried willingly. Attention turned toward what needs tending, close to home or close to heart.' },
  7: { n: 7, title: 'The look inward', noun: 'search', np: 'reflection', theme: 'reflection', desc: 'Seven is analysis and inner learning. The pause where experience gets examined and turned into understanding.' },
  8: { n: 8, title: 'The follow-through', noun: 'push', np: 'follow-through', theme: 'follow-through', desc: 'Eight is the material world handled with competence. Practical wisdom, independence, the part where things get done and accounted for.' },
  9: { n: 9, title: 'The close', noun: 'close', np: 'an ending', theme: 'completion', desc: 'Nine is completion and the wider view. Something finishing fully, and the perspective that comes from watching it finish.' },
};

export type Shape =
  | 'repeat'
  | 'alternation'
  | 'doubling'
  | 'framed'
  | 'palindrome'
  | 'ascending'
  | 'descending'
  | 'mixed';

/** Repetition-layer prose. {seqSpaced} is filled by the composer. */
export const SHAPE_VARIANTS: Record<Shape, string[]> = {
  alternation: [
    "The digits don't just repeat, they alternate: {seqSpaced}. That's a rhythm, not a pile. Each side of the beat feeds the other, and neither is allowed to run away with the pattern.",
    'This one moves in a beat: {seqSpaced}. Not one note held, but two notes trading places, over and over.',
    'The pattern alternates, {seqSpaced}, so it reads as an exchange in motion rather than a single emphasized note.',
  ],
  doubling: [
    'Each digit arrives doubled, and the doubling reads as weight. Neither half of the pattern is a footnote.',
    'The digits come in pairs: {seqSpaced}. Repetition here is emphasis, the pattern underlining its own parts.',
    'Nothing in this sequence appears once. Each piece is stated twice, which gives the whole thing a deliberate weight.',
  ],
  framed: [
    'The shape is a frame: {seqSpaced}. The outer digit opens the sequence and closes it, and the doubled digit at the center is what the frame is built around. A doorway, and the room behind it.',
    'Read the shape itself: {seqSpaced}. The edges match, the middle is doubled. The pattern holds its own center the way a frame holds a picture, with intention at both ends.',
    'This sequence frames its middle: {seqSpaced}. What sits at the center gets the emphasis of repetition, and what sits at the edges gives it a deliberate opening and a deliberate close.',
  ],
  palindrome: [
    'This one is a palindrome. It reads the same forward and backward, out and back, the way a mirror answers a gesture.',
    'The sequence folds on itself: {seqSpaced}. The second half answers the first in reverse, out and back.',
    'Read it in either direction and it holds: {seqSpaced}. The shape itself describes a return. What goes out comes back, in order.',
  ],
  ascending: [
    'The digits climb in order: {seqSpaced}. Each step exists because the one before it was taken.',
    'This is a rising run, {seqSpaced}, one thing building on the last with nothing skipped.',
    'The sequence moves stepwise upward: {seqSpaced}. Progression in the plainest sense: first this, then that, then the next thing.',
  ],
  descending: [
    'The digits step down in order: {seqSpaced}. Not a fall, a descent. Each number is simpler than the last.',
    'This is a settling run, {seqSpaced}, moving from more toward less, from busy toward plain.',
    'The sequence walks downward: {seqSpaced}. It reads as a paring back, layers coming off one at a time.',
  ],
  repeat: [
    'One digit fills the whole frame: {seqSpaced}. Repetition this complete is a single note held long enough to notice.',
    'The same digit repeats, {seqSpaced}, and the repetition is the message. One theme, insisted on.',
    'Nothing varies here: {seqSpaced}. The pattern holds one idea steady, which makes the idea hard to miss.',
  ],
  mixed: [
    "There's no repeat and no run here: {seqSpaced}. Distinct notes, each doing its own work, read in order.",
    "The digits don't rhyme with each other: {seqSpaced}. The reading comes from the order they arrive in, not from a pattern between them.",
    'This sequence is a mix, {seqSpaced}, and a mix reads like a sentence: each digit adds its clause, front to back.',
  ],
};

/**
 * Positional role sentences, appended after a digit's desc when the shape
 * gives that digit a role. This is what keeps engine prose from reading as
 * the same fixed blocks on every page.
 */
export const ROLE_APPEND: Partial<Record<Shape, { a: string; b: string }>> = {
  framed: {
    a: 'Here it stands at both ends, opening the pattern and closing it.',
    b: 'Here it sits doubled at the center, the heart of the sequence.',
  },
  doubling: {
    a: 'Here it has its full say first.',
    b: 'Then the pattern yields to it entirely, the second chapter after the first.',
  },
  alternation: {
    a: 'Here it leads each beat.',
    b: 'And here it answers, every time.',
  },
};

/** The wholeLine per reduced root. Reads after the reduction trace. */
export const ROOT_LINES: Record<number, string> = {
  1: 'The sum comes back to 1, so the current beneath the sequence is a beginning: whatever else is happening, something is starting.',
  2: 'The sum settles at 2, the number of relation, so the undercurrent is a pairing: this season reads as shared rather than solo.',
  3: 'The sum resolves to 3, expression, so the current beneath the sequence is a voice: something here wants to be said or shown.',
  4: 'The sum lands on 4, order and steady work, so the undercurrent is structural: this season is about what holds.',
  5: 'The sum comes to 5, movement, so the current beneath the sequence is change: the ground here is in motion, not settled.',
  6: 'The sum settles at 6, the number of care and responsibility, so the undercurrent is tending: something, or someone, is being looked after.',
  7: 'The sum resolves to 7, analysis and inner learning, so the deeper current is understanding: this season turns experience into insight.',
  8: 'The sum lands on 8, the material world handled well, so the undercurrent is practical: this pattern points at results, not just ideas.',
  9: 'The sum resolves to 9, completion and the wider view, so the current beneath the sequence is a closing: things finishing fully rather than just stopping.',
  11: 'The chain stops at 11 and stays there, a master number, so the undercurrent is heightened perception: this season tends to notice more than usual.',
  22: 'The chain stops at 22, the master builder, so the current beneath the sequence is large-scale structure: practical work with a long horizon.',
  33: 'The chain stops at 33, care lifted a register, so the undercurrent is teaching and tending at a scale wider than home.',
};

/** Season openers per shape. The composer appends a root tail. */
export const SEASON_OPENERS: Record<Shape, string[]> = {
  alternation: [
    'People tend to notice this pattern in stretches that move in turns, when two parts of life keep trading the lead through a week.',
    "This shape tends to show up when a season won't pick one register, when attention keeps passing back and forth between two kinds of work.",
  ],
  doubling: [
    'This shape tends to mark a turning, a stretch where one chapter is finishing its say and another is starting its own.',
    'People often notice paired doubles at genuine transitions, when the first half of something yields to the second.',
  ],
  framed: [
    'This pattern tends to show up in held stretches, when something is changing or working at the center of a life whose edges are staying put.',
    'People often notice framed sequences when the middle of a season is busy and the boundaries around it are steady.',
  ],
  palindrome: [
    'People tend to notice palindromes in seasons of return, when something sent out earlier is finding its way back in a recognizable shape.',
    'This shape tends to show up when a stretch is answering itself, when the second half of something echoes the first.',
  ],
  repeat: [
    'A single repeated digit tends to get noticed when one theme has taken over a stretch, the same note sounding in more than one part of life.',
    'This shape tends to show up when a season has narrowed to one clear subject, and the repetition matches how present that subject feels.',
  ],
  ascending: [
    'Rising runs tend to be noticed mid-progression, when something is visibly building step by step and the order of the steps matters.',
    'People often notice climbing sequences in stretches where one completed thing keeps opening the next.',
  ],
  descending: [
    'Falling runs tend to show up in simplifying stretches, when a season is shedding layers rather than adding them.',
    'People often notice descending sequences when life is paring back toward something plainer, on purpose or otherwise.',
  ],
  mixed: [
    'Mixed sequences tend to be noticed in full stretches, when several distinct things are running at once and none of them rhymes with the others.',
    'This shape tends to show up in busy, varied seasons, where the pattern is less a theme than a list of what is currently true.',
  ],
};

/** One sentence appended to the season, naming the root's current. */
export const SEASON_TAILS: Record<number, string> = {
  1: 'With 1 at the root, the stretch tends to lean toward beginnings.',
  2: 'With 2 at the root, the stretch tends to lean toward relation, things done alongside someone.',
  3: 'With 3 at the root, the stretch tends to lean toward expression, things asking to be said or made.',
  4: 'With 4 at the root, the stretch tends to lean toward what holds: routine, structure, the practical floor.',
  5: 'With 5 at the root, the stretch tends to lean toward movement, ground that is shifting rather than settled.',
  6: 'With 6 at the root, the stretch tends to lean toward tending, care given somewhere close.',
  7: 'With 7 at the root, the stretch tends to lean toward understanding, experience turning into insight.',
  8: 'With 8 at the root, the stretch tends to lean toward results, things handled and accounted for.',
  9: 'With 9 at the root, the stretch tends to lean toward completion, things finishing fully.',
  11: 'With the chain stopping at 11, the stretch tends to lean toward perception, noticing more than usual.',
  22: 'With the chain stopping at 22, the stretch tends to lean toward long-horizon building.',
  33: 'With the chain stopping at 33, the stretch tends to lean toward care carried at a wider scale than home.',
};

/** Root mirrors. The composer prefixes "If {seq} keeps finding you:". */
export const ROOT_MIRRORS: Record<number, string> = {
  1: "what's asking to be started, and what would the smallest true first step look like?",
  2: "what's becoming shared that used to be only yours?",
  3: 'what do you have to say right now that has not found its form yet?',
  4: 'what are you building, and does the routine around it still serve it?',
  5: "what's changing shape right now, and are you moving with it or bracing against it?",
  6: 'what, or who, is asking to be tended right now, and what would good care look like this week?',
  7: 'what has this stretch been teaching you, separate from how it is going?',
  8: "what's close to working, and what would handling it well actually look like?",
  9: "what's finishing, and what would letting it finish fully look like?",
  11: "what have you been noticing lately that you'd usually talk yourself out of?",
  22: 'what long piece of work are you carrying, and what is its next concrete step?',
  33: "who's learning from how you carry this stretch, whether or not you meant to teach?",
};

/**
 * Composed titles per shape. {a} and {b} are digit nouns (lead digit, second
 * digit). Deliberately modest: engine titles are the layer most worth
 * upgrading when a page is promoted to curated.
 */
export const TITLE_BY_SHAPE: Record<Shape, (a: string, b: string) => string> = {
  // repeat receives the digit's theme word (e.g. "care", "voice"), not its
  // relational noun ("pairing"), since a repeated single digit is one theme held.
  repeat: (a) => `The held ${a}`,
  alternation: (a, b) => `The ${a} and ${b}`,
  doubling: () => 'The two chapters',
  framed: (_a, b) => `The framed ${b}`,
  palindrome: () => 'The return',
  ascending: () => 'The climb',
  descending: () => 'The settling',
  mixed: () => 'The sentence',
};

/** Composed one-line answers per shape, from the digits' noun phrases. */
export const ANSWER_BY_SHAPE: Record<Shape, (seq: string, npList: string[], themeList: string[]) => string> = {
  repeat: (seq, _np, theme) => `${seq} is about a single theme repeated: ${theme[0]}, insisted on.`,
  alternation: (seq, np) => `${seq} is about ${np[0]} and ${np[1]} taking turns.`,
  doubling: (seq, np) => `${seq} is about ${np[0]} giving way to ${np[1]}.`,
  framed: (seq, np) => `${seq} is about ${np[1]} held between two moments of ${np[0]}.`,
  palindrome: (seq) => `${seq} is about something going out and coming back in order.`,
  ascending: (seq, np) => `${seq} is about one step opening the next, from ${np[0]} to ${np[np.length - 1]}.`,
  descending: (seq) => `${seq} is about paring back, one layer coming off at a time.`,
  mixed: (seq, np) => `${seq} is about ${np.slice(0, -1).join(', ')} and ${np[np.length - 1]}, read in order.`,
};
