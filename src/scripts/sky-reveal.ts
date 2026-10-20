/**
 * sky-reveal.ts (island): the sky on the day you were born.
 *
 * FIREWALL: astrology only. The birth date comes from date-store.ts, the
 * neutral store both sides of the site share (your own date, or one you are
 * just looking at), so this file imports nothing from numerology. Nothing is
 * sent anywhere.
 *
 * Story order: the Sun on your birthday, two names
 * for it, why there are two, the Moon that day, then the sign pages.
 */
import { birthSky, degInSign, timedSky, localToUtc, signIndex, type BirthSky, type SignKey, type SignOnDay, type TimedSky } from '../lib/astrology/sky';
import { SIGN_BY_KEY, SIGNS, ELEMENT_MEANING, MODE_MEANING } from '../data/astrology/signs';
// Neutral shared pieces (no numerology): the visitor's dates, the date bar,
// and the site's one confirmation sheet.
import { getStoredDate, setStoredDate, getOwnDate, setLookDate } from './date-store';
import { mountDateBars } from './date-bar';
import { confirmSheet } from './confirm-sheet';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT = ['Ari', 'Tau', 'Gem', 'Can', 'Leo', 'Vir', 'Lib', 'Sco', 'Sag', 'Cap', 'Aqu', 'Pis'];

interface Born { month: number; day: number; year: number }

function readBorn(): Born | null {
  try {
    const q = new URLSearchParams(location.search);
    const m = Number(q.get('m')), d = Number(q.get('d')), y = Number(q.get('y'));
    if (m && d && y) return { month: m, day: d, year: y };
  } catch {}
  return getStoredDate();
}

/** Birth time and place, kept on this device only, tied to the birth date it was entered for. */
interface BornTime { date: string; h: number; m: number; place: string; lat: number; lng: number; tz: string }
const TIME_KEY = 'nw-birthtime';
const dateKey = (b: Born) => `${b.year}-${b.month}-${b.day}`;
function readTime(b: Born): BornTime | null {
  try {
    const t = JSON.parse(localStorage.getItem(TIME_KEY) || 'null');
    return t && t.date === dateKey(b) && typeof t.lat === 'number' ? t : null;
  } catch { return null; }
}
function saveTime(t: BornTime | null) {
  try { t ? localStorage.setItem(TIME_KEY, JSON.stringify(t)) : localStorage.removeItem(TIME_KEY); } catch {}
}
type City = [string, number, number, string];
let citiesPromise: Promise<City[]> | null = null;
const loadCities = () => (citiesPromise ??= fetch('/data/cities.json').then((r) => r.json()).catch(() => []));

/** Parashara's notes on the Moon's strongest, own and weakest signs. */
const MOON_NOTE: Partial<Record<SignKey, string>> = {
  taurus: 'Parashara counts Taurus as the Moon\'s exaltation, the sign where it is strongest.',
  cancer: 'Cancer is the Moon\'s own sign, where Parashara says it is at home.',
  scorpio: 'Parashara counts Scorpio as the Moon\'s fall, its weakest sign. Like any fall, other parts of a full chart can soften it.',
};

function saveBorn(b: Born) {
  setStoredDate(b.month, b.day, b.year);
}

const deg = (x: number) => `${Math.floor(x)}°`;
const name = (k: SignKey) => SIGN_BY_KEY[k].name;

/* ---------- drawings ---------- */

