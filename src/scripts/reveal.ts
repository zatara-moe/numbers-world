/**
 * reveal.ts: the signature interaction, as a framework-free custom element.
 *
 * Beats (never skippable chrome, this is the trust differentiator):
 *   1. Show the date exactly as entered ("March 3, 1993").
 *   2. Transform it into its digits, caption "every number in your date, nothing added."
 *   3. Show the reduction as steps (28 -> 10 -> 1).
 *   4. Land on the result, the number, large, in Fraunces, with name + one line.
 * Only AFTER the number lands do patterns/planes appear, below, as optional depth.
 *
 * Ships as ONE island (client:visible). No framework runtime. Respects reduced motion.
 * All copy is descriptive: no "you will / you are / you must".
 */

import { masterReveal } from '../lib/numerology/master-reveal';
import { parse } from '../lib/numerology/structural-parser';
import { planeWeights, arrows as computeArrows, PLANE_NAME, PLANE_VERB, type Plane } from '../lib/numerology/planes';
import { meaningFor } from '../data/meanings';
import { facetsFor, LENS_META, type LensKey } from '../data/facets';
import { base } from '../lib/numerology/core';
import { buildPlaneGrid } from './plane-grid';
import { findIsolated, pivotFive } from '../lib/numerology/isolation';
import { notableCountReadings } from '../lib/numerology/count-readings';
import { setStoredDate, getStoredDate } from './presence-store';
import { buildRecognitionChip, onPresenceChange } from './presence-prefill';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const wait = (ms: number) =>
  new Promise<void>((r) => setTimeout(r, reducedMotion() ? 0 : ms));

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  cls?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

class NumberReveal extends HTMLElement {
  private monthSel!: HTMLSelectElement;
  private dayInput!: HTMLInputElement;
  private yearInput!: HTMLInputElement;
  private stage!: HTMLDivElement;
  private goBtn!: HTMLButtonElement;
  private chipSlot!: HTMLDivElement;
  private quiet = false;

  connectedCallback() {
    this.render();
    this.prefillFromStore();
    // If the date changes elsewhere (marker, another tool), refresh in place.
    onPresenceChange(() => this.prefillFromStore());
  }

  /** If the site already knows the visitor, fill the fields, show the
   *  recognition chip, and render the numbers quietly (no theatrics, no scroll).
   *  The signature animation is reserved for an active entry. */
  private prefillFromStore() {
    const stored = getStoredDate();
    if (!stored) {
      this.chipSlot.innerHTML = '';
      return;
    }
    this.monthSel.value = String(stored.month);
    this.dayInput.value = String(stored.day);
    this.yearInput.value = String(stored.year);

    this.chipSlot.innerHTML = '';
    const chip = buildRecognitionChip({
      onChange: () => {
        // Inline swap back to a blank form, focus it, no route jump.
        this.dayInput.value = '';
        this.yearInput.value = '';
        this.monthSel.selectedIndex = 0;
        this.stage.innerHTML = '';
        this.chipSlot.innerHTML = '';
        this.dayInput.focus();
      },
    });
    if (chip) this.chipSlot.appendChild(chip);

    this.quiet = true;
    void this.run(true).finally(() => { this.quiet = false; });
  }

