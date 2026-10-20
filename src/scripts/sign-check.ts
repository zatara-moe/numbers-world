/**
 * sign-check.ts (island): "Is this your sign?" on each sign page.
 *
 * FIREWALL: astrology only. Reads and writes the date through date-store.ts,
 * the neutral store both sides share; imports nothing from numerology.
 *
 * Most visitors reach a sign page from search, so this is their first step in:
 * with a saved date it says at once whether this page is their Sun; without
 * one it asks for the birthday right here and answers in place.
 */
import { birthSky, type SignKey, type SignOnDay } from '../lib/astrology/sky';
import { SIGN_BY_KEY } from '../data/astrology/signs';

// The neutral shared store: your own date, or one you are just looking at.
import { getStoredDate, setStoredDate } from './date-store';
import { mountDateBars } from './date-bar';
interface Born { month: number; day: number; year: number }

const readBorn = (): Born | null => getStoredDate();
const saveBorn = (b: Born) => setStoredDate(b.month, b.day, b.year);

const nm = (k: SignKey) => SIGN_BY_KEY[k].name;
const link = (k: SignKey, hash: string) => `<a href="/astrology/${k}/#${hash}">${nm(k)}</a>`;
/** "Libra", or "Virgo or Libra" on a crossing day. */
const signText = (s: SignOnDay, hash: string) =>
  s.first === s.last ? link(s.first, hash) : `${link(s.first, hash)} or ${link(s.last, hash)} (it changed signs that day)`;
const has = (s: SignOnDay, k: SignKey) => s.first === k || s.last === k;

class SignCheck extends HTMLElement {
  connectedCallback() {
    const b = readBorn();
    if (b) this.answer(b); else this.ask();
    // Follow the shared date bar (Change, Just look, Back to mine).
    window.addEventListener('nw-presence-change', () => {
      const nb = readBorn();
      if (nb) this.answer(nb); else this.ask();
    });
  }

  private ask() {
    const name = nm(this.dataset.sign as SignKey);
    this.innerHTML = `
      <form class="sc sc-ask">
        <label for="sc-date">Is ${name} your sign? Enter your birthday:</label>
        <span class="sc-row">
          <input id="sc-date" type="date" min="1900-01-01" max="2100-12-31" required />
          <button type="submit">Check</button>
        </span>
      </form>`;
    this.querySelector('form')!.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (this.querySelector('#sc-date') as HTMLInputElement).value;
      if (!v) return;
      const [y, m, d] = v.split('-').map(Number);
      const b = { month: m, day: d, year: y };
      saveBorn(b);
      this.answer(b);
    });
  }

  private answer(b: Born) {
    const here = this.dataset.sign as SignKey;
    const sky = birthSky(b.year, b.month, b.day);
    const w = has(sky.western, here), v = has(sky.vedic, here);
    let msg: string;
    if (w && v) msg = `<b>This is your Sun sign in both traditions.</b>`;
    else if (w) msg = `<b>This is your Western Sun sign.</b> In the Vedic zodiac, your Sun is in ${signText(sky.vedic, 'sun-vedic')}.`;
    else if (v) msg = `<b>This is your Vedic Sun sign.</b> <a href="#sun-vedic">Read the Vedic part</a>. In the Western zodiac, your Sun is in ${signText(sky.western, 'western')}.`;
    else msg = `Your Sun is in ${signText(sky.western, 'western')} (Western) and ${signText(sky.vedic, 'sun-vedic')} (Vedic).`;
    this.innerHTML = `
      <div class="sc sc-answer${w || v ? ' sc-yes' : ''}" role="status">
        <p>${msg}</p>
        <div data-nw-datebar></div>
        <p class="sc-sub"><a href="/astrology/">See your whole sky &rarr;</a></p>
      </div>`;
    mountDateBars(this);
  }
}

customElements.define('sign-check', SignCheck);
