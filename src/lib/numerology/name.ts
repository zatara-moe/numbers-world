/**
 * name.ts — Expression, Soul Urge, and Personality from a birth name.
 *
 * Pythagorean letter table (A=1..I=9, J=1..R=9, S=1..Z=8). Each name PART is
 * summed and reduced first, then the parts are added and reduced — the standard
 * method the competitor uses, matched here for parity. Masters preserved.
 */

import { reduce } from './core';

const PYTHAGOREAN: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9,
  J: 1, K: 2, L: 3, M: 4, N: 5, O: 6, P: 7, Q: 8, R: 9,
  S: 1, T: 2, U: 3, V: 4, W: 5, X: 6, Y: 7, Z: 8,
};

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
const SUFFIXES = ['JR.', 'JR', 'SR.', 'SR', 'IV', 'III', 'II'];
const PREFIXES = ['DR.', 'DR', 'MRS.', 'MRS', 'MR.', 'MR', 'MS.', 'MS'];

export function normalizeName(input: string): string {
  let name = input.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  for (const s of SUFFIXES) name = name.replace(new RegExp(`[,\\s]+${s.replace('.', '\\.')}$`), '');
  for (const s of SUFFIXES) name = name.replace(new RegExp(`\\s+${s.replace('.', '\\.')}\\s*$`), '');
  for (const p of PREFIXES) name = name.replace(new RegExp(`^${p.replace('.', '\\.')}[\\s,]+`), '');
  return name.replace(/[-']/g, '').replace(/[^A-Z ]/g, '').replace(/\s+/g, ' ').trim();
}

/** Y counts as a vowel only when it functions as one; we default it to consonant to match the competitor's toggle-off state. */
function isVowel(ch: string, yAsVowel: boolean): boolean {
  if (ch === 'Y') return yAsVowel;
  return VOWELS.has(ch);
}

type Filter = 'all' | 'vowels' | 'consonants';

function sumPart(part: string, filter: Filter, yAsVowel: boolean): number {
  let sum = 0;
  for (const ch of part) {
    if (filter === 'vowels' && !isVowel(ch, yAsVowel)) continue;
    if (filter === 'consonants' && isVowel(ch, yAsVowel)) continue;
    sum += PYTHAGOREAN[ch] || 0;
  }
  return sum;
}

function nameNumber(parts: string[], filter: Filter, yAsVowel: boolean): number | null {
  const reduced = parts.map((p) => sumPart(p, filter, yAsVowel)).filter((s) => s > 0).map((s) => reduce(s));
  if (!reduced.length) return null;
  return reduce(reduced.reduce((a, b) => a + b, 0));
}

export interface NameResult {
  expression: number | null; // all letters — Destiny
  soulUrge: number | null; // vowels — Heart's Desire
  personality: number | null; // consonants
  normalized: string;
}

export function analyzeName(input: string, yAsVowel = false): NameResult {
  const normalized = normalizeName(input);
  const parts = normalized.split(' ').filter(Boolean);
  return {
    expression: nameNumber(parts, 'all', yAsVowel),
    soulUrge: nameNumber(parts, 'vowels', yAsVowel),
    personality: nameNumber(parts, 'consonants', yAsVowel),
    normalized,
  };
}

/** Per-letter breakdown for the reveal (letter, value, is-vowel). */
export function letterBreakdown(input: string, yAsVowel = false) {
  return normalizeName(input)
    .replace(/ /g, '')
    .split('')
    .map((ch) => ({ ch, value: PYTHAGOREAN[ch] || 0, vowel: isVowel(ch, yAsVowel) }));
}
