/**
 * notes-store.ts: private notes, one per chapter of life, kept only in this
 * browser (localStorage key "nw-notes"). Nothing is sent anywhere.
 *
 * Notes belong to a birth date, so changing the date never mixes two people's
 * notes on a shared device. A backup file carries the date, the notes and the
 * reader's display choices, so they can move to another device without an
 * account.
 */
import { getStoredDate, setStoredDate } from './presence-store';

const KEY = 'nw-notes';
const BACKUP_KIND = 'numbers-world-backup';

export type ChapterKey = 'c1' | 'c2' | 'c3' | 'c4';
export interface DateNotes {
  c1?: string;
  c2?: string;
  c3?: string;
  c4?: string;
  /** Last change, ISO date. */
  updated?: string;
}
type AllNotes = Record<string, DateNotes>;

export const dateKey = (m: number, d: number, y: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

function readAll(): AllNotes {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? (parsed as AllNotes) : {};
  } catch {
    return {};
  }
}

function writeAll(all: AllNotes) {
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage full or blocked: notes stay on screen this visit only */
  }
}

export function getNotes(key: string): DateNotes {
  return readAll()[key] ?? {};
}

export function setNote(key: string, chapter: ChapterKey, text: string) {
  const all = readAll();
  const cur = { ...(all[key] ?? {}) };
  if (text.trim()) cur[chapter] = text;
  else delete cur[chapter];
  cur.updated = new Date().toISOString().slice(0, 10);
  all[key] = cur;
  writeAll(all);
}

export function noteCount(key: string): number {
  const n = getNotes(key);
  return (['c1', 'c2', 'c3', 'c4'] as ChapterKey[]).filter((c) => (n[c] ?? '').trim()).length;
}

/** Everything the site keeps on this device, as one backup object. */
export function makeBackup() {
  let summaryMode: string | null = null;
  let theme: string | null = null;
  let textSize: string | null = null;
  let birthTime: unknown = null;
  try {
    summaryMode = localStorage.getItem('nw-summary-mode');
    theme = localStorage.getItem('nw-theme');
    textSize = localStorage.getItem('nw-textsize');
    birthTime = JSON.parse(localStorage.getItem('nw-birthtime') || 'null');
  } catch { /* fine */ }
  return {
    kind: BACKUP_KIND,
    version: 1,
    saved: new Date().toISOString(),
    birthDate: getStoredDate(),
    notes: readAll(),
    birthTime,
    settings: { summaryMode, theme, textSize },
  };
}

/** Restore a backup file. Returns a plain sentence saying what happened. */
export function restoreBackup(data: unknown): { ok: boolean; message: string } {
  const b = data as ReturnType<typeof makeBackup>;
  if (!b || b.kind !== BACKUP_KIND) return { ok: false, message: 'That file is not a Numbers World backup.' };
  const all = readAll();
  let count = 0;
  for (const [k, v] of Object.entries(b.notes ?? {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !v || typeof v !== 'object') continue;
    all[k] = { ...(all[k] ?? {}), ...(v as DateNotes) };
    count += 1;
  }
  writeAll(all);
  const bd = b.birthDate;
  if (bd && bd.month && bd.day && bd.year) setStoredDate(bd.month, bd.day, bd.year);
  try {
    if (b.settings?.summaryMode) localStorage.setItem('nw-summary-mode', b.settings.summaryMode);
    if (b.settings?.theme) localStorage.setItem('nw-theme', b.settings.theme);
    if (b.settings?.textSize) localStorage.setItem('nw-textsize', b.settings.textSize);
    if (b.birthTime && typeof b.birthTime === 'object') localStorage.setItem('nw-birthtime', JSON.stringify(b.birthTime));
  } catch { /* fine */ }
  return { ok: true, message: `Restored${bd ? ' your birth date' : ''}${count ? `${bd ? ' and' : ''} notes for ${count} date${count > 1 ? 's' : ''}` : ''}.` };
}

/** Remove everything Numbers World keeps on this device. */
export function forgetEverything() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('nw-'))
      .forEach((k) => localStorage.removeItem(k));
  } catch { /* fine */ }
}
