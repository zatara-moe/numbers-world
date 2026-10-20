/**
 * forget.ts: the one way to forget, used by the header's "Forget me", the Me
 * page's "Forget everything", and Astrology's "Forget my birth time".
 *
 * Before this, the three behaved differently: the header removed only the
 * date (notes stayed behind), Me used the browser's confirm box, and Astrology
 * removed the birth time with no check. Now all three ask the same way and
 * say exactly what will go.
 */
import { confirmSheet } from './confirm-sheet';
import { getOwnDate, clearStoredDate, clearLookDate } from './date-store';
import { forgetEverything, makeBackup } from './notes-store';

const has = (k: string) => {
  try { return localStorage.getItem(k) !== null; } catch { return false; }
};

function noteTotal(): number {
  try {
    const all = JSON.parse(localStorage.getItem('nw-notes') || '{}') as Record<string, Record<string, string>>;
    let n = 0;
    for (const v of Object.values(all)) {
      for (const [k, t] of Object.entries(v ?? {})) if (/^c[1-4]$/.test(k) && String(t).trim()) n += 1;
    }
    return n;
  } catch { return 0; }
}

/** Download the backup file. Returns a short sentence for the sheet. */
export function downloadBackup(): string {
  const blob = new Blob([JSON.stringify(makeBackup(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `numbers-world-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  return 'Saved to your downloads.';
}

/** Ask, then remove everything Numbers World keeps on this device. */
export async function askForgetEverything(): Promise<boolean> {
  const items: string[] = [];
  const own = getOwnDate();
  if (own) items.push('Your birth date');
  const n = noteTotal();
  if (n) items.push(n === 1 ? 'Your 1 note' : `Your ${n} notes`);
  if (has('nw-birthtime')) items.push('Your birth time and place');
  if (has('nw-theme') || has('nw-summary-mode') || has('nw-textsize')) items.push('Your display choices');
  if (!items.length) items.push('Nothing is saved yet');
  const ok = await confirmSheet({
    title: 'Forget everything on this device?',
    items,
    note: 'Nothing was ever sent anywhere, so this is the only copy.',
    confirmLabel: 'Forget everything',
    cancelLabel: 'Keep everything',
    extra: own || n ? { label: 'Save a backup first', run: downloadBackup } : undefined,
  });
  if (!ok) return false;
  forgetEverything();
  clearLookDate();
  clearStoredDate();
  return true;
}

/** Ask, then remove only the astrology birth time and place. */
export async function askForgetBirthTime(): Promise<boolean> {
  return confirmSheet({
    title: 'Forget your birth time?',
    items: ['Your birth time and place'],
    note: 'Your birth date stays. You can add the time again whenever you like.',
    confirmLabel: 'Forget my birth time',
    cancelLabel: 'Keep it',
  });
}
