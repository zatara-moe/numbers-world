/**
 * presence-prefill.ts: the shared "the site already knows you" layer.
 *
 * Every personal tool (the calculator reveal, blueprint, your-grid, matrix,
 * planes, one side of compatibility) uses these helpers so the birth date is
 * entered once and carried everywhere. This is the code half of the
 * capture-and-carry contract; presence-store.ts is the storage half.
 *
 * Two things live here:
 *   1. buildRecognitionChip() renders the "Using the date you entered / change"
 *      pill, framed as memory not as a stored record, matching the header marker.
 *   2. onPresenceChange() lets a tool re-render when the date changes anywhere
 *      else on the page (the marker, another tool), so nothing goes stale.
 *
 * Framework-free. No animation, no scroll side effects. Descriptive copy only.
 */

import { getStoredDate, type StoredDate } from './presence-store';
export { buildDateBar, buildRecognitionChip, mountDateBars, type ChipOptions } from './date-bar';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Human date, e.g. "March 4, 1990". */
export function formatStoredDate(d: StoredDate): string {
  return `${MONTHS[d.month - 1]} ${d.day}, ${d.year}`;
}

/** Read the stored date if present, else null. Re-exported so tools import one file. */
export { getStoredDate };
export type { StoredDate };

/**
 * Subscribe to date changes from anywhere (marker, another tool). Returns an
 * unsubscribe function. Tools use this so a change in one place refreshes them.
 */
export function onPresenceChange(handler: () => void): () => void {
  window.addEventListener('nw-presence-change', handler);
  return () => window.removeEventListener('nw-presence-change', handler);
}
