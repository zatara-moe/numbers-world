/**
 * validate-matrix-arcana.mjs — stop-gate validator for the Fable arcana batch.
 *
 * Run: node scripts/validate-matrix-arcana.mjs
 * Reads src/data/matrix-arcana-deepdive.ts and enforces every hard constraint
 * from FABLE-BRIEF-matrix-arcana.md. Partial batches are fine (stop gate is
 * 1 to 5); it validates whatever is present and reports coverage.
 */
import { readFileSync } from 'fs';

const SRC = 'src/data/matrix-arcana-deepdive.ts';
const raw = readFileSync(SRC, 'utf8');

// Also load the fixed seeds to cross-check names/domains aren't contradicted.
const seedRaw = readFileSync('src/data/destiny-matrix.ts', 'utf8');

const FIELDS = ['essence','conscious','shadow','inCenter','inCalling','repeated','oneLine'];
const errors = [];
const warns = [];

/* ---- extract the record body via a light parse ---- */
// Match entries like:  1: { essence: "...", ... },
const entryRe = /(\d+)\s*:\s*\{([\s\S]*?)\}\s*,?\s*(?=\d+\s*:|\}\s*;)/g;
const entries = {};
let m;
while ((m = entryRe.exec(raw)) !== null) {
  const key = Number(m[1]);
  const body = m[2];
  const fields = {};
  for (const f of FIELDS) {
    const fr = new RegExp(f + String.raw`\s*:\s*(["'])([\s\S]*?)\1\s*,?`);
    const fm = body.match(fr);
    if (fm) fields[f] = fm[2];
  }
  entries[key] = fields;
}

const keys = Object.keys(entries).map(Number).sort((a,b)=>a-b);
console.log(`Found ${keys.length} arcana entries: ${keys.join(', ') || '(none)'}`);
if (keys.length === 0) {
  console.log('\nNo entries yet. Stub state, nothing to validate.');
  process.exit(0);
}

/* ---- per-entry checks ---- */
const PREDICTIVE = /\byou will\b|\bexpect to\b|\bthis means you are\b|\bis going to\b|\bawaits you\b/i;
const HYPE = /\bjourney\b|\bunlock\b|\bmanifest\b|\bnative frequency\b|\bhigh vibration\b|\bactivate your\b|\buniverse is telling\b/i;
const FIREWALL = /\bplane\b|\blife path\b|\bcheiro\b|\bbuchanan\b|\barrow(s)? of\b|\bpythagorean\b/i;

// Sentence counter: rough but consistent (terminal punctuation).
const sentCount = (s) => (s.match(/[.!?](\s|$)/g) || []).length;

for (const k of keys) {
  const e = entries[k];
  const at = `arcana ${k}`;

  // 1. All seven fields present, non-empty strings
  for (const f of FIELDS) {
    if (!(f in e)) errors.push(`${at}: missing field "${f}"`);
    else if (!e[f].trim()) errors.push(`${at}: empty field "${f}"`);
  }

  const allText = FIELDS.map((f) => e[f] || '').join(' ');

  // 2. Em dashes: glyph and escaped form (the historically missed variant)
  if (allText.includes('\u2014')) errors.push(`${at}: em dash glyph found`);
  if (/\\u2014/.test(allText)) errors.push(`${at}: escaped \\u2014 found`);

  // 3. Predictive phrasing
  const pm = allText.match(PREDICTIVE);
  if (pm) errors.push(`${at}: predictive phrasing "${pm[0]}"`);

  // 4. Hype vocabulary
  const hm = allText.match(HYPE);
  if (hm) errors.push(`${at}: hype vocab "${hm[0]}"`);

  // 5. Firewall drift (Pythagorean/Cheiro/Buchanan terms in matrix content)
  const fw = allText.match(FIREWALL);
  if (fw) errors.push(`${at}: FIREWALL drift, found "${fw[0]}"`);

  // 6. oneLine length
  if (e.oneLine && e.oneLine.length > 140) {
    errors.push(`${at}: oneLine is ${e.oneLine.length} chars (max 140)`);
  }

  // 7. Length discipline: essence/conscious/shadow 2-3 sentences
  for (const f of ['essence','conscious','shadow']) {
    if (!e[f]) continue;
    const n = sentCount(e[f]);
    if (n < 2) warns.push(`${at}: "${f}" has ${n} sentence(s), brief asks 2 to 3`);
    if (n > 3) warns.push(`${at}: "${f}" has ${n} sentences, brief asks 2 to 3`);
  }
  // inCenter/inCalling/repeated: 1-2 sentences
  for (const f of ['inCenter','inCalling','repeated']) {
    if (!e[f]) continue;
    const n = sentCount(e[f]);
    if (n > 2) warns.push(`${at}: "${f}" has ${n} sentences, brief asks 1 to 2`);
  }

  // 8. Seed-name contradiction: the fixed name must appear in the seed file;
  //    the deep-dive must not rename the arcana (heuristic: if it names a
  //    DIFFERENT arcana's canonical name in essence, warn).
  const seedName = (seedRaw.match(new RegExp(String.raw`${k}:\s*\{\s*name:\s*'([^']+)'`)) || [])[1];
  if (seedName && e.essence && !e.essence.includes(seedName)) {
    warns.push(`${at}: essence never names "${seedName}" (allowed, but check it expands the right seed)`);
  }
}

/* ---- defusing check for the four feared arcana ---- */
for (const k of [13, 15, 16, 18]) {
  if (!keys.includes(k)) continue;
  const e = entries[k];
  const text = `${e.essence || ''} ${e.shadow || ''}`.toLowerCase();
  const defused = /not a (bad|cursed?) (number|arcana|sign)|no arcana is|not a curse|not a verdict|is not bad|nothing (here )?(to fear|needs fear|to be feared)|not a punishment|not something to fear|asks for (deliberate )?attention, not/i.test(text);
  if (!defused) errors.push(`arcana ${k}: missing explicit "bad number" defusing in essence or shadow (brief requirement)`);
}

/* ---- coverage ---- */
const expected = 22;
if (keys.length < expected) {
  console.log(`\nCoverage: ${keys.length}/22 (partial batch, fine at stop gate)`);
}

/* ---- report ---- */
console.log('');
if (warns.length) {
  console.log(`WARNINGS (${warns.length}):`);
  for (const w of warns) console.log('  ~ ' + w);
  console.log('');
}
if (errors.length) {
  console.log(`ERRORS (${errors.length}):`);
  for (const e of errors) console.log('  ✗ ' + e);
  console.log('\nSTOP GATE: FAILED');
  process.exit(1);
} else {
  console.log('STOP GATE: PASSED' + (warns.length ? ' (with warnings)' : ''));
}
