/**
 * date-form.ts: the one birth-date form used by the app screens.
 * Always starts empty. Nothing is saved until the person presses the button.
 */
import { setStoredDate } from './presence-store';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function dateFormHTML(opts: { button: string; inline?: boolean; label?: string }): string {
  return `
  <form class="app-dateform" novalidate data-dateform>
    <label class="app-row-main" for="df-m">${opts.label ?? 'When were you born?'}</label>
    <div class="app-date${opts.inline ? ' app-date--inline' : ''}" style="margin-top:10px">
      <select id="df-m" name="m" required aria-label="Birth month">
        <option value="" selected disabled>Month</option>
        ${MONTHS.map((mo, i) => `<option value="${i + 1}">${mo}</option>`).join('')}
      </select>
      <input name="d" type="number" inputmode="numeric" min="1" max="31" placeholder="Day" aria-label="Birth day" required />
      <input name="y" type="number" inputmode="numeric" min="1900" max="2100" placeholder="Year" aria-label="Birth year" required />
      ${opts.inline ? `<button type="submit" class="app-btn">${opts.button}</button>` : ''}
    </div>
    ${opts.inline ? '' : `<button type="submit" class="app-btn" style="margin-top:12px">${opts.button}</button>`}
    <p class="app-err" data-df-err hidden style="margin-top:8px"></p>
  </form>`;
}

/** Wire a rendered form. Calls onDone after a valid date is saved. */
export function wireDateForm(root: ParentNode, onDone: () => void): void {
  const form = root.querySelector<HTMLFormElement>('[data-dateform]');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const m = Number(fd.get('m'));
    const d = Number(fd.get('d'));
    const y = Number(fd.get('y'));
    const err = form.querySelector<HTMLElement>('[data-df-err]')!;
    const valid = m >= 1 && m <= 12 && d >= 1 && y >= 1900 && y <= 2100 && d <= new Date(y, m, 0).getDate();
    if (!valid) {
      err.textContent = 'Please choose a month, and enter a real day and a four-digit year.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    setStoredDate(m, d, y);
    onDone();
  });
}
