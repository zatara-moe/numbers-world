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
 * Has this session already been shown a recognition chip? The first chip in a
 * session teaches the model ("using the date you entered"); later ones are the
 * compact form (just the date). Kept in memory, not storage, so it resets per
 * visit rather than being a permanent flag.
 */
let recognitionShownThisSession = false;

export interface ChipOptions {
  /** Called when the visitor clicks "change". The tool swaps its reading back
   *  to its own date form. Inline swap, never a route jump. */
  onChange: () => void;
  /** Force the compact form (date only). Defaults to the session-aware choice. */
  compact?: boolean;
  /** Optional label prefix, e.g. "You" on the compatibility card. */
  prefix?: string;
}

/**
 * Build the recognition chip element. First call in a session reads
 * "Using the date you entered - change"; later calls read "March 4, 1990 - change".
 * Returns null if no date is stored (nothing to recognize).
 */
export function buildRecognitionChip(opts: ChipOptions): HTMLElement | null {
  const date = getStoredDate();
  if (!date) return null;

  const compact = opts.compact ?? recognitionShownThisSession;
  recognitionShownThisSession = true;

  const chip = document.createElement('div');
  chip.className = 'nw-recog-chip';

  const icon = document.createElement('span');
  icon.className = 'nw-recog-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '\u25CB'; // small ring, echoes the marker's avatar

  const label = document.createElement('span');
  label.className = 'nw-recog-label';
  const dateStr = formatStoredDate(date);
  if (compact) {
    label.textContent = opts.prefix ? `${opts.prefix} \u00b7 ${dateStr}` : dateStr;
  } else {
    label.textContent = opts.prefix
      ? `${opts.prefix} \u00b7 ${dateStr}`
      : 'Using the date you entered';
  }

  const change = document.createElement('button');
  change.type = 'button';
  change.className = 'nw-recog-change';
  change.textContent = 'change';
  change.addEventListener('click', opts.onChange);

  chip.append(icon, label, change);

  // If we showed the teaching phrasing, tuck the actual date in a title so it is
  // still inspectable without cluttering the first-seen chip.
  if (!compact && !opts.prefix) chip.title = dateStr;

  return chip;
}

/**
 * Subscribe to date changes from anywhere (marker, another tool). Returns an
 * unsubscribe function. Tools use this so a change in one place refreshes them.
 */
export function onPresenceChange(handler: () => void): () => void {
  window.addEventListener('nw-presence-change', handler);
  return () => window.removeEventListener('nw-presence-change', handler);
}
