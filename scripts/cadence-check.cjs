#!/usr/bin/env node
/**
 * cadence-check.js, structural-monotony detector for Numbers World content batches.
 *
 * String-blocklists catch yesterday's tic. This catches the tic you are about to
 * write: it measures whether N entries share a SHAPE, independent of vocabulary.
 *
 * TWO-TIER STANDARD (codified after the July 2026 site audit):
 *   NARRATIVE content (positions, bridges, planes, page prose, connective
 *   lead-ins) must PASS this checker. Shared shape across narrative entries
 *   reads as template-fill and fails the authenticity bar.
 *   PARAMETRIC reference sets (the 22 arcana, the 22 karmic-tail entries,
 *   angel-number sequence families) are EXEMPT from the shape rules. Parallel
 *   structure in an entry set is dictionary discipline: scannability beats
 *   variety when a reader is looking up entry 14 of 22. Run those sets through
 *   the voice sweeps only (em-dash, hype, predictive), e.g. with --voice-only.
 *
 * Usage: node cadence-check.js <batch.json> [--voice-only]
 *   where batch.json = [{ slug, whatItIs, howDerived?, howToRead?, commonMisread?, oneLine }, ...]
 *
 * Exit 0 = pass, 1 = flags raised.
 */
const fs = require('fs');

const HYPE = ['journey', 'native frequency', 'unlock', 'align with the universe', 'vibration', 'manifest', 'destined to'];
const PREDICTIVE = ['you will', 'expect ', 'this means you are', 'is going to'];

function firstSentence(s) { return (s.split(/(?<=[.?!])\s/)[0] || s); }
function words(s) { return s.trim().split(/[\s,;.]+/).filter(Boolean); }

// A crude but honest "shape signature": part-of-speechish skeleton of the first
// clause. We collapse content words to X, keep function words. Two entries with
// the same signature open with the same grammatical move.
function shapeSig(sentence) {
  const fn = new Set(['the','a','an','of','in','is','are','holds','names','sits','between','and','or','what','where','before','every','each','this','that','its','their','a']);
  return words(firstSentence(sentence).toLowerCase())
    .slice(0, 8)
    .map(w => fn.has(w) ? w : 'X')
    .join(' ');
}

function run(batch) {
  const flags = [];
  const n = batch.length;

  // 1. oneLine skeleton: strip the "The <slug> position/bridge" prefix, compare what follows
  const olTails = batch.map(e => {
    const ol = e.oneLine || '';
    return ol.replace(/^The [\w-]+ (position|bridge)\s*/i, '').split(/[\s,]+/).slice(0, 2).join(' ').toLowerCase();
  });
  const olDup = olTails.filter((t, i) => olTails.indexOf(t) !== i);
  if (olDup.length) flags.push(`oneLine tail-shape repeats after the name-prefix: ${[...new Set(olDup)].map(x => '"' + x + '..."').join(', ')}: vary the verb/structure after "The X bridge".`);

  // 2. whatItIs opening SHAPE (not words)
  const sigs = batch.map(e => shapeSig(e.whatItIs || ''));
  const sigCounts = {};
  sigs.forEach(s => sigCounts[s] = (sigCounts[s] || 0) + 1);
  Object.entries(sigCounts).filter(([, c]) => c > 1).forEach(([s, c]) => {
    flags.push(`whatItIs opening shape shared by ${c} entries (signature "${s}"): ${c} of ${n} start on the same grammatical move.`);
  });

  // 3. oneLine main verb spread: how many distinct verbs open the summary?
  const olVerbs = batch.map(e => {
    const tail = (e.oneLine || '').replace(/^The [\w-]+ (position|bridge)\s*/i, '');
    return words(tail)[0]?.toLowerCase() || '(none)';
  });
  const distinctVerbs = new Set(olVerbs).size;
  if (distinctVerbs < Math.ceil(n / 2)) {
    flags.push(`oneLine uses only ${distinctVerbs} distinct opening verbs across ${n} entries (${olVerbs.join('/')}): a human author would spread these.`);
  }

  // 4. banned legacy strings (keep the old blocklist too)
  const joined = JSON.stringify(batch).toLowerCase();
  if ((joined.match(/an integration point between/g) || []).length) flags.push('legacy banned opening "an integration point between" present.');
  if ((joined.match(/newcomers skip/g) || []).length > 1) flags.push('"newcomers skip" misread used more than once.');
  if ((joined.match(/conversation between/g) || []).length > 1) flags.push('"conversation between neighbors" frame used more than once.');

  // 5. voice hard-constraints
  if (joined.includes('\u2014') || joined.includes('\\u2014')) flags.push('em dash present.');
  HYPE.forEach(w => { if (joined.includes(w)) flags.push('hype word: ' + w); });
  PREDICTIVE.forEach(w => { if (joined.includes(w)) flags.push('predictive phrasing: ' + w.trim()); });

  return flags;
}

const path = process.argv[2];
const voiceOnly = process.argv.includes('--voice-only');
if (!path) { console.error('usage: node cadence-check.js <batch.json> [--voice-only]'); process.exit(2); }
const batch = JSON.parse(fs.readFileSync(path, 'utf8'));
let flags = run(batch);
if (voiceOnly) {
  // Parametric sets: keep only the voice hard-constraint flags, drop shape flags.
  flags = flags.filter((f) => /em dash|hype|predictive|legacy banned|misread used|frame used/.test(f));
}
if (flags.length === 0) {
  console.log(`PASS: ${batch.length} entries, no structural monotony detected.`);
  process.exit(0);
} else {
  console.log(`FLAGS (${flags.length}):`);
  flags.forEach(f => console.log('  • ' + f));
  process.exit(1);
}