  private render() {
    this.innerHTML = '';

    // Recognition chip slot: filled by prefillFromStore() when a date is known.
    this.chipSlot = el('div', 'reveal-chip-slot');
    this.append(this.chipSlot);

    const form = el('div', 'reveal-form');

    // Month
    const mWrap = el('div', 'field');
    const mLab = el('label', 'field-lab', 'Month');
    mLab.htmlFor = 'nr-month';
    this.monthSel = el('select', 'field-in');
    this.monthSel.id = 'nr-month';
    MONTHS.forEach((m, i) => {
      const o = el('option', undefined, m);
      o.value = String(i + 1);
      this.monthSel.appendChild(o);
    });
    mWrap.append(mLab, this.monthSel);

    // Day
    const dWrap = el('div', 'field');
    const dLab = el('label', 'field-lab', 'Day');
    dLab.htmlFor = 'nr-day';
    this.dayInput = el('input', 'field-in');
    this.dayInput.id = 'nr-day';
    this.dayInput.type = 'number';
    this.dayInput.min = '1';
    this.dayInput.max = '31';
    this.dayInput.placeholder = 'DD';
    this.dayInput.inputMode = 'numeric';
    dWrap.append(dLab, this.dayInput);

    // Year
    const yWrap = el('div', 'field');
    const yLab = el('label', 'field-lab', 'Year');
    yLab.htmlFor = 'nr-year';
    this.yearInput = el('input', 'field-in');
    this.yearInput.id = 'nr-year';
    this.yearInput.type = 'number';
    this.yearInput.min = '1900';
    this.yearInput.max = '2100';
    this.yearInput.placeholder = 'YYYY';
    this.yearInput.inputMode = 'numeric';
    yWrap.append(yLab, this.yearInput);

    this.goBtn = el('button', 'reveal-go', 'Show my numbers');
    this.goBtn.type = 'button';

    form.append(mWrap, dWrap, yWrap, this.goBtn);

    // Example chips, no dark patterns, just quick tries.
    const chips = el('div', 'reveal-chips');
    const examples: [string, number, number, number][] = [
      ['Try Mar 3 1993', 3, 3, 1993],
      ['Try Nov 27 2004', 11, 27, 2004],
      ['Try Jul 7 1990', 7, 7, 1990],
    ];
    examples.forEach(([label, m, d, y]) => {
      const c = el('button', 'reveal-chip', label);
      c.type = 'button';
      c.addEventListener('click', () => {
        this.monthSel.value = String(m);
        this.dayInput.value = String(d);
        this.yearInput.value = String(y);
        this.run();
      });
      chips.appendChild(c);
    });

    this.stage = el('div', 'reveal-stage');
    this.stage.setAttribute('aria-live', 'polite');

    this.goBtn.addEventListener('click', () => this.run());
    [this.dayInput, this.yearInput].forEach((inp) =>
      inp.addEventListener('keydown', (e) => {
        if ((e as KeyboardEvent).key === 'Enter') this.run();
      })
    );

    this.append(form, chips, this.stage);
  }

