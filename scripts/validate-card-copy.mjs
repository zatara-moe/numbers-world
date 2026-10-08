#!/usr/bin/env node
/**
 * validate-card-copy.mjs: stop-gate for hub cards, run after `astro build`.
 *
 * Reads the built hub pages in dist/ and fails the build when any card:
 *   - is missing a tag, title, sentence, or footer action
 *   - has a sentence under 8 words (a keyword list, not a reading)
 *   - uses a middle dot or slash in its sentence (stacked keywords)
 *   - contains an em dash or banned hype vocabulary
 *   - on /numbers/ or /life-path/, carries the wrong plane for its number
 *     (Phillips: Physical 1, 4, 7 · Soul 2, 5, 8 · Mind 3, 6, 9)
 *   - on /angel-numbers/, carries any plane at all (firewall: angel numbers
 *     stay outside the birth-number plane system)
 *
 * Usage: node scripts/validate-card-copy.mjs [distDir]
 */

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

const dist = process.argv[2] || 'dist';
const PAGES = ['numbers', 'life-path', 'angel-numbers'];
const MIN_WORDS = 8;
const BANNED = ['journey', 'unlock', 'manifest', 'vibration', 'native frequency', 'soulmate', 'free-spirited'];
const PLANE = { 1: 'phys', 4: 'phys', 7: 'phys', 2: 'soul', 5: 'soul', 8: 'soul', 3: 'mind', 6: 'mind', 9: 'mind' };
const base = (n) => { while (n > 9) n = String(n).split('').reduce((a, d) => a + Number(d), 0); return n; };

const errors = [];
let checked = 0;

for (const page of PAGES) {
  const file = join(dist, page, 'index.html');
  if (!existsSync(file)) { errors.push(`${page}: built page not found at ${file}`); continue; }
  const doc = new JSDOM(readFileSync(file, 'utf8')).window.document;
  const cards = [...doc.querySelectorAll('a.hubcard')];
  if (cards.length === 0) errors.push(`${page}: no hub cards found`);

  for (const card of cards) {
    checked++;
    const text = (sel) => (card.querySelector(sel)?.textContent || '').replace(/\s+/g, ' ').trim();
    const num = text('.hubcard-num');
    const where = `${page} card ${num || '(no number)'}`;
    const parts = { tag: text('.hubcard-tag'), title: text('.hubcard-title'), sentence: text('.hubcard-sent'), action: text('.hubcard-foot') };

    for (const [k, v] of Object.entries(parts)) if (!v) errors.push(`${where}: missing ${k}`);

    const words = parts.sentence.split(' ').filter(Boolean).length;
    if (parts.sentence && words < MIN_WORDS) errors.push(`${where}: sentence is ${words} words, needs at least ${MIN_WORDS}: "${parts.sentence}"`);
    if (/[··]|\s\/\s/.test(parts.sentence)) errors.push(`${where}: sentence reads as a keyword list: "${parts.sentence}"`);

    const all = Object.values(parts).join(' ');
    if (all.includes('\u2014')) errors.push(`${where}: contains an em dash`);
    for (const w of BANNED) if (all.toLowerCase().includes(w)) errors.push(`${where}: banned word "${w}"`);

    const planeClass = [...card.classList].find((c) => c.startsWith('hubcard--'));
    if (page === 'angel-numbers') {
      if (planeClass) errors.push(`${where}: angel cards must not carry a plane (${planeClass})`);
    } else {
      const want = `hubcard--${PLANE[base(Number(num))]}`;
      if (planeClass !== want) errors.push(`${where}: plane is ${planeClass || 'none'}, should be ${want}`);
    }
  }
}

if (errors.length) {
  console.error(`\nCard copy check FAILED (${errors.length} problem${errors.length === 1 ? '' : 's'} in ${checked} cards):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(`Card copy check passed: ${checked} cards across ${PAGES.length} hub pages.`);
