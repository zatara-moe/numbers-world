/** validate-matrix-lines.mjs — stop-gate for the line overlay batch. */
import { readFileSync } from 'fs';
const raw0 = readFileSync('src/data/matrix-line-deepdive.ts', 'utf8');
const s = raw0.indexOf('matrixLineDeepDive: Record');
const raw = s >= 0 ? raw0.slice(s) : raw0;
const FIELDS = ['whatItIs','howItRuns','howToRead','honestNote','oneLine'];
const SLUGS = ['love','money','karmic-tail'];
const errors=[], warns=[];
const entryRe = /'([a-z-]+)'\s*:\s*\{([\s\S]*?)\}\s*,?\s*(?='[a-z-]+'\s*:|\}\s*;)/g;
const entries={}; let m;
while((m=entryRe.exec(raw))!==null){ const b=m[2],f={}; for(const fld of FIELDS){const fm=b.match(new RegExp(fld+String.raw`\s*:\s*(["'])([\s\S]*?)\1\s*,?`)); if(fm)f[fld]=fm[2];} entries[m[1]]=f; }
const keys=Object.keys(entries);
console.log(`Found ${keys.length} line entries: ${keys.join(', ')||'(none)'}`);
if(!keys.length){console.log('\nStub state, nothing to validate.');process.exit(0);}
const PRED=/\byou will\b|\bexpect to\b|\bthis predicts\b|\bis going to\b/i;
const HYPE=/\bjourney\b|\bunlock\b|\bmanifest\b|\bnative frequency\b|\bhigh vibration\b|\bactivate your\b/i;
const FW=/\bplane\b|\blife path\b|\bcheiro\b|\bbuchanan\b|\barrow(s)? of\b|\bpythagorean\b/i;
const sc=str=>(str.match(/[.!?](\s|$)/g)||[]).length;
for(const k of keys){ const e=entries[k], at=`line ${k}`;
  if(!SLUGS.includes(k)) errors.push(`${at}: unknown slug`);
  for(const f of FIELDS){ if(!(f in e))errors.push(`${at}: missing "${f}"`); else if(!e[f].trim())errors.push(`${at}: empty "${f}"`); }
  const all=FIELDS.map(f=>e[f]||'').join(' ');
  if(all.includes('\u2014'))errors.push(`${at}: em dash glyph`);
  if(/\\u2014/.test(all))errors.push(`${at}: escaped u2014`);
  const p=all.match(PRED); if(p)errors.push(`${at}: predictive "${p[0]}"`);
  const h=all.match(HYPE); if(h)errors.push(`${at}: hype "${h[0]}"`);
  const w=all.match(FW); if(w)errors.push(`${at}: FIREWALL "${w[0]}"`);
  if(e.oneLine&&e.oneLine.length>140)errors.push(`${at}: oneLine ${e.oneLine.length} chars`);
  for(const f of ['whatItIs','howToRead']){ if(e[f]){const n=sc(e[f]); if(n<2||n>3)warns.push(`${at}: "${f}" ${n} sentences (2-3)`);}}
}
// money/love must include the "not a forecast" honesty
for(const k of ['money','love']){ if(entries[k]){ const t=(entries[k].honestNote||'').toLowerCase(); if(!/not a forecast|does not forecast|not a promise|not a prediction/.test(t)) errors.push(`line ${k}: honestNote must state it is not a forecast`);}}
console.log('');
if(warns.length){console.log(`WARNINGS (${warns.length}):`);warns.forEach(w=>console.log('  ~ '+w));console.log('');}
if(errors.length){console.log(`ERRORS (${errors.length}):`);errors.forEach(e=>console.log('  ✗ '+e));console.log('\nSTOP GATE: FAILED');process.exit(1);}
console.log('STOP GATE: PASSED'+(warns.length?' (with warnings)':''));
