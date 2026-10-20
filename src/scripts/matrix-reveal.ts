/**
 * matrix-reveal.ts (island), the Destiny Matrix reveal ceremony.
 *
 * Birth date in, the chart blooms from the center, and the reader opens outward
 * one ring at a time (the interface enforces the "do not read it all at once"
 * rule every guide states but none build in). Each position is self-labeled by
 * life-domain; each arcana is shown as a conscious/shadow pair, never a verdict.
 * Overlays (love line, money line, karmic tail) toggle one at a time.
 *
 * "Confident tool, honest frame": the reveal itself is unhedged. The single
 * honest line about the system's 2006 origin sits AFTER the reveal, framed as
 * credibility, linking to /matrix/method.
 *
 * Nothing is stored or sent. All computation is in-browser.
 */

import { computeMatrix, ARCANA, POSITIONS, type Matrix } from '../data/destiny-matrix';
import { getStoredDate, mountDateBars } from './presence-prefill';
import { setStoredDate } from './presence-store';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const CX = 210, CY = 210, R = 155;
const HUE: Record<string, string> = {
  E: 'var(--accent)',
  A: 'var(--soul)', C: 'var(--phys)', B: 'var(--mind)', D: 'var(--mind)',
  F: 'var(--mind)', G: 'var(--mind)', H: 'var(--mind)', I: 'var(--mind)',
};

interface Node { id: keyof Omit<Matrix,'tail'>; x: number; y: number; ring: 0|1|2; }
const LAYOUT: Node[] = [
  { id:'E', x:CX,          y:CY,          ring:0 },
  { id:'A', x:CX,          y:CY-R,        ring:1 },
  { id:'C', x:CX,          y:CY+R,        ring:1 },
  { id:'B', x:CX-R,        y:CY,          ring:1 },
  { id:'D', x:CX+R,        y:CY,          ring:1 },
  { id:'F', x:CX-R*0.62,   y:CY-R*0.62,   ring:2 },
  { id:'G', x:CX-R*0.62,   y:CY+R*0.62,   ring:2 },
  { id:'H', x:CX+R*0.62,   y:CY+R*0.62,   ring:2 },
  { id:'I', x:CX+R*0.62,   y:CY-R*0.62,   ring:2 },
];

class MatrixReveal extends HTMLElement {
  private m: Matrix | null = null;
  private ring: 0|1|2 = 0;
  private sel: string = 'E';
  private overlays = { love:false, money:false, tail:false };

  connectedCallback() {
    const stored = getStoredDate();
    if (stored) {
      this.launchReveal(stored.day, stored.month, stored.year);
    } else {
      this.renderIntro();
    }
    // Follow the shared date bar (Change, Just look, Back to mine).
    window.addEventListener('nw-presence-change', () => {
      const s = getStoredDate();
      if (s) this.launchReveal(s.day, s.month, s.year); else this.renderIntro();
    });
  }

  private formatDate(d: number, mo: number, y: number): string {
    return `${MONTHS[mo - 1]} ${d}, ${y}`;
  }

  private initialDob(): string {
    const s = getStoredDate();
    if (!s) return '';
    const mm = String(s.month).padStart(2, '0');
    const dd = String(s.day).padStart(2, '0');
    return `${s.year}-${mm}-${dd}`;
  }

  /** Skip the form, compute immediately, go straight to the chart. */
  private launchReveal(d: number, mo: number, y: number) {
    this.m = computeMatrix(d, mo, y);
    this.ring = 0; this.sel = 'E';
    this.renderStage(this.formatDate(d, mo, y));
    this.bindStage();
    this.render();
    this.showDetail('E');
  }

