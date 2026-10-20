/**
 * confirm-sheet.ts: the one confirmation the site uses before removing
 * anything a visitor keeps on this device.
 *
 * Replaces the browser's own confirm box, which looked like a warning from
 * the browser rather than part of the site and had buttons ("Cancel", "OK")
 * that did not say what they do. This sheet:
 *  - says exactly what will be removed, as a list
 *  - labels both buttons with what they do
 *  - starts with focus on the safe button, and Escape or a tap outside keeps
 *    everything
 *  - can offer one extra action (for example "Save a backup first") that runs
 *    without closing the sheet
 *
 * Styles live in tokens.css (.nw-sheet) so the sheet works on every page.
 */

export interface SheetOptions {
  title: string;
  items: string[];
  note?: string;
  confirmLabel: string;
  cancelLabel: string;
  extra?: { label: string; run: () => string | void };
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function confirmSheet(o: SheetOptions): Promise<boolean> {
  return new Promise((resolve) => {
    const dlg = document.createElement('dialog');
    dlg.className = 'nw-sheet';
    dlg.setAttribute('aria-labelledby', 'nw-sheet-title');
    dlg.innerHTML = `
      <div class="nw-sheet-in">
        <h2 class="nw-sheet-title" id="nw-sheet-title">${esc(o.title)}</h2>
        ${o.items.length ? `<ul class="nw-sheet-list">${o.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        ${o.note ? `<p class="nw-sheet-note">${esc(o.note)}</p>` : ''}
        ${o.extra ? `<p class="nw-sheet-note"><button type="button" class="nw-sheet-link" data-sheet-extra>${esc(o.extra.label)}</button> <span data-sheet-extra-msg aria-live="polite"></span></p>` : ''}
        <div class="nw-sheet-actions">
          <button type="button" class="nw-sheet-btn nw-sheet-btn--danger" data-sheet-yes>${esc(o.confirmLabel)}</button>
          <button type="button" class="nw-sheet-btn nw-sheet-btn--ghost" data-sheet-no>${esc(o.cancelLabel)}</button>
        </div>
      </div>`;
    document.body.appendChild(dlg);

    let done = false;
    const finish = (answer: boolean) => {
      if (done) return;
      done = true;
      dlg.close();
      dlg.remove();
      resolve(answer);
    };
    dlg.querySelector('[data-sheet-yes]')!.addEventListener('click', () => finish(true));
    dlg.querySelector('[data-sheet-no]')!.addEventListener('click', () => finish(false));
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); finish(false); });
    // A tap on the dimmed area outside the sheet keeps everything.
    dlg.addEventListener('click', (e) => { if (e.target === dlg) finish(false); });
    if (o.extra) {
      dlg.querySelector('[data-sheet-extra]')!.addEventListener('click', () => {
        const said = o.extra!.run();
        if (said) dlg.querySelector('[data-sheet-extra-msg]')!.textContent = said;
      });
    }

    dlg.showModal();
    (dlg.querySelector('[data-sheet-no]') as HTMLButtonElement).focus();
  });
}
