/**
 * rasterize-og.mjs
 * Converts the generated OG SVG cards in public/og/ to PNG (1200×630).
 * PNG is the most broadly compatible OG image format across platforms.
 * Run after generate-og.mjs: node scripts/rasterize-og.mjs
 */
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// The build server has none of the site's fonts, so the cards used to come out in a
// plain fallback face. Point the image library at our own copies (scripts/og-fonts)
// before it loads: it reads this setting once, on import.
const conf = resolve(mkdtempSync(resolve(tmpdir(), 'og-fonts-')), 'fonts.conf');
writeFileSync(conf, `<?xml version="1.0"?><fontconfig><dir>${resolve(__dirname, 'og-fonts')}</dir><cachedir>${dirname(conf)}</cachedir></fontconfig>`);
process.env.FONTCONFIG_FILE = conf;
const { default: sharp } = await import('sharp');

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