function wheel(sky: BirthSky, sunLon: number): string {
  const c = 150, rO = 138, rM = 108, rI = 78;
  // Chart convention: 0 degrees of Aries on the left, signs run counterclockwise.
  const pt = (lon: number, r: number) => {
    const a = (lon * Math.PI) / 180;
    return [c - r * Math.cos(a), c + r * Math.sin(a)];
  };
  const arc = (from: number, to: number, r1: number, r2: number) => {
    const [x1, y1] = pt(from, r1), [x2, y2] = pt(to, r1), [x3, y3] = pt(to, r2), [x4, y4] = pt(from, r2);
    return `M${x1},${y1} A${r1},${r1} 0 0 0 ${x2},${y2} L${x3},${y3} A${r2},${r2} 0 0 1 ${x4},${y4} Z`;
  };
  const wSign = Math.floor(sunLon / 30);
  const vLon = (sunLon - sky.gap + 360) % 360;
  const vSign = Math.floor(vLon / 30);
  let s = '';
  for (let k = 0; k < 12; k++) {
    const on = k === wSign;
    s += `<path d="${arc(k * 30, k * 30 + 30, rO, rM)}" class="sk-seg${on ? ' sk-seg-on' : ''}"/>`;
    const [lx, ly] = pt(k * 30 + 15, (rO + rM) / 2);
    s += `<text x="${lx}" y="${ly}" class="sk-lab${on ? ' sk-lab-on' : ''}">${SHORT[k]}</text>`;
  }
  for (let k = 0; k < 12; k++) {
    const from = k * 30 + sky.gap;
    const on = k === vSign;
    s += `<path d="${arc(from, from + 30, rM - 4, rI)}" class="sk-seg sk-seg-v${on ? ' sk-seg-von' : ''}"/>`;
    const [lx, ly] = pt(from + 15, (rM - 4 + rI) / 2);
    s += `<text x="${lx}" y="${ly}" class="sk-lab sk-lab-v${on ? ' sk-lab-on' : ''}">${SHORT[k]}</text>`;
  }
  const [sx, sy] = pt(sunLon, rO + 4);
  const [ix, iy] = pt(sunLon, rI - 8);
  s += `<line x1="${ix}" y1="${iy}" x2="${sx}" y2="${sy}" class="sk-sunline"/>`;
  const [dx, dy] = pt(sunLon, rI - 22);
  s += `<circle cx="${dx}" cy="${dy}" r="9" class="sk-sun"/>`;
  s += `<text x="${c}" y="${c - 6}" class="sk-mid">Sun</text><text x="${c}" y="${c + 14}" class="sk-mid sk-mid-s">${deg(degInSign(sunLon))} ${name(SIGNS[wSign].key)}</text>`;
  return `<svg class="sk-wheel" viewBox="0 0 300 300" role="img" aria-label="The zodiac wheel with the Sun's position in both zodiacs">${s}</svg>`;
}

function moonDrawing(angle: number): string {
  const c = 40, r = 34;
  const cos = Math.cos((angle * Math.PI) / 180);
  const rx = Math.abs(cos) * r;
  const waxing = angle < 180;
  let d: string;
  if (waxing) {
    d = `M${c},${c - r} A${r},${r} 0 0 1 ${c},${c + r} A${rx},${r} 0 0 ${cos > 0 ? 0 : 1} ${c},${c - r} Z`;
  } else {
    d = `M${c},${c - r} A${r},${r} 0 0 0 ${c},${c + r} A${rx},${r} 0 0 ${cos > 0 ? 1 : 0} ${c},${c - r} Z`;
  }
  return `<svg class="sk-moon" viewBox="0 0 80 80" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" class="sk-moon-dark"/><path d="${d}" class="sk-moon-lit"/></svg>`;
}

/* ---------- the reveal ---------- */

class SkyReveal extends HTMLElement {
  private born: Born | null = null;
  private sky: BirthSky | null = null;
  private pick: { western: 'first' | 'last'; vedic: 'first' | 'last' } = { western: 'first', vedic: 'first' };
  private time: BornTime | null = null;
  private timed: TimedSky | null = null;

  connectedCallback() {
    // A shared link that carries someone else's date opens as "just looking",
    // so the date bar can say whose sky this is and offer "Back to mine".
    try {
      const q = new URLSearchParams(location.search);
      const m = Number(q.get('m')), d = Number(q.get('d')), y = Number(q.get('y'));
      const own = getOwnDate();
      if (own && m && d && y && !(own.month === m && own.day === d && own.year === y)) setLookDate(m, d, y);
    } catch {}
    const b = readBorn();
    if (b) this.reveal(b); else this.renderForm();
    window.addEventListener('nw-presence-change', () => {
      const nb = getStoredDate();
      if (!nb) { this.born = null; document.body.classList.remove('sk-revealed'); this.renderForm(); return; }
      const cur = this.born;
      if (!cur || cur.month !== nb.month || cur.day !== nb.day || cur.year !== nb.year) this.reveal(nb);
    });
  }

