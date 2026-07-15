/** validate-arrows.mjs — stop-gate for the trait-words + arrows content batch.
 *  Checks: fixed engine values (plane assignments, arrow cell-lines), register
 *  rules (no em dash glyph or escaped u2014, no predictive/hype), and the
 *  canonical/extension sourcing distinction. Run: node scripts/validate-arrows.mjs
 */
import { readFileSync } from 'fs';

const errors = [], warns = [];
const push = (e) => errors.push(e);
const warn = (w) => warns.push(w);

// ── Fixed engine values (canonical, must never drift) ──────────────
const PLANE = {
  physical: [1, 4, 7], soul: [2, 5, 8], mind: [3, 6, 9],
};
const planeOf = (n) =>
  PLANE.physical.includes(n) ? 'physical' :
  PLANE.soul.includes(n) ? 'soul' :
  PLANE.mind.includes(n) ? 'mind' : null;

// Canonical arrow lines (Phillips). id -> the exact three cells.
const ARROW_LINES = {
  intellect:     [3, 6, 9],  // Mind row
  balance:       [2, 5, 8],  // Soul row
  practicality:  [1, 4, 7],  // Physical row
  planner:       [1, 2, 3],  // left column
  will:          [4, 5, 6],  // middle column
  activity:      [7, 8, 9],  // right column
  determination: [1, 5, 9],  // rising diagonal
  spirituality:  [3, 5, 7],  // falling diagonal
};
// Canonical Phillips names. Filled names for all eight; empty names only where
// Phillips names the empty form (1-2-3 and 7-8-9 empties cannot occur in the
// 20th century and are unnamed by him, so those carry our labels + a flag).
const CANON_FILLED = {
  intellect: 'Intellect', balance: 'Emotional Balance', practicality: 'Practicality',
  planner: 'The Planner', will: 'The Will', activity: 'Activity',
  determination: 'Determination', spirituality: 'Spirituality',
};
const CANON_EMPTY = {
  intellect: 'Poor Memory', balance: 'Hypersensitivity', practicality: 'Disorder',
  will: 'Frustration', determination: 'Procrastination', spirituality: 'Scepticism',
};
// Each number's Phillips essence keyword(s) — a ratified trait word must be
// semantically consistent with its number's plane and meaning. We can't judge
// synonyms mechanically, so we assert the word is NOT one that belongs to a
// DIFFERENT number's canonical meaning (the plane-error class we caught).
const WRONG_FOR = {
  // word : numbers it must NOT appear on (because it names another number)
  expressive:  [2, 3, 4, 5, 6, 7, 8, 9], // expression = the 1
  intuitive:   [1, 3, 4, 5, 6, 7, 8, 9], // intuition = the 2
  sharp:       [1, 2, 4, 5, 6, 7, 8, 9], // memory/analysis = the 3
  analytical:  [1, 2, 4, 5, 6, 7, 8, 9],
  methodical:  [1, 2, 3, 5, 6, 7, 8, 9], // order = the 4
  orderly:     [1, 2, 3, 5, 6, 7, 8, 9],
  'freedom-loving': [1, 2, 3, 4, 6, 7, 8, 9], // freedom = the 5
  compassionate:    [1, 2, 3, 4, 6, 7, 8, 9],
  creative:    [1, 2, 3, 4, 5, 7, 8, 9], // creativity = the 6
  reflective:  [1, 2, 3, 4, 5, 6, 8, 9], // philosophic experience = the 7
  wise:        [1, 2, 3, 4, 5, 6, 7, 9], // wisdom = the 8
  ambitious:   [1, 2, 3, 4, 5, 6, 7, 8], // ambition = the 9
};

// ── Register rules ─────────────────────────────────────────────────
const PRED = /\byou will\b|\bexpect to\b|\bthis predicts\b|\bis going to\b|\byou'll\b/i;
const HYPE = /\bjourney\b|\bunlock\b|\bmanifest\b|\bnative frequency\b|\bhigh vibration\b|\bactivate your\b|\bsoulmate\b|\bfree-spirited\b|\bdivine timing\b/i;
const emDash = (s) => s.includes('\u2014') || /\\u2014/.test(s);

// ═══ 1. VALIDATE trait-words.ts ════════════════════════════════════
let tw;
try { tw = readFileSync('src/data/trait-words.ts', 'utf8'); }
catch { push('trait-words.ts: file not found'); }

