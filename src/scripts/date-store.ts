/**
 * date-store.ts: the visitor's dates, with no reading logic attached.
 *
 * Shared by both sides of the site's firewall. Numerology pages reach it
 * through presence-store.ts; Astrology imports it directly, so it must never
 * import numerology or astrology code.
 *
 * Two dates, one rule:
 *   - your own date lives in localStorage ("nw-birthdate") and is what the
 *     header, the homepage and Me always show.
 *   - a "just looking" date (someone else's, from the date bar's "Just look at
 *     this date") lives in sessionStorage ("nw-lookdate"), ends when the tab
 *     closes, and never replaces yours. While it is set, every reading tool
 *     reads it instead, and the date bar says "Back to mine".
 * getStoredDate() returns the date being read right now (looking, else own).
 */

const KEY = 'nw-birthdate';
const LOOK_KEY = 'nw-lookdate';

export interface StoredDate {
  month: number;
  day: number;
  year: number;
}

function parse(raw: string | null): StoredDate | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as StoredDate;
    return typeof p.month === 'number' && typeof p.day === 'number' && typeof p.year === 'number' ? p : null;
  } catch {
    return null;
  }
}
const same = (a: StoredDate | null, m: number, d: number, y: number) => !!a && a.month === m && a.day === d && a.year === y;

/** The visitor's own saved date, ignoring any "just looking" date. */
export function getOwnDate(): StoredDate | null {
  try { return parse(localStorage.getItem(KEY)); } catch { return null; }
}

/** The "just looking" date for this tab, or null. */
export function getLookDate(): StoredDate | null {
  try { return parse(sessionStorage.getItem(LOOK_KEY)); } catch { return null; }
}

/** True while the visitor is reading someone else's date. */
export function isLooking(): boolean {
  return getLookDate() !== null;
}

/** Read someone else's date in this tab without replacing your own. */
export function setLookDate(month: number, day: number, year: number): void {
  try {
    const own = getOwnDate();
    if (same(own, month, day, year)) { clearLookDate(); return; }
    if (same(getLookDate(), month, day, year)) return;
    sessionStorage.setItem(LOOK_KEY, JSON.stringify({ month, day, year }));
    window.dispatchEvent(new CustomEvent('nw-presence-change'));
  } catch { /* fine */ }
}

/** Stop looking and go back to your own date. */
export function clearLookDate(): void {
  try {
    if (sessionStorage.getItem(LOOK_KEY) === null) return;
    sessionStorage.removeItem(LOOK_KEY);
    window.dispatchEvent(new CustomEvent('nw-presence-change'));
  } catch { /* fine */ }
}

/** The date being read right now: the "just looking" date if set, else your own. */
export function getStoredDate(): StoredDate | null {
  return getLookDate() ?? getOwnDate();
}

/** Store a birth date. Fires a 'nw-presence-change' event so the marker updates. */
export function setStoredDate(month: number, day: number, year: number): void {
  try {
    // Only announce a real change. Tools re-render when the date changes and
    // also store the date they render, so announcing an unchanged date
    // started a render loop (the calculator drew its result 44 times).
    // While looking at someone else's date, tools that re-store the date they
    // render must never write it over the visitor's own.
    if (same(getLookDate(), month, day, year)) return;
    const prev = getOwnDate();
    if (same(prev, month, day, year)) { clearLookDate(); return; }
    try { sessionStorage.removeItem(LOOK_KEY); } catch { /* fine */ }
    localStorage.setItem(KEY, JSON.stringify({ month, day, year }));
    window.dispatchEvent(new CustomEvent('nw-presence-change'));
  } catch {
    // Storage unavailable (private mode, etc.), fail quietly; the site still works.
  }
}

/** Forget your own date. Clears it and notifies listeners. */
export function clearStoredDate(): void {
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new CustomEvent('nw-presence-change'));
  } catch {
    // no-op
  }
}
