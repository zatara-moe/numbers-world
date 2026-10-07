/**
 * name-numerology.ts: the name calculator, as a framework-free island.
 *
 * Takes a name, computes the three name numbers (Expression from all letters,
 * Soul Urge from vowels, Personality from consonants), and shows the letter math
 * so nothing is hidden. Uses the site's Pythagorean letter table (name.ts).
 *
 * All copy descriptive, mirror-not-oracle. Shows the work.
 */

import { analyzeName, letterBreakdown } from '../lib/numerology/name';
import { meaningFor } from '../data/meanings';
import { PLANE_NAME, PLANE_OF } from '../lib/numerology/planes';
import { base } from '../lib/numerology/core';

const NUMBER_KINDS = [
  {
    key: 'expression' as const,
    label: 'Expression',
    alt: 'Destiny number',
    from: 'every letter of your full name',
    gloss: 'the overall shape of how you meet the world, your natural range of talents and tendencies.',
  },
  {
    key: 'soulUrge' as const,
    label: 'Soul Urge',
    alt: "Heart's Desire",
    from: 'the vowels only',
    gloss: 'what you want underneath the doing, the quiet motivation the tradition reads in the vowels.',
  },
  {
    key: 'personality' as const,
    label: 'Personality',
    alt: 'the outer self',
    from: 'the consonants only',
    gloss: 'the version of you people meet first, before they know the rest.',
  },
];

class NameTool extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="nm">
        <form class="nm-form" id="nm-form">
          <label class="nm-label" for="nm-input">Your full birth name</label>
          <p class="nm-hint">The name on your birth certificate is the one the tradition uses. You can try any name to see how it reads.</p>
          <div class="nm-inputs">
            <input id="nm-input" type="text" placeholder="e.g. Ada Lovelace" autocomplete="off" />
            <button type="submit" class="nm-go">Read the name</button>
          </div>
          <label class="nm-yopt">
            <input type="checkbox" id="nm-y" />
            <span>Treat Y as a vowel (some traditions do)</span>
          </label>
        </form>
        <div class="nm-result" id="nm-result" hidden></div>
      </div>`;

    const form = this.querySelector('#nm-form') as HTMLFormElement;
    const result = this.querySelector('#nm-result') as HTMLElement;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (this.querySelector('#nm-input') as HTMLInputElement).value;
      const yAsVowel = (this.querySelector('#nm-y') as HTMLInputElement).checked;
      if (!name.trim()) {
        result.hidden = false;
        result.innerHTML = `<p class="nm-error">Enter a name to read.</p>`;
        return;
      }
      this.render(result, name, yAsVowel);
    });
  }

  render(el: HTMLElement, name: string, yAsVowel: boolean) {
    const res = analyzeName(name, yAsVowel);
    const letters = letterBreakdown(name, yAsVowel);

    if (!res.expression) {
      el.hidden = false;
      el.innerHTML = `<p class="nm-error">That name has no letters to read. Try letters A to Z.</p>`;
      return;
    }

    // Letter math strip: each letter with its value, vowels marked.
    const strip = letters
      .map(
        (l) =>
          `<span class="nm-letter ${l.vowel ? 'nm-vowel' : 'nm-cons'}">
            <span class="nm-ch">${l.ch.toUpperCase()}</span>
            <span class="nm-val">${l.value}</span>
          </span>`
      )
      .join('');

    const cards = NUMBER_KINDS.map((k) => {
      const n = res[k.key];
      if (!n) return '';
      const m = meaningFor(n);
      const plane = PLANE_OF[base(n)];
      return `
        <div class="nm-card">
          <div class="nm-card-head">
            <span class="nm-card-lab">${k.label}</span>
            <span class="nm-card-alt">${k.alt}</span>
          </div>
          <span class="nm-card-num num-hero" data-plane="${plane}">${n}</span>
          <span class="nm-card-name">${m.title}</span>
          <p class="nm-card-gloss">${k.gloss}</p>
          <p class="nm-card-from">From ${k.from}.</p>
        </div>`;
    }).join('');

    el.hidden = false;
    el.innerHTML = `
      <div class="nm-strip-wrap">
        <span class="nm-strip-lab">The letters, and the values the tradition assigns them</span>
        <div class="nm-strip">${strip}</div>
        <p class="nm-strip-key"><span class="nm-key-vowel">Vowels</span> feed the Soul Urge, <span class="nm-key-cons">consonants</span> feed the Personality, all of them together feed the Expression.</p>
      </div>
      <div class="nm-cards">${cards}</div>
      <details class="nm-math">
        <summary>How the numbers are built</summary>
        <div class="nm-math-body">
          <p>Each letter is given a value from 1 to 9 using the Pythagorean table (A is 1, B is 2, on through I is 9, then J starts again at 1). The values are added and reduced to a single number, with master numbers 11 and 22 kept rather than reduced.</p>
          <p>The <strong>Expression</strong> uses every letter. The <strong>Soul Urge</strong> uses only the vowels. The <strong>Personality</strong> uses only the consonants. Together they are read as three angles on the same name.</p>
          <p class="nm-math-note">The Pythagorean letter table is the modern Western standard. The older Chaldean system assigns some letters differently, which is why name readings can vary between sources. We show the Pythagorean values here.</p>
        </div>
      </details>
      <div class="nm-doors">
        <a href="/calculator/" class="nm-door">Calculate your Life Path from your birth date &rarr;</a>
        <a href="/methodology/" class="nm-door nm-door-quiet">Where these values come from &rarr;</a>
      </div>`;

    el.querySelectorAll('[data-plane]').forEach((n) => {
      const p = (n as HTMLElement).dataset.plane;
      (n as HTMLElement).style.color = `var(--plane-${p === 'phys' ? 'physical' : p})`;
    });
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

customElements.define('name-tool', NameTool);