  private renderIntro() {
    this.innerHTML = `
      <div class="mx-intro">
        <p class="mx-intro-lede">Most calculators hand you forty numbers at once, then sell you the meaning. We start where the chart actually begins, at the center, and let you open outward when you are ready. Every position is named. Every arcana is shown as a pair, a conscious path and a shadow path, because none of them is a verdict.</p>
        <div class="mx-inline">
          <label class="mx-dob-label" for="mx-dob-input">Your date of birth</label>
          <input class="mx-dob" id="mx-dob-input" type="date" value="${this.initialDob()}" aria-label="Your date of birth" />
          <button class="mx-go" type="button">Show my matrix &rarr;</button>
        </div>
        <p class="mx-err" hidden aria-live="polite">Please enter your date of birth to continue.</p>
        <p class="mx-hint">Your date stays on this device. It is read here, in your browser, and never sent anywhere.</p>
      </div>`;

    const go = this.querySelector<HTMLButtonElement>('.mx-go')!;
    const dob = this.querySelector<HTMLInputElement>('.mx-dob')!;
    const err = this.querySelector<HTMLParagraphElement>('.mx-err')!;
    go.addEventListener('click', () => {
      if (!dob.value) {
        dob.classList.add('mx-dob--err');
        err.removeAttribute('hidden');
        dob.focus();
        return;
      }
      dob.classList.remove('mx-dob--err');
      err.setAttribute('hidden', '');
      const [y, mo, d] = dob.value.split('-').map(Number);
      setStoredDate(mo, d, y);
      this.launchReveal(d, mo, y);
    });
    dob.addEventListener('change', () => {
      if (dob.value) {
        dob.classList.remove('mx-dob--err');
        err.setAttribute('hidden', '');
      }
    });
  }

  /** Build the stage HTML. dateLabel is the formatted birth date shown in the chip. */
  private renderStage(dateLabel: string) {
    this.innerHTML = `
      <div data-nw-datebar></div>
      <div class="mx-cols">
        <div class="mx-col-left">
          <div class="mx-chart">
            <svg class="mx-lines" viewBox="0 0 420 420" aria-hidden="true"></svg>
            <div class="mx-nodes"></div>
          </div>
          <div class="mx-ringctl">
            <button class="mx-expand" type="button">Reveal the four directions &darr;</button>
            <p class="mx-ringlabel">Next: your four life directions</p>
          </div>
          <div class="mx-overlays" hidden>
            <span class="mx-ov-lab">Overlays</span>
            <button class="mx-ov" data-o="love" type="button">love line</button>
            <button class="mx-ov" data-o="money" type="button">money line</button>
            <button class="mx-ov" data-o="tail" type="button">karmic tail</button>
          </div>
        </div>
        <div class="mx-col-right">
          <div class="mx-detail" role="status" aria-live="polite"></div>
        </div>
      </div>
      <p class="mx-frame">
        Calculated transparently from your birth date. The Destiny Matrix was
        arranged in 2006 by Natalia Ladini from tarot, kabbalah, and numerology.
        Here you can see both its math and its age.
        <a href="/matrix/method/">See the method &rarr;</a>
        <a href="/matrix/vs-numerology/">Is this the same as numerology? &rarr;</a>
      </p>`;

    mountDateBars(this);
  }

  private bindStage() {
    this.querySelector('.mx-expand')!.addEventListener('click', () => {
      if (this.ring < 2) { this.ring++; this.render(); }
      if (this.ring === 1) {
        (this.querySelector<HTMLButtonElement>('.mx-expand'))!.innerHTML = 'Reveal the bridge points &darr;';
        this.querySelector('.mx-ringlabel')!.textContent = 'Next: the integration points';
      }
      if (this.ring === 2) {
        this.querySelector<HTMLButtonElement>('.mx-expand')!.hidden = true;
        this.querySelector('.mx-ringlabel')!.textContent = '';
        this.querySelector<HTMLDivElement>('.mx-overlays')!.removeAttribute('hidden');
      }
    });
    this.querySelectorAll<HTMLButtonElement>('.mx-ov').forEach((b) => {
      b.addEventListener('click', () => {
        const o = b.dataset.o as keyof typeof this.overlays;
        this.overlays[o] = !this.overlays[o];
        b.classList.toggle('is-on', this.overlays[o]);
        this.render();
      });
    });
  }

