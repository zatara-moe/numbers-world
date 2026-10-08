/**
 * build-cities.mjs: makes public/data/cities.json for the astrology birth-place search.
 *
 * Run: node scripts/build-cities.mjs   (only needed if the city list changes)
 * Source: city-timezones (MIT), 7,000+ cities with coordinates and IANA time zones.
 * Output rows: [label, latitude, longitude, timeZone], biggest cities first, so the
 * file loads only when someone opens the birth-time panel and never at page load.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const src = JSON.parse(readFileSync('node_modules/city-timezones/data/cityMap.json', 'utf8'));
const seen = new Set();
const rows = src
  .filter((c) => c.timezone && Number.isFinite(c.lat) && Number.isFinite(c.lng))
  .sort((a, b) => (b.pop || 0) - (a.pop || 0))
  .map((c) => {
    const place = c.iso2 === 'US' || c.iso2 === 'CA' || c.iso2 === 'AU' || c.iso2 === 'IN' ? `${c.city}, ${c.province}, ${c.iso2}` : `${c.city}, ${c.country}`;
    return [place, Math.round(c.lat * 1000) / 1000, Math.round(c.lng * 1000) / 1000, c.timezone];
  })
  .filter((r) => (seen.has(r[0]) ? false : seen.add(r[0])));
mkdirSync('public/data', { recursive: true });
writeFileSync('public/data/cities.json', JSON.stringify(rows));
console.log(`cities.json: ${rows.length} places`);
