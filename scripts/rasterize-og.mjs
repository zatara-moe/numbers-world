/**
 * rasterize-og.mjs
 * Converts the generated OG SVG cards in public/og/ to PNG (1200×630).
 * PNG is the most broadly compatible OG image format across platforms.
 * Run after generate-og.mjs: node scripts/rasterize-og.mjs
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIR = resolve(__dirname, '../public/og');

const svgs = readdirSync(DIR).filter((f) => f.endsWith('.svg'));
let count = 0;
for (const file of svgs) {
  const svg = readFileSync(resolve(DIR, file));
  const out = resolve(DIR, basename(file, '.svg') + '.png');
  await sharp(svg, { density: 144 }).resize(1200, 630).png().toFile(out);
  count++;
}
console.log(`Rasterized ${count} OG cards to PNG in public/og/`);
