/**
 * sequence-input.ts : turns what a visitor typed into a sequence, and a
 * sequence into the page that answers it.
 *
 * Shared by the homepage lookup, the composed-reading page, and the 404, so
 * every entry point agrees on the rules:
 *  - keep digits only ("11:11" -> "1111", "10:47" -> "1047")
 *  - 3 to 6 digits is a sequence; anything else goes to the hub
 *  - all zeros is the 000 page
 *  - a sequence with its own page goes there; any other gets composed
 */

export const MIN_LEN = 3;
export const MAX_LEN = 6;

/** Digits only, or null when the input is not a readable sequence. */
export function normalizeSequence(raw: string): string | null {
  const digits = (raw || '').replace(/\D/g, '');
  if (digits.length < MIN_LEN || digits.length > MAX_LEN) return null;
  return digits;
}

/** The URL that answers a sequence. `known` is every sequence with a static page. */
export function routeForSequence(seq: string, known: Set<string>): string {
  if (/^0+$/.test(seq)) return '/angel-numbers/000/';
  if (known.has(seq)) return `/angel-numbers/${seq}/`;
  return `/angel-numbers/read/?n=${seq}`;
}
