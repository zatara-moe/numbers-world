/**
 * validate-astrology-firewall.mjs: stop-gate between astrology and numerology.
 *
 * Run: node scripts/validate-astrology-firewall.mjs   (also runs in `npm run build`)
 *
 * 1. Astrology files may not use numerology terms or import numerology code.
 *    The bridge page /astrology/vs-numerology/ is the one allowed exception.
 * 2. Numerology files may not use astrology terms or import astrology code.
 * 3. Astrology copy follows the site's voice: no "you will", no hype words,
 *    no em-dashes.
 * Exits 1 on any failure.
 */
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Astrology scripts live alongside the others in src/scripts; list them here.
const ASTRO_SCRIPTS = ['sky-reveal.ts', 'sign-check.ts'];
const ASTRO_FILES = [
  ...walk('src/lib/astrology'),
  ...walk('src/data/astrology'),
  ...walk('src/pages/astrology'),
  ...ASTRO_SCRIPTS.map((f) => join('src/scripts', f)),
];
const BRIDGE = new Set(['src/pages/astrology/vs-numerology.astro']);

const NUMEROLOGY_SIDE = [
  ...walk('src/lib/numerology'),
  ...readdirSync('src/data').filter((f) => /\.ts$/.test(f)).map((f) => join('src/data', f)),
  ...walk('src/pages').filter((p) => !p.startsWith(join('src/pages', 'astrology'))),
  ...readdirSync('src/scripts').filter((f) => !ASTRO_SCRIPTS.includes(f)).map((f) => join('src/scripts', f)),
];

const NUM_TERMS = /\blife path\b|\bpinnacle|\bpersonal (year|day|month)\b|\bexpression number\b|\bsoul urge\b|\bdestiny matrix\b|\barcana\b|\bmaster number|\bpythagorean\b|\bchaldean\b|\bphillips\b|\bgoodwin\b|\bbuchanan\b|\bangel number/i;
const NUM_IMPORT = /from\s+['"][^'"]*(lib\/numerology|presence-store|presence-prefill|data\/(?!astrology)[^'"]+)['"]/;
const ASTRO_TERMS = /\bzodiac\b|\bhoroscope|\bsidereal\b|\btropical zodiac\b|\bvedic\b|\bayanamsa\b|\b(aries|taurus|gemini|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces)\b/i;
const ASTRO_IMPORT = /from\s+['"][^'"]*(lib|data)\/astrology/;
const VOICE = /\byou will\b|\bjourney\b|\bunlock|\bmanifest|\bvibration|\bsoulmate|\bfree-spirited\b|\u2014/i;

const errors = [];
const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;
const check = (file, re, msg) => {
  const text = readFileSync(file, 'utf8');
  const m = text.match(re);
  if (m) errors.push(`${file}:${lineOf(text, m.index)}  ${msg}: "${m[0]}"`);
};

for (const f of ASTRO_FILES) {
  if (!BRIDGE.has(f)) check(f, NUM_TERMS, 'numerology term in astrology');
  check(f, NUM_IMPORT, 'astrology imports numerology code');
  check(f, VOICE, 'voice rule');
}
for (const f of NUMEROLOGY_SIDE) {
  check(f, ASTRO_TERMS, 'astrology term in numerology');
  check(f, ASTRO_IMPORT, 'numerology imports astrology code');
}

console.log(`Astrology firewall: ${ASTRO_FILES.length} astrology files, ${NUMEROLOGY_SIDE.length} other files checked.`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.map((e) => '  ' + e).join('\n'));
  process.exit(1);
}
console.log('No crossover. OK.');
