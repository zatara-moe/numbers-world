/**
 * date-bar.ts: the one line every reading tool shows once a date is known.
 *
 *   Reading for March 15, 1996 · Change
 *   Reading for July 4, 1958 · Back to mine      (while just looking)
 *
 * Neutral on purpose: it imports only date-store.ts, so numerology tools and
 * Astrology can both use it without crossing the firewall between them.
 */
import { getStoredDate, setStoredDate, setLookDate, clearLookDate, isLooking, type StoredDate } from './date-store';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** Human date, e.g. "March 4, 1990". */
export function formatStoredDate(d: StoredDate): string {
  return `${MONTHS[d.month - 1]} ${d.day}, ${d.year}`;
}

export interface ChipOptions {
  /** Kept for older callers; the bar now handles changes itself. */
  onChange?: () => void;
  /** Kept for older callers; the bar always shows the date. */
  compact?: boolean;
  /** Optional label, e.g. "You" on the compatibility card. */
  prefix?: string;
}

const MONTH_OPTS = MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('');

/**
 * "Change" opens the shared Month, Day, Year fields with two choices: save it
 * as your date, or just look at it in this tab without replacing yours. The
 * bar keeps itself up to date when the date changes anywhere on the page.
 * Returns null when no date is known.
 */
export function buildDateBar(opts: ChipOptions = {}): HTMLElement | null {
  if (!getStoredDate()) return null;
  const bar = document.createElement('div');
  bar.className = 'nw-datebar';
  bar.innerHTML = `
    <div class="nw-datebar-row">
      <span class="nw-datebar-who"><span class="nw-datebar-dot" aria-hidden="true"></span><span data-db-label></span></span>
      <button type="button" class="nw-datebar-act" data-db-act></button>
    </div>
    <form class="nw-datebar-panel" data-db-panel hidden novalidate>
      <p class="nw-datebar-q">Whose date?</p>
      <div class="nw-datefields">
        <select name="m" aria-label="Birth month"><option value="" selected disabled>Month</option>${MONTH_OPTS}</select>
        <input name="d" type="number" inputmode="numeric" min="1" max="31" placeholder="Day" aria-label="Birth day" />
        <input name="y" type="number" inputmode="numeric" min="1900" max="2100" placeholder="Year" aria-label="Birth year" />
      </div>
      <p class="nw-datebar-err" data-db-err hidden></p>
      <div class="nw-datebar-btns">
        <button type="submit" class="nw-datebar-btn" data-db-save>Save as my date</button>
        <button type="button" class="nw-datebar-btn nw-datebar-btn--ghost" data-db-look>Just look at this date</button>
        <button type="button" class="nw-datebar-cancel" data-db-cancel>Cancel</button>
      </div>
      <p class="nw-datebar-help">"Just look" reads someone else's date here without replacing yours.</p>
    </form>`;

  const label = bar.querySelector<HTMLElement>('[data-db-label]')!;
  const act = bar.querySelector<HTMLButtonElement>('[data-db-act]')!;
  const panel = bar.querySelector<HTMLFormElement>('[data-db-panel]')!;
  const err = bar.querySelector<HTMLElement>('[data-db-err]')!;

  const paint = () => {
    const d = getStoredDate();
    if (!d) { bar.hidden = true; return; }
    bar.hidden = false;
    const looking = isLooking();
    bar.classList.toggle('is-looking', looking);
    label.innerHTML = `${opts.prefix && !looking ? `${opts.prefix}: ` : 'Reading for '}<b>${formatStoredDate(d)}</b>`;
    act.textContent = looking ? 'Back to mine' : 'Change';
    panel.hidden = true;
  };
  const read = (): StoredDate | null => {
    const fd = new FormData(panel);
    const m = Number(fd.get('m')), d = Number(fd.get('d')), y = Number(fd.get('y'));
    if (!(m >= 1 && m <= 12 && d >= 1 && y >= 1900 && y <= 2100 && d <= new Date(y, m, 0).getDate())) {
      err.textContent = 'Please choose a month, and enter a real day and a four-digit year.';
      err.hidden = false;
      return null;
    }
    err.hidden = true;
    return { month: m, day: d, year: y };
  };

  act.addEventListener('click', () => {
    if (isLooking()) { clearLookDate(); return; }
    const d = getStoredDate()!;
    (panel.elements.namedItem('m') as HTMLSelectElement).value = String(d.month);
    (panel.elements.namedItem('d') as HTMLInputElement).value = String(d.day);
    (panel.elements.namedItem('y') as HTMLInputElement).value = String(d.year);
    err.hidden = true;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) (panel.elements.namedItem('m') as HTMLSelectElement).focus();
  });
  panel.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = read();
    if (d) { setStoredDate(d.month, d.day, d.year); paint(); }
  });
  bar.querySelector('[data-db-look]')!.addEventListener('click', () => {
    const d = read();
    if (d) { setLookDate(d.month, d.day, d.year); paint(); }
  });
  bar.querySelector('[data-db-cancel]')!.addEventListener('click', () => { panel.hidden = true; act.focus(); });

  const onChange = () => { if (!bar.isConnected) { window.removeEventListener('nw-presence-change', onChange); return; } paint(); };
  window.addEventListener('nw-presence-change', onChange);
  paint();
  return bar;
}

/** Older name for the date bar, kept so existing tools keep working. */
export function buildRecognitionChip(opts: ChipOptions = {}): HTMLElement | null {
  return buildDateBar(opts);
}

/**
 * Swap every <div data-nw-datebar> placeholder inside root for a live date
 * bar. Lets string-template pages (Astrology, Matrix, Planes, Story, Today)
 * place the bar without building elements by hand.
 */
export function mountDateBars(root: ParentNode = document, opts: ChipOptions = {}): void {
  root.querySelectorAll<HTMLElement>('[data-nw-datebar]').forEach((slot) => {
    const bar = buildDateBar({ ...opts, prefix: slot.dataset.prefix || opts.prefix });
    if (bar) slot.replaceWith(bar); else slot.remove();
  });
}

