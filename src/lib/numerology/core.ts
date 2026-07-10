/**
 * core.ts — the arithmetic primitives.
 *
 * Ported verbatim in behaviour from the original numbersworld.org inline engine.
 * These functions are the single source of truth for every reduction on the site.
 * Every calculated number on every page traces back through here, so the "show
 * the work" promise (reveal steps) is honoured by returning ladders, not just
 * final values.
 */

export const MASTERS = new Set([11, 22]);

/** Sum the decimal digits of n once. */
export function digitSum(n: number): number {
  let s = 0;
  n = Math.abs(n);
  while (n > 0) {
    s += n % 10;
    n = Math.floor(n / 10);
  }
  return s;
}

/**
 * Reduce n to a single digit, returning the full step ladder.
 * Masters 11 and 22 halt reduction; 33 halts only when keep33 is set.
 * The ladder is the reveal data: [28, 10, 1] etc.
 */
export function reduceLadder(n: number, keep33 = false): number[] {
  const ladder = [n];
  while (n > 9) {
    if (n === 11 || n === 22 || (keep33 && n === 33)) break;
    n = digitSum(n);
    ladder.push(n);
  }
  return ladder;
}

/** Final value of a reduction (single digit, or a preserved master). */
export function reduce(n: number, keep33 = false): number {
  const l = reduceLadder(n, keep33);
  return l[l.length - 1];
}

/** Always land on a single digit 1-9, ignoring master preservation. Used for plane/meaning lookups. */
export function base(n: number): number {
  while (n > 9) n = digitSum(n);
  return n;
}

/** Digits of a date, keeping only 1-9 (zeros carry no plane). */
export function planeDigits(mm: number, dd: number, yy: number): number[] {
  return `${mm}${dd}${yy}`
    .split('')
    .map(Number)
    .filter((d) => d >= 1 && d <= 9);
}

/** Every digit of a date including zeros, for straight summing. */
export function allDigits(mm: number, dd: number, yy: number): number[] {
  return `${mm}${dd}${yy}`.split('').map(Number).filter((d) => !isNaN(d));
}
