/**
 * validate-decoder.mjs : engine acceptance checks.
 * 1. Regenerate the 8 benchmarks through the engine, print side-by-side fields.
 * 2. Compose EVERY generated page and scan all prose for em dashes, banned
 *    vocabulary, predictive/prescriptive phrasing.
 * 3. Structural checks: shape classification, master-preserving roots,
 *    stable variant selection, no curated collisions.
 */
import { composeSequence, classify, generatedSequences, ALL_SEQUENCES } from '../src/lib/numerology/decoder.ts';
import { ANGEL_NUMBERS } from '../src/data/angel-numbers.ts';

const BENCH = ['1122', '1212', '1234', '1221', '1313', '1441', '1717', '1818'];
const BAD = /\u2014|\u2013|unlock|reveal|discover|transform|manifest|empower|resonat|vibration|awakening|divine|portal|ascension|higher self|soul mission|powerful|amazing|incredible|profound|transformative|journey|healing|you will|you should|you need to|you must|prepare for|!/i;

console.log('=== 1. BENCHMARKS: engine vs curated ===');
for (const seq of BENCH) {
  const e = composeSequence(seq);
  const c = ANGEL_NUMBERS[seq];
  console.log(`\n--- ${seq}  [shape: ${classify(seq)}]  root engine=${e.root} curated=${c.root} ${e.root === c.root ? 'MATCH' : 'MISMATCH'}`);
  console.log(`  curated title : ${c.title}`);
  console.log(`  engine  title : ${e.title}`);
  console.log(`  engine answer : ${e.answer}`);
  console.log(`  engine struct : ${e.structure}`);
  console.log(`  engine season : ${e.season}`);
  console.log(`  engine mirror : ${e.question}`);
}

console.log('\n=== 2. VOICE SCAN across all engine pages ===');
let violations = 0;
for (const seq of generatedSequences()) {
  const p = composeSequence(seq);
  for (const field of ['title', 'answer', 'structure', 'season', 'question', 'seoTitle', 'seoDescription']) {
    const m = p[field].match(BAD);
    if (m) {
      violations++;
      console.log(`VIOLATION ${seq}.${field}: "${m[0]}" in: ${p[field].slice(Math.max(0, m.index - 40), m.index + 40)}`);
    }
  }
}
console.log(violations === 0 ? 'voice scan: CLEAN' : `voice scan: ${violations} violations`);

console.log('\n=== 3. STRUCTURAL CHECKS ===');
const gen = generatedSequences();
console.log('engine pages:', gen.length, '| total pages:', ALL_SEQUENCES.length);
console.log('curated collisions in engine list:', gen.filter((s) => s in ANGEL_NUMBERS).length);
console.log('duplicate URLs:', ALL_SEQUENCES.length - new Set(ALL_SEQUENCES).size);

// Shape spot checks.
const expect = { 2222: 'repeat', 2323: 'alternation', 3344: 'doubling', 2552: 'framed', 2345: 'ascending', 8765: 'descending', 1479: 'mixed' };
for (const [s, sh] of Object.entries(expect)) {
  const got = classify(s);
  console.log(`classify(${s}) = ${got} ${got === sh ? 'OK' : 'EXPECTED ' + sh}`);
}

// Master roots reachable and rendered.
const masters = gen.map((s) => composeSequence(s)).filter((p) => [11, 22, 33].includes(p.root));
console.log('engine pages with master roots:', masters.length, 'e.g.', masters.slice(0, 4).map((p) => `${p.seq}->${p.root} (${p.rootTrace})`).join(' | '));

// Determinism.
const a1 = composeSequence('2323').structure;
const a2 = composeSequence('2323').structure;
console.log('deterministic:', a1 === a2 ? 'OK' : 'FAIL');

// Show one full novel page (the 2552 proof case).
console.log('\n=== 2552 full page (novel, framed) ===');
console.log(JSON.stringify(composeSequence('2552'), null, 2));
