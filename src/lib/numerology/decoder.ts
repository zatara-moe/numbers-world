/**
 * decoder.ts : composes a full AngelNumber page for any sequence, from the
 * decoder corpus. Hybrid model: curated pages in angel-numbers.ts always win;
 * the engine covers the patterned long tail through the same interface, so
 * both render through the same template and a visitor can't tell which is which.
 *
 * Reduction reuses core.ts (reduceLadder with keep33), never reinvented.
 * Variant selection is a deterministic hash of the sequence, so a page's text
 * is stable across builds.
 */

import { reduceLadder } from './core';
import { ANGEL_NUMBERS, ANGEL_ORDER, type AngelNumber } from '../../data/angel-numbers';
import {
  PARTS,
  SHAPE_VARIANTS,
  ROLE_APPEND,
  ROOT_LINES,
  SEASON_OPENERS,
  SEASON_TAILS,
  ROOT_MIRRORS,
  TITLE_BY_SHAPE,
  ANSWER_BY_SHAPE,
  type Shape,
} from '../../data/decoder-corpus';

/** Classify a digit string into the decoder's shape taxonomy. */
export function classify(seq: string): Shape {
  const d = seq.split('').map(Number);
  const uniq = [...new Set(d)];
  if (uniq.length === 1) return 'repeat';

  const rising = d.every((n, i) => i === 0 || n === d[i - 1] + 1);
  if (rising) return 'ascending';
  const falling = d.every((n, i) => i === 0 || n === d[i - 1] - 1);
  if (falling) return 'descending';

  if (uniq.length === 2) {
    const [a, b] = [d[0], d.find((n) => n !== d[0])!];
    const abab = d.every((n, i) => n === (i % 2 === 0 ? a : b));
    if (abab) return 'alternation';
    if (d.length === 4 && d[0] === a && d[3] === a && d[1] === b && d[2] === b) return 'framed';
    const half = d.length / 2;
    const aabb =
      d.length % 2 === 0 &&
      d.slice(0, half).every((n) => n === a) &&
      d.slice(half).every((n) => n === b);
    if (aabb) return 'doubling';
  }

  const pal = d.every((n, i) => n === d[d.length - 1 - i]);
  if (pal && d.length >= 3) return 'palindrome';

  return 'mixed';
}

/** Stable per-sequence variant index, so pages don't shuffle between builds. */
function pick(seq: string, len: number): number {
  let h = 0;
  for (const c of seq) h = (h * 31 + c.charCodeAt(0)) % 997;
  return h % len;
}