  private async run(quiet = false) {
    // On a quiet auto-render (returning visitor), collapse every beat delay to
    // zero so the numbers are simply present, not performed. Active entries
    // still get the full signature reveal.
    const beat = (ms: number) => (quiet ? Promise.resolve() : wait(ms));
    const m = +this.monthSel.value;
    const d = +this.dayInput.value;
    const y = +this.yearInput.value;
    if (!m || !d || !y || d < 1 || d > 31 || y < 1000 || y > 9999) {
      this.stage.innerHTML =
        '<p class="reveal-hint">Enter a day and a four-digit year to see the reduction.</p>';
      return;
    }

    const mr = masterReveal(m, d, y);
    const pr = parse(m, d, y);
    // Remember this date so the site carries it: the presence marker and every
    // tool read from here. Browser-only; the visitor can clear it any time.
    setStoredDate(m, d, y);
    this.stage.innerHTML = '';

    // BEAT 1, the date exactly as entered.
    const line1 = el('div', 'beat beat-input');
    line1.textContent = `${MONTHS[m - 1]} ${d}, ${y}`;
    this.stage.appendChild(line1);
    await this.appear(line1);

    // BEAT 2, digits, nothing added.
    const digWrap = el('div', 'beat beat-digits');
    const digits = `${m}${d}${y}`.split('');
    for (const ch of digits) {
      const s = el('span', 'digit', ch);
      digWrap.appendChild(s);
      await beat(60);
      s.classList.add('in');
    }
    const cap = el('div', 'beat-cap', 'every number in your date, nothing added');
    this.stage.append(digWrap, cap);
    await this.appear(cap);

    // BEAT 3, the reduction ladder.
    const ladder = mr.trace.finalTrace; // e.g. [28, 10, 1] or [17, 8]
    const sumParts = digits.join(' + ');
    const ladWrap = el('div', 'beat beat-ladder');
    const sumEl = el('span', 'ladder-sum', `${sumParts} = ${ladder[0]}`);
    ladWrap.appendChild(sumEl);
    await beat(120);
    sumEl.classList.add('in');
    for (let i = 1; i < ladder.length; i++) {
      const arrow = el('span', 'ladder-arrow', '\u2192');
      const step = el(
        'span',
        'ladder-step' + (i === ladder.length - 1 ? ' final' : ''),
        String(ladder[i])
      );
      ladWrap.append(arrow, step);
      await beat(220);
      arrow.classList.add('in');
      step.classList.add('in');
    }
    this.stage.appendChild(ladWrap);

    // BEAT 4, the result, large, in Fraunces. The number the user came for is first + largest.
    const lp = mr.lifePath;
    const plane = mr.plane;
    const meaning = meaningFor(lp);
    const result = el('div', 'beat beat-result');
    result.innerHTML = `
      <div class="result-numeral num-hero" style="color:var(--plane-${planeCss(plane)})">${lp}</div>
      <div class="result-meta">
        <div class="result-label">Life Path ${lp}${
          lp === mr.lifePathStrict ? '' : `<span class="result-alt">/${mr.lifePathStrict}</span>`
        }</div>
        <div class="result-name">${meaning.title}</div>
        <div class="result-plain">${meaning.plain}</div>
      </div>`;
    this.stage.appendChild(result);
    await this.appear(result);

    // Birthday number, the second table-stakes number, stated plainly.
    const bday = el('div', 'result-sub');
    const bdayNum = pr.dayNum;
    const bdayMeaning = meaningFor(bdayNum);
    bday.innerHTML = `<span class="sub-lab">Birthday number</span>
      <span class="sub-num num-hero" style="color:var(--plane-${planeCss(mr.plane)})">${bdayNum}</span>
      <span class="sub-txt">${bdayMeaning.title}, from the day you were born${
        bdayNum === base(d) ? '' : `, written ${d} \u2192 ${bdayNum}`
      }.</span>`;
    this.stage.appendChild(bday);
    await this.appear(bday);

    // ---- OPTIONAL DEPTH (below the number, never above it) ----
    const depth = el('div', 'reveal-depth');

    // Divergence / hidden masters callout (dual-lens honesty).
    if (mr.diverges) {
      const div = el('div', 'callout callout-lens');
      div.innerHTML = `<span class="callout-lab">Two readings</span>${mr.divergenceReason}`;
      depth.appendChild(div);
    }
    if (mr.hiddenMasters.length) {
      const hm = el('div', 'callout callout-master');
      const items = mr.hiddenMasters
        .map((h) => `<li>${h.note}</li>`)
        .join('');
      hm.innerHTML = `<span class="callout-lab">Master numbers in your date</span><ul>${items}</ul>`;
      depth.appendChild(hm);
    }

    // Structural findings, stated in words first.
    if (pr.structure.length) {
      const st = el('div', 'findings');
      st.innerHTML =
        `<h3 class="findings-h">What the structure shows</h3>` +
        pr.structure
          .map((s) => `<p class="finding">${s.detail}</p>`)
          .join('');
      depth.appendChild(st);
    }

    // ---- THREE-LENS MOMENT ----
    // Same number, three framings, all shown at once (no toggle). The three
    // planes are the teaching point, so we render all three rather than hide
    // two behind a tap. The fitting lens is marked from real grid weighting.
    const facet = facetsFor(lp);
    const lensKeys: LensKey[] = ['mind', 'phys', 'soul'];
    const planeToLens: Record<Plane, LensKey> = { mind: 'mind', phys: 'phys', soul: 'soul' };

    const weightsEarly = planeWeights(pr.counts);
    const dominantEarly = [...weightsEarly].sort((a, b) => b.count - a.count)[0];
    const fittingKey = planeToLens[dominantEarly.plane];

    const lens = el('div', 'three-lens-section');
    lens.innerHTML = `
      <div class="tl-eyebrow">Your ${meaning.title.replace(/^The /, '')} number, three ways</div>
      <h3 class="tl-h">The same number reads differently by plane</h3>
      <p class="tl-sub">Numerology sorts numbers across three planes: Mind, Soul, and Physical. Most people lean toward one. Here is your ${lp} in all three registers, with the one your chart leans toward marked.</p>
      <div class="tl-grid">
        ${lensKeys
          .map((k) => {
            const m = LENS_META[k];
            const fits = k === fittingKey;
            return `<div class="tl-card tl-card-${k}${fits ? ' tl-card-fits' : ''}">
              <span class="tl-card-label">${m.label} \u00B7 ${m.verb}${fits ? '<span class="tl-card-flag">Likely your lens</span>' : ''}</span>
              <p class="tl-card-lead">${facet[k].lead}</p>
              <p class="tl-card-body">${facet[k].body}</p>
            </div>`;
          })
          .join('')}
      </div>
      <p class="tl-note"><span class="tl-note-mark">\u25C6</span><span>Your chart leans ${PLANE_NAME[dominantEarly.plane]}, so the <strong>${LENS_META[fittingKey].label}</strong> lens is the one that likely fits you. Not a guess from anything you tapped; it is in your numbers.</span></p>`;
    depth.appendChild(lens);
    await this.appear(lens);

    // ---- THE GRID ----
    // Phillips' reading order: compounding first, then isolation, then arrows.
    // The 5-as-pivot is checked first since it governs isolation.
    const weights = planeWeights(pr.counts);
    const dominant = [...weights].sort((a, b) => b.count - a.count)[0];
    const filledCount = Object.values(pr.counts).filter((c) => c > 0).length;
    const masters = mr.hiddenMasters
      .filter((h) => h.location !== 'total')
      .map((h) => ({ value: h.value, cell: h.value === 11 ? 2 : h.value === 22 ? 4 : 6 }));

    // Compute all the readings before building the HTML.
    const allArrowFindings = computeArrows(pr.counts);
    const strengthArrows = allArrowFindings.filter((a) => a.kind === 'present');
    const weaknessArrows = allArrowFindings.filter((a) => a.kind === 'absent');
    const compounded = notableCountReadings(pr.counts);
    const isolated = findIsolated(pr.counts);
    const pivot = pivotFive(pr.counts);

    const pw = el('div', 'planes');

    // Lead-in sentence.
    const { svg: gridSvg, presentArrows, animate: animateGrid, highlightArrow } =
      buildPlaneGrid(pr.counts, {
        instant: reducedMotion(),
        masters,
        onArrowTap: (label) => showArrowDetail(label),
      });

    const leadParts: string[] = [];
    leadParts.push(
      `Your date fills ${filledCount} of nine cells, mostly on the ${PLANE_NAME[dominant.plane]} row.`
    );
    if (strengthArrows.length === 1) leadParts.push('One line of strength runs through the grid.');
    else if (strengthArrows.length > 1) leadParts.push(`${strengthArrows.length} lines of strength run through the grid.`);
    if (weaknessArrows.length === 1) leadParts.push('One line of weakness is also present.');
    else if (weaknessArrows.length > 1) leadParts.push(`${weaknessArrows.length} lines of weakness are also present.`);
    if (!strengthArrows.length && !weaknessArrows.length) leadParts.push('No complete lines in either direction, which reads as adaptable rather than fixed.');

    const lead = el('p', 'pg-lead');
    lead.textContent = leadParts.join(' ');
    pw.appendChild(lead);

    // Context line above the grid.
    const context = el('p', 'pg-context');
    context.textContent =
      'Each row is a plane, a kind of energy. A lit cell is a number you carry. ' +
      'A \u00d72 means it appears that many times. Faint cells are empty on your chart, ' +
      'Phillips treats them as qualities to develop, not flaws, though he does call them weaknesses to acknowledge.';
    pw.appendChild(context);

    // Grid + reading, side by side.
    const gridBlock = el('div', 'plane-grid-block');
    const gridWrap = el('div', 'plane-grid-wrap');
    gridWrap.appendChild(gridSvg);
    const reading = el('div', 'plane-grid-reading');

    // ---- READING, in Phillips' order ----

    // 1. COMPOUNDING (repeated numbers), the personality, first and loudest.
    let readHTML = '';
    if (compounded.length) {
      readHTML += `<div class="pg-read-block">
        <h4 class="pg-read-h">Repeated numbers</h4>
        ${compounded.map((c) => `<p class="pg-read-p"><span class="pg-read-num" style="color:var(--plane-${planeCss(planeOfDigit(c.digit))})">${c.digit}\u00d7${c.count}</span> ${c.reading}</p>`).join('')}
      </div>`;
    }

    // 2. THE 5 AS PIVOT, governs isolation, checked before corners.
    readHTML += `<div class="pg-read-block">
      <h4 class="pg-read-h">The centre</h4>
      <p class="pg-read-p">${pivot.reading}</p>
    </div>`;

    // 3. ISOLATED NUMBERS, corners cut off from the rest of the chart.
    if (isolated.length) {
      readHTML += `<div class="pg-read-block">
        <h4 class="pg-read-h">Isolated number${isolated.length > 1 ? 's' : ''}</h4>
        ${isolated.map((iso) => `<p class="pg-read-p"><span class="pg-read-num" style="color:var(--plane-${planeCss(planeOfDigit(iso.digit))})">${iso.digit}</span> ${iso.reading}</p>`).join('')}
      </div>`;
    }

    // 4. ARROWS OF STRENGTH, completed lines.
    if (strengthArrows.length) {
      readHTML += `<div class="pg-read-block">
        <h4 class="pg-read-h">Lines of strength</h4>
        <p class="pg-read-p pg-read-intro">A fully lit row or diagonal. Tap one to read what it means.</p>
        <div class="pg-arrow-chips">${strengthArrows
          .map((a) => `<button class="pg-arrow-chip pg-chip-strength" data-arrow="${a.label}" type="button">${a.label}</button>`)
          .join('')}</div>
        <p class="pg-arrow-detail" id="pg-arrow-detail"></p>
      </div>`;
    }

    // 5. ARROWS OF WEAKNESS, three empty cells in a line.
    if (weaknessArrows.length) {
      readHTML += `<div class="pg-read-block">
        <h4 class="pg-read-h">Lines of weakness</h4>
        <p class="pg-read-p pg-read-intro">A fully empty row or diagonal. Phillips reads these as areas to develop, not as fixed limitations.</p>
        <div class="pg-arrow-chips">${weaknessArrows
          .map((a) => `<button class="pg-arrow-chip pg-chip-weakness" data-arrow-weak="${a.label}" type="button">${a.label}</button>`)
          .join('')}</div>
        <p class="pg-arrow-detail-weak" id="pg-arrow-detail-weak"></p>
      </div>`;
    }

    reading.innerHTML = readHTML;
    gridBlock.append(gridWrap, reading);
    pw.appendChild(gridBlock);
    depth.appendChild(pw);

    // Tap wiring, strength arrows.
    const detailEl = reading.querySelector('#pg-arrow-detail') as HTMLElement | null;
    const ARROW_MEANING: Record<string, string> = {
      Practicality: 'The 1\u20114\u20117 line, all Physical. Phillips reads this as a hands-on, grounded competence, comfortable making things real and material.',
      'Emotional balance': 'The 2\u20115\u20118 line, all Soul. Phillips reads this as balanced sensitivity, a natural talent for perceiving others\u2019 needs and a reliable intuitive guide.',
      Intellect: 'The 3\u20116\u20119 line, all Mind. Phillips reads this as sharp mental capacity, memory, reasoning, and the ability to synthesise quickly.',
      'The planner': 'The 1\u20112\u20113 line across the gateway numbers. Phillips reads this as a gift for order, method, and understanding, inspired planning, though sometimes preferring to organise rather than execute.',
      Will: 'The 4\u20115\u20116 line through the centre. Phillips reads this as sustained determination, the drive to see a thing through from start to finish.',
      Action: 'The 7\u20118\u20119 line. Phillips reads this as a bias toward doing, quick to act once a direction is set, with a natural momentum.',
      Determination: 'The 1\u20115\u20119 diagonal. Phillips reads this as persistence and decisive purpose, with the 5 at the centre providing the compassion that keeps determination from becoming stubbornness.',
      Spirituality: 'The 3\u20115\u20117 diagonal. Phillips reads this as a searching, questioning depth, linking understanding, compassion, and philosophic learning across the three planes.',
    };
    function showArrowDetail(label: string) {
      if (detailEl) detailEl.textContent = ARROW_MEANING[label] ?? label;
      highlightArrow(label);
      reading.querySelectorAll('.pg-chip-strength').forEach((c) =>
        c.classList.toggle('active', (c as HTMLElement).dataset.arrow === label)
      );
    }
    reading.querySelectorAll('.pg-chip-strength').forEach((chip) =>
      chip.addEventListener('click', () =>
        showArrowDetail((chip as HTMLElement).dataset.arrow!)
      )
    );

    // Tap wiring, weakness arrows.
    const weakDetailEl = reading.querySelector('#pg-arrow-detail-weak') as HTMLElement | null;
    const WEAK_MEANING: Record<string, string> = {
      Frustration: 'The 1\u20114\u20117 line is empty, no numbers on the Physical plane. Phillips reads this as frustration with practical matters until patience and hands-on experience are consciously developed.',
      Hypersensitivity: 'The 2\u20115\u20118 line is empty, no numbers on the Soul plane. Phillips reads this as exposed sensitivity, easily hurt, often masked by shyness or emotional withdrawal. Not an absence of soul, but a lack of its natural protection.',
      'Poor memory': 'The 3\u20116\u20119 line is empty, no numbers on the Mind plane. Phillips reads this as a need to develop memory, analytical skill, and the capacity for sustained thought.',
      'Scattered focus': 'The 1\u20112\u20113 line is empty. Phillips reads this as a tendency toward disorder, life becomes theory without physical follow-through. Developing practical habits from an early age is the correction.',
      'Frustrated will': 'The 4\u20115\u20116 line is empty. Phillips reads this as procrastination, the chart is divided, separating the analytical from the practical, and things get delayed or not executed.',
      Inactivity: 'The 7\u20118\u20119 line is empty. Phillips reads this as a tendency toward physical inertia, the person may not recognise that their purpose is to learn through experience and physical engagement.',
      Hesitancy: 'The 1\u20115\u20119 diagonal is empty. Phillips reads this as indecision and a reluctance to commit, the opposite of the determination this line carries when filled.',
      Scepticism: 'The 3\u20115\u20117 diagonal is empty. Phillips reads this as a lack of spiritual or philosophic grounding, the questioning depth this line provides when filled is absent, sometimes replaced by rigid materialism.',
    };
    reading.querySelectorAll('.pg-chip-weakness').forEach((chip) =>
      chip.addEventListener('click', () => {
        const label = (chip as HTMLElement).dataset.arrowWeak!;
        if (weakDetailEl) weakDetailEl.textContent = WEAK_MEANING[label] ?? label;
        reading.querySelectorAll('.pg-chip-weakness').forEach((c) =>
          c.classList.toggle('active', (c as HTMLElement).dataset.arrowWeak === label)
        );
      })
    );

    // What next, no dead ends, all free.
    const next = el('div', 'reveal-next');
    next.innerHTML = `
      <a class="next-link" href="/life-path/${lp}/">Read Life Path ${lp} in full &rarr;</a>
      <a class="next-link" href="/#your-chart">See your full chart &rarr;</a>
      <a class="next-link" href="/name-numerology/">Add your name for more numbers &rarr;</a>`;
    depth.appendChild(next);

    this.stage.appendChild(depth);
    await this.appear(depth);

    // Drop the grid digits in one at a time (instant grid already shown if reduced motion).
    if (!reducedMotion()) await animateGrid(140);

    if (!quiet) {
      result.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  private async appear(node: HTMLElement) {
    if (this.quiet) {
      // Returning visitor: land the element already in place, no transition.
      node.classList.add('in');
      return;
    }
    node.classList.add('pre');
    // force reflow so the transition runs
    void node.offsetHeight;
    node.classList.add('in');
    await wait(120);
  }
}

function planeCss(p: Plane): string {
  return p === 'phys' ? 'physical' : p === 'soul' ? 'soul' : 'mind';
}

function planeOfDigit(d: number): Plane {
  if (d === 1 || d === 4 || d === 7) return 'phys';
  if (d === 2 || d === 5 || d === 8) return 'soul';
  return 'mind';
}

function planeSentence(
  weights: ReturnType<typeof planeWeights>,
  dominant: Plane
): string {
  const empty = weights.filter((w) => w.count === 0);
  let s = `Most of your digits fall on the ${PLANE_NAME[dominant]} plane, the plane of ${PLANE_VERB[dominant]}.`;
  if (empty.length === 1) {
    s += ` Nothing lands on the ${PLANE_NAME[empty[0].plane]} plane; in this tradition that reads as a quality to grow into, not a lack.`;
  } else if (empty.length === 2) {
    const names = empty.map((e) => PLANE_NAME[e.plane]).join(' and ');
    s += ` The ${names} planes are unfilled here; in this tradition empty planes read as qualities to grow into, not as lacks.`;
  }
  return s;
}

customElements.define('number-reveal', NumberReveal);