  private renderForm() {
    const b = this.born;
    const v = b ? `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')}` : '';
    this.innerHTML = `
      <form class="sk-form">
        <label for="sk-date">Your birth date</label>
        <div class="sk-form-row">
          <input id="sk-date" type="date" min="1900-01-01" max="2100-12-31" value="${v}" required />
          <button type="submit">Show my sky</button>
        </div>
        <p class="sk-hint">Worked out here, in your browser. Your date stays on this device.</p>
      </form>`;
    this.querySelector('form')!.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (this.querySelector('#sk-date') as HTMLInputElement).value;
      if (!val) return;
      const [y, m, d] = val.split('-').map(Number);
      const nb = { month: m, day: d, year: y };
      saveBorn(nb);
      this.reveal(nb);
    });
  }

  private reveal(b: Born) {
    this.born = b;
    this.sky = birthSky(b.year, b.month, b.day);
    this.pick = { western: 'first', vedic: 'first' };
    this.setTime(readTime(b));
    this.render();
  }

  /** Apply a birth time: compute the timed sky and settle any crossing-day pick. */
  private setTime(t: BornTime | null) {
    this.time = t;
    this.timed = null;
    if (!t || !this.born) return;
    const at = localToUtc(this.born.year, this.born.month, this.born.day, t.h, t.m, t.tz);
    this.timed = timedSky(at, t.lat, t.lng);
    for (const w of ['western', 'vedic'] as const) {
      const s = this.sky![w];
      if (s.switchAt) this.pick[w] = at < s.switchAt ? 'first' : 'last';
    }
  }

  private chosen(s: SignOnDay, which: 'western' | 'vedic'): SignKey {
    return s.first === s.last ? s.first : this.pick[which] === 'first' ? s.first : s.last;
  }

  private switchLine(s: SignOnDay, label: string): string {
    if (!s.switchAt) return '';
    if (this.timed) return `<p class="sk-switch">Your birthday is a crossing day in the ${label} zodiac. Your birth time puts your Sun in ${name(this.pick[label === 'Western' ? 'western' : 'vedic'] === 'first' ? s.first : s.last)}.</p>`;
    const when = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(s.switchAt);
    return `<p class="sk-switch">Your birthday is a crossing day. In the ${label} zodiac, the Sun moved from ${name(s.first)} into ${name(s.last)} on ${when} (in your device's time zone). Born before then: ${name(s.first)}. Born after: ${name(s.last)}. Pick the one that fits on the card below.</p>`;
  }

  private card(which: 'western' | 'vedic'): string {
    const sky = this.sky!;
    const s = sky[which];
    const k = this.chosen(s, which);
    const r = SIGN_BY_KEY[k];
    const pills = s.first !== s.last && !this.timed
      ? `<div class="sk-pills" role="group" aria-label="Pick by birth time">
          <button type="button" data-w="${which}" data-p="first" aria-pressed="${this.pick[which] === 'first'}" class="sk-pill${this.pick[which] === 'first' ? ' is-on' : ''}">Before: ${name(s.first)}</button>
          <button type="button" data-w="${which}" data-p="last" aria-pressed="${this.pick[which] === 'last'}" class="sk-pill${this.pick[which] === 'last' ? ' is-on' : ''}">After: ${name(s.last)}</button>
        </div>`
      : '';
    const facts = which === 'western'
      ? `${r.western.element} sign: ${ELEMENT_MEANING[r.western.element]} · ${r.western.mode}: ${MODE_MEANING[r.western.mode]}`
      : `${r.vedic.sanskrit} in Sanskrit · ruled by ${r.vedic.lord}`;
    const line = which === 'western' ? r.western.oneLine : r.vedic.sunShort;
    return `
      <div class="sk-card sk-card-${which}">
        <span class="sk-card-lab">${which === 'western' ? 'Western · counted from the seasons' : 'Vedic · counted from the stars'}</span>
        ${pills}
        <span class="sk-card-name">${r.name}</span>
        <span class="sk-card-sym">${r.symbol}</span>
        <p class="sk-card-line">${line}</p>
        <p class="sk-card-facts">${facts}</p>
        <a class="sk-card-go" href="/astrology/${k}/#${which === 'western' ? 'western' : 'sun-vedic'}">Read ${r.name}, ${which === 'western' ? 'the Western way' : 'the Vedic way'} &rarr;</a>
      </div>`;
  }

  private timeForm(): string {
    return `
      <details class="sk-time">
        <summary>Add your birth time to see your Moon sign and rising sign</summary>
        <form class="sk-time-form" autocomplete="off">
          <label for="sk-time">Time of birth</label>
          <input id="sk-time" type="time" required value="${this.time ? `${String(this.time.h).padStart(2, '0')}:${String(this.time.m).padStart(2, '0')}` : ''}" />
          <label for="sk-place">Place of birth</label>
          <input id="sk-place" type="text" placeholder="Start typing a city" aria-autocomplete="list" aria-controls="sk-place-list" required value="${this.time ? this.time.place.replace(/"/g, '&quot;') : ''}" />
          <div id="sk-place-list" class="sk-place-list" role="listbox" aria-label="Matching cities"></div>
          <p class="sk-hint">Not listed? Pick the nearest larger city in the same time zone. Close is close enough for the rising sign. Your time and place stay on this device.</p>
          <p class="sk-time-err" role="alert" hidden>Pick a city from the list so the time zone is right.</p>
          <button type="submit">Show my Moon and rising</button>
        </form>
      </details>`;
  }

  private timedSection(): string {
    const t = this.timed!, bt = this.time!;
    const sunW = SIGN_BY_KEY[this.chosen(this.sky!.western, 'western')];
    const moonW = SIGN_BY_KEY[SIGNS[signIndex(t.moonW)].key], ascW = SIGN_BY_KEY[SIGNS[signIndex(t.ascW)].key];
    const moonV = SIGN_BY_KEY[SIGNS[signIndex(t.moonV)].key], ascV = SIGN_BY_KEY[SIGNS[signIndex(t.ascV)].key];
    const arch = (r: typeof sunW) => r.western.archetypes[0].replace(/^The /, '').toLowerCase();
    const near = (lon: number, thr: number) => {
      const d = degInSign(lon);
      if (d < thr) return SIGNS[(signIndex(lon) + 11) % 12].name;
      if (d > 30 - thr) return SIGNS[(signIndex(lon) + 1) % 12].name;
      return null;
    };
    const edges = [
      [near(t.moonW, 0.3), 'Western Moon'], [near(t.ascW, 2), 'Western rising sign'],
      [near(t.moonV, 0.3), 'Vedic Moon'], [near(t.ascV, 2), 'Vedic rising sign'],
    ].filter(([n]) => n).map(([n, what]) => `your ${what} could be ${n}`);
    const hh = `${bt.h % 12 || 12}:${String(bt.m).padStart(2, '0')} ${bt.h < 12 ? 'AM' : 'PM'}`;
    const row = (lab: string, r: typeof sunW, hash: string, extra = '') =>
      `<li><span class="sk-tri-lab">${lab}</span><a href="/astrology/${r.key}/#${hash}">${r.name}</a>${extra}</li>`;
    return `
      <section class="sk-step" id="moon-rising">
        <span class="sk-n">5</span>
        <h2>Your Moon and rising sign</h2>
        <p class="sk-cap">Born at ${hh} in ${bt.place}. <button type="button" class="sk-time-edit">Change</button> <button type="button" class="sk-time-forget">Forget my birth time</button></p>
        <div class="sk-cards">
          <div class="sk-card sk-card-western">
            <span class="sk-card-lab">Western · read through Forrest</span>
            <p class="sk-tri">The ${arch(sunW)}, with the soul of the ${arch(moonW)}, wearing the mask of the ${arch(ascW)}.</p>
            <ul class="sk-trilist">
              ${row('Sun', sunW, 'western')}
              ${row('Moon', moonW, 'western')}
              ${row('Rising', ascW, 'western')}
            </ul>
            <p class="sk-card-facts">Forrest reads the Sun as who you are becoming, the Moon as the soul underneath, and the rising sign as the mask: the style people meet first.</p>
          </div>
          <div class="sk-card sk-card-vedic">
            <span class="sk-card-lab">Vedic · read through Parashara</span>
            <ul class="sk-trilist">
              ${row('Moon sign (Rashi)', moonV, 'sun-vedic', ` <span class="sk-tri-sub">${moonV.vedic.sanskrit}</span>`)}
              ${row('Rising sign (Lagna)', ascV, 'sun-vedic', ` <span class="sk-tri-sub">${ascV.vedic.sanskrit}</span>`)}
              <li><span class="sk-tri-lab">Moon mansion (Nakshatra)</span><b>${t.nakshatra.name}</b> <span class="sk-tri-sub">ruled by ${t.nakshatra.lord}, quarter ${t.nakshatra.pada} of 4</span></li>
            </ul>
            ${MOON_NOTE[moonV.key] ? `<p class="sk-card-line">${MOON_NOTE[moonV.key]}</p>` : ''}
            <p class="sk-card-facts">The Moon sign is the one Vedic readers usually mean by "my sign." The rising sign sets where the chart begins. The Moon mansion is one of 27 slices of the Moon's path; its ruler sets the order of the planetary periods (dashas) in Parashara's system.</p>
          </div>
        </div>
        ${edges.length ? `<p class="sk-switch">Close to a sign change: if your birth time is off by a few minutes, ${edges.join(', and ')}.</p>` : ''}
      </section>`;
  }

  private bindTime() {
    const form = this.querySelector<HTMLFormElement>('.sk-time-form');
    const details = this.querySelector<HTMLDetailsElement>('.sk-time');
    if (form && details) {
      let picked: City | null = this.time ? [this.time.place, this.time.lat, this.time.lng, this.time.tz] : null;
      const place = form.querySelector<HTMLInputElement>('#sk-place')!;
      const list = form.querySelector<HTMLElement>('#sk-place-list')!;
      const err = form.querySelector<HTMLElement>('.sk-time-err')!;
      details.addEventListener('toggle', () => { if (details.open) loadCities(); });
      place.addEventListener('focus', () => loadCities());
      place.addEventListener('input', async () => {
        picked = null;
        const q = place.value.trim().toLowerCase();
        if (q.length < 2) { list.innerHTML = ''; return; }
        const all = await loadCities();
        const starts = all.filter((c) => c[0].toLowerCase().startsWith(q));
        const has = all.filter((c) => !c[0].toLowerCase().startsWith(q) && c[0].toLowerCase().includes(q));
        const hits = [...starts, ...has].slice(0, 8);
        list.innerHTML = hits.length
          ? hits.map((c, i) => `<button type="button" role="option" data-i="${i}">${c[0]}</button>`).join('')
          : '<p class="sk-hint">No match yet. Try the nearest larger city.</p>';
        list.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            picked = hits[Number(btn.dataset.i)];
            place.value = picked[0];
            list.innerHTML = '';
            err.hidden = true;
            form.querySelector<HTMLButtonElement>('button[type="submit"]')!.focus();
          });
        });
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const tv = form.querySelector<HTMLInputElement>('#sk-time')!.value;
        if (!picked) { err.hidden = false; place.focus(); return; }
        if (!tv) return;
        const [h, m] = tv.split(':').map(Number);
        const bt: BornTime = { date: dateKey(this.born!), h, m, place: picked[0], lat: picked[1], lng: picked[2], tz: picked[3] };
        saveTime(bt);
        this.setTime(bt);
        this.render();
        this.querySelector<HTMLElement>('#moon-rising')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    this.querySelector('.sk-time-forget')?.addEventListener('click', async () => {
      const ok = await confirmSheet({
        title: 'Forget your birth time?',
        items: ['Your birth time and place'],
        note: 'Your birth date stays. You can add the time again whenever you like.',
        confirmLabel: 'Forget my birth time',
        cancelLabel: 'Keep it',
      });
      if (!ok) return;
      saveTime(null);
      this.pick = { western: 'first', vedic: 'first' };
      this.setTime(null);
      this.render();
    });
    this.querySelector('.sk-time-edit')?.addEventListener('click', () => {
      this.timed = null;
      this.render();
      const d = this.querySelector<HTMLDetailsElement>('.sk-time');
      if (d) { d.open = true; this.querySelector<HTMLInputElement>('#sk-time')?.focus(); }
    });
  }

  private render() {
    const b = this.born!, sky = this.sky!;
    const dateLabel = `${MONTHS[b.month - 1]} ${b.day}, ${b.year}`;
    const w = sky.western, v = sky.vedic;
    const wKey = this.chosen(w, 'western'), vKey = this.chosen(v, 'vedic');
    const agree = wKey === vKey;
    // On a crossing day, draw the Sun just on the picked side of the line.
    let sunLon = w.lonNoon;
    if (w.switchAt) sunLon = (SIGNS.findIndex((x) => x.key === w.last) * 30 + (this.pick.western === 'first' ? -0.3 : 0.3) + 360) % 360;
    else if (v.switchAt) sunLon = (SIGNS.findIndex((x) => x.key === v.last) * 30 + sky.gap + (this.pick.vedic === 'first' ? -0.3 : 0.3) + 360) % 360;
    const sunSentence = w.first === w.last
      ? `On ${dateLabel}, the Sun stood <b>${deg(degInSign(sunLon))}</b> into <b>${name(w.first)}</b>, counting the Western way.`
      : `On ${dateLabel}, the Sun was crossing from <b>${name(w.first)}</b> into <b>${name(w.last)}</b>, counting the Western way.`;
    const yearsAligned = Math.round((sky.gap * 3600) / 50.28796);
    const alignedYear = b.year - yearsAligned;
    const vLon = (sunLon - sky.gap + 360) % 360;
    const lit = Math.round(sky.moon.lit * 100);
    const phase = sky.moon.phase;
    const article = /^[aeiou]/.test(phase) ? 'An' : 'A';

    this.innerHTML = `
      <div data-nw-datebar></div>

      <section class="sk-step">
        <span class="sk-n">1</span>
        <h2>The Sun on your birthday</h2>
        <p class="sk-big">${sunSentence}</p>
        ${wheel(sky, sunLon)}
        <p class="sk-cap">Outer ring: the Western zodiac. Inner ring: the Vedic zodiac. The line is the Sun, the same Sun in both.</p>
      </section>

      <section class="sk-step">
        <span class="sk-n">2</span>
        <h2>${agree ? 'Two traditions, one name' : 'Two traditions, two names'}</h2>
        ${this.switchLine(w, 'Western')}${this.switchLine(v, 'Vedic')}
        <p class="prose">${agree
          ? `Here the two traditions agree. Your Sun sits late enough in ${name(wKey)} that both zodiacs land on the same sign. That is true for about one person in five.`
          : `Most people know one sign. You have two. The Western tradition calls your Sun ${name(wKey)}. The Vedic tradition, from India, calls it ${name(vKey)}. Neither is a mistake. They are measuring from different starting points.`}</p>
        <p class="sk-note">In Vedic practice, people usually go by their Moon sign rather than their Sun sign. ${this.timed ? 'Yours is in step 5 below.' : 'The Moon sign needs a birth time, which you can add in step 4.'}</p>
        <div class="sk-cards">${this.card('western')}${this.card('vedic')}</div>
      </section>

      <section class="sk-step">
        <span class="sk-n">3</span>
        <h2>Why the names can differ</h2>
        <p class="prose">The Western zodiac is tied to the seasons. Its Aries always begins on the first day of spring. The Vedic zodiac is tied to the stars. The Earth wobbles slowly as it spins, so the seasons slide against the stars by about one degree every 72 years. The two zodiacs lined up around the year ${alignedYear > 0 ? alignedYear : `${-alignedYear} BCE`}. On your birthday they were <b>${sky.gap.toFixed(1)} degrees</b> apart, most of a sign.</p>
      </section>

      <section class="sk-step">
        <span class="sk-n">4</span>
        <h2>The Moon that day</h2>
        <div class="sk-moonrow">
          ${moonDrawing(sky.moon.angle)}
          <p class="prose">${article} ${phase} Moon, about <b>${lit}%</b> lit. The Moon moves fast, through a whole sign in a little over two days, so its sign depends on the hour you were born.</p>
        </div>
        ${this.timed ? '' : this.timeForm()}
      </section>
      ${this.timed ? this.timedSection() : ''}

      <details class="sk-how">
        <summary>How this is worked out</summary>
        <ul>
          <li>The Sun at noon UTC on ${dateLabel}: ${sunLon.toFixed(2)}° along the zodiac, which is ${degInSign(sunLon).toFixed(2)}° into ${name(SIGNS[Math.floor(sunLon / 30)].key)} (Western).</li>
          <li>The gap between the zodiacs that day (Lahiri ayanamsa): ${sky.gap.toFixed(2)}°. It is anchored to the value in Santhanam's Parashara translation, 23°37'51" on 17 February 1984, and grows at the standard rate of precession.</li>
          <li>Vedic position: ${sunLon.toFixed(2)}° &minus; ${sky.gap.toFixed(2)}° = ${vLon.toFixed(2)}°, which is ${degInSign(vLon).toFixed(2)}° into ${name(SIGNS[Math.floor(vLon / 30)].key)}.</li>
          <li>Moon: ${Math.round(sky.moon.angle)}° past new, ${lit}% lit, at noon UTC.</li>
          <li>Positions come from astronomy-engine, an open-source astronomy library, run in your browser.</li>
        </ul>
      </details>`;

    this.bindTime();
    if (location.hash !== '#why') document.body.classList.add('sk-revealed');
    mountDateBars(this);
    this.querySelectorAll<HTMLButtonElement>('.sk-pill').forEach((p) => {
      p.addEventListener('click', () => {
        const w = p.dataset.w as 'western' | 'vedic', which = p.dataset.p as 'first' | 'last';
        this.pick[w] = which;
        this.render();
        this.querySelector<HTMLButtonElement>(`.sk-pill[data-w="${w}"][data-p="${which}"]`)?.focus();
      });
    });
  }
}

customElements.define('sky-reveal', SkyReveal);
