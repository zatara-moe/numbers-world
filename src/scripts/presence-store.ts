/**
 * presence-store.ts: the shared identity for the site.
 *
 * Holds the visitor's birth date in localStorage (their browser only, nothing
 * sent anywhere) and derives their Life Path and today's Personal Day from it.
 * Every tool and the header marker read from here, so the date is entered once
 * and the site carries it. Framework-free; safe to import into any island.
 *
 * Privacy: the only thing stored is the birth date. clear() removes it.
 *
 * The date handling itself (your own date, a "just looking" date) lives in
 * date-store.ts so both sides of the site share it; this file adds the
 * numerology view of the visitor (Life Path, Personal Day) on top.
 */
import { masterReveal } from '../lib/numerology/master-reveal';
import { personalDay, personalYear } from '../lib/numerology/cycles';
import { meaningFor } from '../data/meanings';

import { getOwnDate, type StoredDate } from './date-store';
export * from './date-store';

export interface Presence {
  date: StoredDate;
  lifePath: number;
  lifePathTitle: string;
  personalDay: number;
  personalYear: number;
}

/** The full derived presence, or null if no date is stored. Computed fresh so
 *  the Personal Day is always today's. */
export function getPresence(now = new Date()): Presence | null {
  const date = getOwnDate();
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