  private render() {
    if (!this.m) return;
    const nodesEl = this.querySelector('.mx-nodes')!;
    const linesEl = this.querySelector('.mx-lines')!;
    const chartEl = this.querySelector('.mx-chart')!;
    chartEl.setAttribute('data-ring', String(this.ring));

    let lines = '';

    // At ring 0, ghost dashed circles hint at where the outer rings will appear.
    if (this.ring === 0) {
      lines += `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="var(--border-strong)" stroke-dasharray="5 7" stroke-width="1.5" opacity="0.45"/>`;
      lines += `<circle cx="${CX}" cy="${CY}" r="${R * 0.62}" fill="none" stroke="var(--border)" stroke-dasharray="3 5" stroke-width="1" opacity="0.3"/>`;
    }

    if (this.ring >= 1) {
      lines += `<path d="M${CX},${CY-R} L${CX-R},${CY} L${CX},${CY+R} L${CX+R},${CY} Z" fill="none" stroke="var(--border-strong)" stroke-width="1"/>`;
    }
    if (this.overlays.love) {
      lines += `<line x1="${CX-R*0.62}" y1="${CY-R*0.62}" x2="${CX+R*0.62}" y2="${CY+R*0.62}" stroke="var(--phys)" stroke-width="2.5"/>`;
    }
    if (this.overlays.money) {
      lines += `<line x1="${CX+R*0.62}" y1="${CY-R*0.62}" x2="${CX-R*0.62}" y2="${CY+R*0.62}" stroke="var(--soul)" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    }
    linesEl.innerHTML = lines;

    let html = '';
    for (const n of LAYOUT) {
      const visible = n.ring <= this.ring;
      const meta = POSITIONS.find((p) => p.id === n.id)!;
      const val = this.m[n.id] as number;
      const sz = n.ring === 0 ? 58 : n.ring === 1 ? 46 : 38;
      const hue = HUE[n.id];
      const topPct = n.y / 420 * 100;
      html += `<button class="mx-node${visible ? '' : ' is-hidden'}${n.id === this.sel ? ' is-sel' : ''}"
        data-id="${n.id}" type="button"
        style="left:${(n.x/420*100).toFixed(2)}%;top:${topPct.toFixed(2)}%;width:${sz}px;height:${sz}px;--h:${hue};font-size:${n.ring===0?1.125:0.9375}rem;">${val}</button>`;
      if (visible && n.ring <= 1) {
        const baseLy = n.ring === 0 ? n.y + 44 : (n.y < CY ? n.y - 40 : n.y + 40);
        const lyPct = baseLy / 420 * 100;
        html += `<span class="mx-nlabel" style="left:${(n.x/420*100).toFixed(2)}%;top:${lyPct.toFixed(2)}%;">${meta.label}</span>`;
      }
    }
    if (this.overlays.tail) {
      const chips = this.m.tail.map((t) => `<span class="mx-tail-chip">${t}</span>`).join('');
      html += `<div class="mx-tail">${chips}</div>`;
    }
    nodesEl.innerHTML = html;
    nodesEl.querySelectorAll<HTMLButtonElement>('.mx-node').forEach((btn) => {
      btn.addEventListener('click', () => { this.sel = btn.dataset.id!; this.showDetail(this.sel); this.render(); });
    });
  }

  private showDetail(id: string) {
    if (!this.m) return;
    const meta = POSITIONS.find((p) => p.id === id)!;
    const val = this.m[id as keyof Omit<Matrix,'tail'>] as number;
    const a = ARCANA[val];
    const hue = HUE[id];
    this.querySelector('.mx-detail')!.innerHTML = `
      <div class="mx-d-head">
        <span class="mx-d-num" style="--h:${hue};">${val}</span>
        <span class="mx-d-titles">
          <span class="mx-d-name">${a.name}</span>
          <span class="mx-d-label">${meta.label} &middot; ${a.domain}</span>
        </span>
      </div>
      <p class="mx-d-blurb">${meta.blurb}</p>
      <div class="mx-d-paths">
        <div class="mx-d-path mx-d-conscious">
          <span class="mx-d-plab">Conscious path</span>
          <span class="mx-d-ptxt">${a.conscious}</span>
        </div>
        <div class="mx-d-path mx-d-shadow">
          <span class="mx-d-plab">Shadow path</span>
          <span class="mx-d-ptxt">${a.shadow}</span>
        </div>
      </div>
      <p class="mx-d-foot">Not a verdict. Both paths live in every position. This one only names where the work tends to be.</p>`;
  }
}

customElements.define('matrix-reveal', MatrixReveal);
