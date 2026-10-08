/**
 * card-copy.ts: picks the sentence each hub card shows.
 *
 * Cards never carry their own words. These helpers only choose which existing
 * sentences from the data files appear on a card, so the copy stays sourced
 * and a correction in the data reaches every card.
 *
 *  - Numbers 1-9: the `plain` read from meanings.ts.
 *  - Life Path 1-9: the last sentence of the `portrait` in life-path-content.ts,
 *    which is where each portrait names the number's lifelong work. If that
 *    sentence never names the number (Life Path 1 reads "The lifelong work
 *    is..."), the portrait's opening sentence goes first so the card has a
 *    subject.
 *  - Life Path 11, 22, 33: the `plain` read from meanings.ts, because their
 *    portraits close on notation and method notes rather than meaning.
 *  - Angel numbers: the `answer`; when it runs under 12 words, the first
 *    sentence of `season` follows it so the card says when people notice it.
 */

import { meaningFor } from '../data/meanings';
import { LIFE_PATH_CONTENT } from '../data/life-path-content';
import type { AngelNumber } from '../data/angel-numbers';

const MASTERS = [11, 22, 33];

/** Split prose into sentences without breaking on figures like 10/1 or 22:7. */
export function sentences(text: string): string[] {
  return text
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function numberCardLine(n: number): string {
  return meaningFor(n).plain;
}

export function lifePathCardLine(n: number): string {
  if (MASTERS.includes(n)) return meaningFor(n).plain;
  const parts = sentences(LIFE_PATH_CONTENT[n].portrait);
  const last = parts[parts.length - 1];
  return new RegExp(`\\b${n}\\b`).test(last) || parts.length === 1 ? last : `${parts[0]} ${last}`;
}

export function angelCardLine(a: AngelNumber): string {
  if (words(a.answer) >= 12) return a.answer;
  const first = sentences(a.season)[0];
  return first ? `${a.answer} ${first}` : a.answer;
}

/** The angel tag says what the sequence adds up to, in words. */
export function angelCardTag(a: AngelNumber): string {
  return a.root === null ? 'Zeros only, nothing to add up' : `Adds up to ${a.root}`;
}
