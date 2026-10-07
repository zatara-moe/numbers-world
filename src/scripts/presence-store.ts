/**
 * presence-store.ts: the shared identity for the site.
 *
 * Holds the visitor's birth date in localStorage (their browser only, nothing
 * sent anywhere) and derives their Life Path and today's Personal Day from it.
 * Every tool and the header marker read from here, so the date is entered once
 * and the site carries it. Framework-free; safe to import into any island.
 *
 * Privacy: the only thing stored is the birth date. clear() removes it.
 */
import { masterReveal } from '../lib/numerology/master-reveal';
import { personalDay, personalYear } from '../lib/numerology/cycles';
import { meaningFor } from '../data/meanings';

const KEY = 'nw-birthdate';

export interface StoredDate {
  month: number;
  day: number;
  year: number;
}

export interface Presence {
  date: StoredDate;
  lifePath: number;
  lifePathTitle: string;
  personalDay: number;
  personalYear: number;
}

/** Read the raw stored date, or null if none / invalid. */
export function getStoredDate(): StoredDate | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredDate;
    if (
      typeof parsed.month === 'number' &&
      typeof parsed.day === 'number' &&
      typeof parsed.year === 'number'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

/** Store a birth date. Fires a 'nw-presence-change' event so the marker updates. */
export function setStoredDate(month: number, day: number, year: number): void {
  try {
    // Only announce a real change. Tools re-render when the date changes and
    // also store the date they render, so announcing an unchanged date
    // started a render loop (the calculator drew its result 44 times).
    const prev = getStoredDate();
    if (prev && prev.month === month && prev.day === day && prev.year === year) return;
    localStorage.setItem(KEY, JSON.stringify({ month, day, year }));
    window.dispatchEvent(new CustomEvent('nw-presence-change'));
  } catch {
    // Storage unavailable (private mode, etc.), fail quietly; the site still works.
  }
}

/** Forget the visitor. Clears the date and notifies listeners. */
export function clearStoredDate(): void {
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new CustomEvent('nw-presence-change'));
  } catch {
    // no-op
  }
}

/** The full derived presence, or null if no date is stored. Computed fresh so
 *  the Personal Day is always today's. */
export function getPresence(now = new Date()): Presence | null {
  const date = getStoredDate();
  if (!date) return null;
  const mr = masterReveal(date.month, date.day, date.year);
  return {
    date,
    lifePath: mr.lifePath,
    lifePathTitle: meaningFor(mr.lifePath).title,
    personalDay: personalDay(date.month, date.day, now),
    personalYear: personalYear(date.month, date.day, now.getFullYear()),
  };
}
