/**
 * date-field.ts: one way to give a birth date, on every page.
 *
 * Seven pages used the phone's own date picker (different on every device,
 * slow to scroll back to a birth year, unlike the rest of the site). This
 * script upgrades any <input type="date"> inside the page to the shared
 * Month, Day, Year fields the homepage uses, without touching each page's own
 * logic: the original input stays in the page as a hidden field and still
 * reads and writes "YYYY-MM-DD", so code that sets input.value to prefill, or
 * reads it on submit, keeps working.
 *
 * Forms marked data-nw-dated (Timeline, 2027, Peak years, Other numbers) also
 * get the shared date bar: once a date is known the form folds away and the
 * bar says whose reading it is, with Change and "Just look at this date".
 *
 * Loaded once from the layout; a MutationObserver catches pages that draw
 * their forms after load (Astrology, Matrix, the sign pages).
 */
import { buildDateBar } from './date-bar';
import { getStoredDate, getOwnDate, setLookDate, isLooking } from './date-store';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const valueDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!;
const pad = (n: number) => String(n).padStart(2, '0');
const ERR = 'Please choose a month, and enter a real day and a four-digit year.';

function validDate(m: number, d: number, y: number): boolean {
  return m >= 1 && m <= 12 && d >= 1 && y >= 1900 && y <= 2100 && d <= new Date(y, m, 0).getDate();
}

function enhance(input: HTMLInputElement): void {
  if (input.dataset.nwEnhanced) return;
  input.dataset.nwEnhanced = '1';
  const initial = input.value || input.getAttribute('value') || '';
  const baseId = input.id || `nwd-${Math.random().toString(36).slice(2, 8)}`;

  const wrap = document.createElement('div');
  wrap.className = 'nw-datefields';
  wrap.innerHTML = `
    <select id="${baseId}-m" aria-label="Birth month"><option value="" selected disabled>Month</option>${MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('')}</select>
    <input type="number" inputmode="numeric" min="1" max="31" placeholder="Day" aria-label="Birth day" />
    <input type="number" inputmode="numeric" min="1900" max="2100" placeholder="Year" aria-label="Birth year" />`;
  const err = document.createElement('p');
  err.className = 'nw-datefield-err';
  err.hidden = true;
  err.setAttribute('aria-live', 'polite');
  const [mSel, dIn, yIn] = wrap.querySelectorAll<HTMLInputElement>('select, input');

  input.before(wrap);
  wrap.after(err);
  input.type = 'hidden';
  input.removeAttribute('required');
  // Point any existing <label for> at the month field.
  if (input.id) document.querySelectorAll<HTMLLabelElement>(`label[for="${input.id}"]`).forEach((l) => (l.htmlFor = `${baseId}-m`));

  const fields = () => ({ m: Number(mSel.value), d: Number(dIn.value), y: Number(yIn.value) });
  const fill = (v: string) => {
    const [y, m, d] = v.split('-').map(Number);
    if (y && m && d) { mSel.value = String(m); dIn.value = String(d); yIn.value = String(y); }
    else { mSel.value = ''; dIn.value = ''; yIn.value = ''; }
  };
  // The hidden input keeps answering to .value as "YYYY-MM-DD".
  Object.defineProperty(input, 'value', {
    configurable: true,
    get() {
      const { m, d, y } = fields();
      return validDate(m, d, y) ? `${y}-${pad(m)}-${pad(d)}` : '';
    },
    set(v: string) {
      valueDesc.set!.call(input, v);
      fill(String(v || ''));
    },
  });
  if (initial) fill(initial);

  [mSel, dIn, yIn].forEach((el) => el.addEventListener('input', () => {
    err.hidden = true;
    const { m, d, y } = fields();
    if (validDate(m, d, y)) input.dispatchEvent(new Event('change', { bubbles: true }));
  }));

  // Same refusal, same words, as every other date form on the site.
  const form = input.closest('form');
  form?.addEventListener('submit', (e) => {
    const { m, d, y } = fields();
    if (!validDate(m, d, y)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      err.textContent = ERR;
      err.hidden = false;
      mSel.focus();
    }
  }, true);

  if (form && form.hasAttribute('data-nw-dated')) dated(form, input);
}

/** Fold a date form behind the shared date bar once a date is known. */
function dated(form: HTMLFormElement, input: HTMLInputElement): void {
  // A shared link that carries someone else's date opens as "just looking".
  const q = new URLSearchParams(location.search);
  const qm = Number(q.get('m')), qd = Number(q.get('d')), qy = Number(q.get('y'));
  const own = getOwnDate();
  if (own && validDate(qm, qd, qy) && !(own.month === qm && own.day === qd && own.year === qy)) setLookDate(qm, qd, qy);

  let bar: HTMLElement | null = null;
  const sync = () => {
    const d = getStoredDate();
    document.documentElement.classList.toggle('nw-has-date', !!d);
    // After "Back to mine", drop a shared link's date from the address so a
    // reload does not bring the other date back.
    if (!isLooking() && q.has('m') && q.has('d') && q.has('y')) {
      ['m', 'd', 'y'].forEach((k) => q.delete(k));
      const rest = q.toString();
      history.replaceState(null, '', location.pathname + (rest ? `?${rest}` : '') + location.hash);
    }
    if (!d) {
      form.hidden = false;
      bar?.remove();
      bar = null;
      return;
    }
    if (!bar) {
      bar = buildDateBar();
      if (bar) form.before(bar);
    }
    form.hidden = true;
    const want = `${d.year}-${pad(d.month)}-${pad(d.day)}`;
    if (input.value !== want) {
      input.value = want;
      form.requestSubmit();
    }
  };
  sync();
  window.addEventListener('nw-presence-change', sync);
}

function scan(root: ParentNode): void {
  root.querySelectorAll<HTMLInputElement>('main input[type="date"]:not([data-nw-keep])').forEach(enhance);
}

if (typeof window !== 'undefined') {
  const start = () => {
    scan(document);
    new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => { if (n instanceof HTMLElement) scan(n.parentElement ?? n); });
    }).observe(document.body, { childList: true, subtree: true });
  };
  // Module scripts run before DOMContentLoaded, in an order we do not control.
  // Waiting for it means every page script has attached its own handlers
  // before this one prefills or submits anything.
  if (document.readyState === 'complete') start();
  else document.addEventListener('DOMContentLoaded', start);
}
