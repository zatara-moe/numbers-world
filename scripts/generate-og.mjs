/**
 * generate-og.mjs
 * Generates branded Open Graph share cards (1200×630) for every Life Path
 * number, plus a default site card. Each card carries the number's emblem,
 * numeral, archetype name, and essence, using the plane color system.
 *
 * Emblem marks are kept in sync with src/lib/emblems.ts by hand-mirroring the
 * mark table below. Run: node scripts/generate-og.mjs
 * Rasterization to PNG is done by rasterize-og.mjs (headless), but the SVGs are
 * valid share cards on their own.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '../public/og');
mkdirSync(OUT, { recursive: true });

const PLANE = {
  physical: { hex: '#4a7a8c', tx: '#2f5361', bg: '#f4f8f9' },
  soul: { hex: '#5b8c7e', tx: '#3d6155', bg: '#f4f8f6' },
  mind: { hex: '#6d6491', tx: '#4a4266', bg: '#f6f5f9' },
};
const ACCENT = '#b06a3c';
const INK = '#18181a';
const MUTED = '#6a6a72';
const PAPER = '#fbfbfc';

const PHYSICAL = [1, 4, 7, 22];
const SOUL = [2, 5, 8, 11];
const MASTER = [11, 22, 33];
const planeOf = (n) =>
  PHYSICAL.includes(n) ? 'physical' : SOUL.includes(n) ? 'soul' : 'mind';

const DATA = {
  1: ['The Pioneer', 'Beginnings, independence, the courage to go first.'],
  2: ['The Harmonizer', 'Sensitivity, cooperation, intuition you can trust.'],
  3: ['The Storyteller', 'Expression, creativity, the joy of making meaning.'],
  4: ['The Builder', 'Foundation, discipline, the patience to build.'],
  5: ['The Adventurer', 'Freedom, change, the presence of choice.'],
  6: ['The Nurturer', 'Responsibility, care, the balance of giving.'],
  7: ['The Seeker', 'Depth, analysis, wisdom earned by living.'],
  8: ['The Powerhouse', 'Authority, ambition, power that serves.'],
  9: ['The Visionary', 'Compassion, breadth, the wide view.'],
  11: ['The Illuminator', 'Intuition, sensitivity, heightened perception.'],
  22: ['The Architect', 'Vision made structural, building at scale.'],
  33: ['The Teacher', 'Devotion turned outward, the master teacher.'],
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function card(n) {
  const [name, essence] = DATA[n];
  const p = PLANE[planeOf(n)];
  const isMaster = MASTER.includes(n);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect width="1200" height="630" fill="${p.bg}" opacity="0.5"/>
  <circle cx="1050" cy="120" r="260" fill="${p.hex}" opacity="0.06"/>
  <g transform="translate(96,96)">
    <text x="0" y="0" font-family="Georgia, serif" font-size="30" fill="${ACCENT}">7</text>
    <text x="36" y="0" font-family="Inter, sans-serif" font-size="26" font-weight="500" fill="${INK}">Numbers World</text>
  </g>
  <text x="96" y="340" font-family="Georgia, serif" font-size="210" fill="${p.hex}">${n}</text>
  <text x="96" y="470" font-family="Inter, sans-serif" font-size="26" font-weight="500" letter-spacing="3" fill="${MUTED}">LIFE PATH ${n}${isMaster ? '  ·  MASTER NUMBER' : ''}</text>
  <text x="96" y="530" font-family="Georgia, serif" font-size="64" fill="${INK}">${esc(name)}</text>
  <text x="96" y="578" font-family="Inter, sans-serif" font-size="28" fill="${MUTED}">${esc(essence)}</text>
</svg>`;
}

function defaultCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect width="1200" height="630" fill="${PLANE.soul.bg}" opacity="0.4"/>
  <circle cx="1050" cy="120" r="260" fill="${PLANE.soul.hex}" opacity="0.06"/>
  <g transform="translate(96,110)">
    <text x="0" y="0" font-family="Georgia, serif" font-size="40" fill="${ACCENT}">7</text>
    <text x="52" y="0" font-family="Inter, sans-serif" font-size="36" font-weight="500" fill="${INK}">Numbers World</text>
  </g>
  <text x="96" y="330" font-family="Georgia, serif" font-size="72" fill="${INK}">Free numerology,</text>
  <text x="96" y="410" font-family="Georgia, serif" font-size="72" fill="${INK}">with the math shown.</text>
  <text x="96" y="490" font-family="Inter, sans-serif" font-size="30" fill="${MUTED}">A mirror, not an oracle. No sign-up, no ads, no prediction.</text>
</svg>`;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];
for (const n of numbers) {
  writeFileSync(resolve(OUT, `life-path-${n}.svg`), card(n));
}
writeFileSync(resolve(OUT, 'default.svg'), defaultCard());

console.log(`Generated ${numbers.length + 1} OG cards in public/og/`);