if (tw) {
  // Comments intentionally document OLD wrong words as cautions, so word/hype
  // checks run on PARSED VALUES below. But em dashes should never appear on a
  // non-comment line, so scan those directly.
  tw.split('\n').forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;
    if (emDash(line)) push(`trait-words.ts: em dash on line ${i + 1} (glyph or escaped u2014)`);
  });

  // parse TRAIT_WORDS map
  const block = tw.slice(tw.indexOf('TRAIT_WORDS'));
  const re = /(\d)\s*:\s*'([^']+)'/g; let m; const words = {};
  while ((m = re.exec(block)) && +m[1] >= 1 && +m[1] <= 9) words[+m[1]] = m[2];
  const found = Object.keys(words).length;
  console.log(`trait-words.ts: parsed ${found}/9 words`);
  if (found !== 9) push(`trait-words.ts: expected 9 words, found ${found}`);

  for (const [nStr, word] of Object.entries(words)) {
    const n = +nStr;
    // plane-error check: is this word one that names a DIFFERENT number?
    const bad = WRONG_FOR[word];
    if (bad && bad.includes(n))
      push(`trait-words.ts: "${word}" on ${n} is a plane/meaning error (that word names another number)`);
    // hype single-word check
    if (HYPE.test(word)) push(`trait-words.ts: "${word}" on ${n} is hype vocabulary`);
    // length sanity
    if (word.length > 16) warn(`trait-words.ts: "${word}" on ${n} is long for a cell (${word.length})`);
  }
}

// ═══ 2. VALIDATE arrows.ts ═════════════════════════════════════════
let ar;
try { ar = readFileSync('src/data/arrows.ts', 'utf8'); }
catch { push('arrows.ts: file not found'); }

if (ar) {
  // Em-dash scan: check every NON-COMMENT line. Comments (// ...) may document
  // banned forms as cautions, so we skip lines whose first non-space is //.
  // This is more robust than a quoted-value regex, which breaks on apostrophes
  // inside prose (e.g. "A's chart") and can let an em dash slip through.
  ar.split('\n').forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;
    if (emDash(line)) push(`arrows.ts: em dash on line ${i + 1} (glyph or escaped u2014)`);
  });

  // pull each ArrowDef block by id
  const idRe = /id:\s*'([a-z]+)'/g; let mm; const ids = [];
  while ((mm = idRe.exec(ar))) ids.push(mm[1]);
  console.log(`arrows.ts: found ${ids.length} arrow ids: ${ids.join(', ')}`);

  for (const id of ids) {
    if (!ARROW_LINES[id]) { push(`arrows.ts: unknown arrow id "${id}"`); continue; }
    // isolate this arrow's block (up to the next "id:" or end of array)
    const start = ar.indexOf(`id: '${id}'`);
    const nextId = ar.indexOf('id:', start + 5);
    const block = ar.slice(start, nextId === -1 ? undefined : nextId);

    // cells must match canonical line
    const cm = block.match(/cells:\s*\[([0-9,\s]+)\]/);
    if (cm) {
      const cells = cm[1].split(',').map((x) => +x.trim()).sort();
      const canon = [...ARROW_LINES[id]].sort();
      if (JSON.stringify(cells) !== JSON.stringify(canon))
        push(`arrows.ts: ${id} cells [${cells}] != canonical [${canon}]`);
    } else push(`arrows.ts: ${id} missing cells`);

    // canonical names must match Phillips exactly
    const fn = block.match(/filledName:\s*'([^']+)'/);
    if (fn && CANON_FILLED[id] && fn[1] !== CANON_FILLED[id])
      push(`arrows.ts: ${id} filledName "${fn[1]}" != canonical "${CANON_FILLED[id]}"`);
    const en = block.match(/emptyName:\s*'([^']+)'/);
    if (en && CANON_EMPTY[id] && en[1] !== CANON_EMPTY[id])
      push(`arrows.ts: ${id} emptyName "${en[1]}" != canonical "${CANON_EMPTY[id]}"`);
    // arrows without a Phillips empty name must carry the emptyNameIsOurs flag
    if (!CANON_EMPTY[id] && !/emptyNameIsOurs:\s*true/.test(block))
      push(`arrows.ts: ${id} empty form is unnamed by Phillips and must set emptyNameIsOurs: true`);

    // must have filled + empty readings + source
    for (const f of ['filled', 'empty', 'source', 'filledName', 'emptyName']) {
      const fm = block.match(new RegExp(f + String.raw`\s*:\s*(['"])`));
      if (!fm) push(`arrows.ts: ${id} missing "${f}"`);
    }
    // register on the readable prose
    const prose = (block.match(/(filled|empty|geometry):\s*'([^']*)'/g) || []).join(' ');
    const p = prose.match(PRED); if (p) push(`arrows.ts: ${id} predictive "${p[0]}"`);
    const hh = prose.match(HYPE); if (hh) push(`arrows.ts: ${id} hype "${hh[0]}"`);
  }

  // all 8 canonical arrows should be present
  for (const need of Object.keys(ARROW_LINES))
    if (!ids.includes(need)) warn(`arrows.ts: canonical arrow "${need}" not defined`);

  // sourcing distinction must be stated somewhere
  if (!/extension/i.test(ar))
    push('arrows.ts: missing the canonical/extension sourcing distinction');
}

// ═══ REPORT ════════════════════════════════════════════════════════
console.log('');
if (warns.length) { console.log(`WARNINGS (${warns.length}):`); warns.forEach((w) => console.log('  ~ ' + w)); console.log(''); }
if (errors.length) { console.log(`ERRORS (${errors.length}):`); errors.forEach((e) => console.log('  ✗ ' + e)); console.log('\nSTOP GATE: FAILED'); process.exit(1); }
console.log('STOP GATE: PASSED' + (warns.length ? ' (with warnings)' : ''));