/** Distinct digits in order of first appearance. */
function orderedParts(seq: string): number[] {
  const seen: number[] = [];
  for (const c of seq) {
    const n = Number(c);
    if (!seen.includes(n)) seen.push(n);
  }
  return seen;
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** The relational noun of the i-th distinct digit, falling back to the first. */
function nouns(parts: { noun: string }[], i: number): string {
  return (parts[i] ?? parts[0]).noun;
}

/** Title-case for SEO, but keep small joining words lowercase (matches the
 *  curated seoTitle style: "The Two-Step", "The Quiet Alignment"). */
const SMALL_WORDS = new Set(['and', 'or', 'the', 'of', 'a', 'to', 'in']);
function titleCase(s: string): string {
  return s
    .split(' ')
    .map((w, i) =>
      i > 0 && SMALL_WORDS.has(w.toLowerCase())
        ? w.toLowerCase()
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(' ');
}

/** Compose the engine page for a sequence. Assumes seq is not all zeros. */
export function composeSequence(seq: string): AngelNumber {
  const shape = classify(seq);
  const digits = orderedParts(seq);
  const parts = digits.map((n) => PARTS[n]);

  const sum = seq.split('').reduce((a, c) => a + Number(c), 0);
  const ladder = reduceLadder(sum, true);
  const root = ladder[ladder.length - 1];
  const rootTrace =
    ladder.length > 1
      ? `${seq.split('').join('+')} = ${ladder.slice(0, -1).join(', then ')}, then ${root}`
      : `${seq.split('').join('+')} = ${root}`;

  // Parts prose, with positional role sentences where the shape assigns roles.
  const roles = ROLE_APPEND[shape];
  const partsProse = parts
    .map((p, i) => {
      const role = roles && i < 2 ? (i === 0 ? roles.a : roles.b) : null;
      return role ? `${p.desc} ${role}` : p.desc;
    })
    .join(' ');

  // Repetition / shape layer.
  const seqSpaced = seq.split('').join(', ');
  const variants = SHAPE_VARIANTS[shape];
  const shapeProse = variants[pick(seq, variants.length)].replace('{seqSpaced}', seqSpaced);

  const structure = `${partsProse} ${shapeProse} ${ROOT_LINES[root]}`;

  const opener = SEASON_OPENERS[shape][pick(seq + 's', SEASON_OPENERS[shape].length)];
  const season = `${opener} ${SEASON_TAILS[root]}`;

  const npList = parts.map((p) => p.np);
  const themeList = parts.map((p) => p.theme);
  const answer = ANSWER_BY_SHAPE[shape](seq, npList, themeList);
  // repeat titles read from the single-theme word; other shapes from the
  // relational noun of the first (and second) distinct digit.
  const titleA = shape === 'repeat' ? themeList[0] : nouns(parts, 0);
  const titleB = nouns(parts, 1);
  const title = cap(TITLE_BY_SHAPE[shape](titleA, titleB));

  const question = `If ${seq} keeps finding you: ${ROOT_MIRRORS[root]}`;

  return {
    seq,
    ...(shape === 'repeat' ? { digit: digits[0] } : {}),
    root,
    rootTrace,
    title,
    seoTitle: `${seq} Meaning: ${titleCase(title)}`,
    seoDescription: `What ${seq} means: ${answer.replace(`${seq} is about `, '').replace(/\.$/, '')}. Read as a reflective pattern, with the numerology explained and sourced.`,
    answer,
    structure,
    season,
    question,
  };
}

/**
 * The patterned long tail the engine pre-generates at build time.
 * Static output stays static: these are the sequences people actually look up
 * (alternations, paired doubles, framed palindromes, runs, quad repeats).
 * Arbitrary mixed input stays out of the build; it can be composed client-side
 * later if a decoder input ships. Leading zeros are excluded from URLs.
 */
export function generatedSequences(): string[] {
  const out: string[] = [];
  for (let a = 1; a <= 9; a++) {
    for (let b = 0; b <= 9; b++) {
      if (a === b) continue;
      out.push(`${a}${b}${a}${b}`); // alternation
      out.push(`${a}${a}${b}${b}`); // doubling
      out.push(`${a}${b}${b}${a}`); // framed
    }
    out.push(`${a}${a}${a}${a}`); // quad repeat
  }
  for (let a = 1; a <= 6; a++) out.push(`${a}${a + 1}${a + 2}${a + 3}`); // ascending
  for (let a = 9; a >= 4; a--) out.push(`${a}${a - 1}${a - 2}${a - 3}`); // descending
  return out.filter((s) => !(s in ANGEL_NUMBERS));
}

/** Every sequence that gets a page: curated first, then the engine tail. */
export const ALL_SEQUENCES: string[] = [...ANGEL_ORDER, ...generatedSequences()];

/** Curated page if one exists, engine composition otherwise. */
export function sequenceFor(seq: string): AngelNumber {
  return ANGEL_NUMBERS[seq] ?? composeSequence(seq);
}

/** Whether a page is hand-authored (used to keep prev/next nav curated-only). */
export function isCurated(seq: string): boolean {
  return seq in ANGEL_NUMBERS;
}

/** Reduced root of a sequence (masters preserved), without full composition. */
export function rootOf(seq: string): number | null {
  const curated = ANGEL_NUMBERS[seq];
  if (curated) return curated.root;
  const sum = seq.split('').reduce((a, c) => a + Number(c), 0);
  if (sum === 0) return null;
  const ladder = reduceLadder(sum, true);
  return ladder[ladder.length - 1];
}
