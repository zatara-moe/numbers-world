/**
 * validate-matrix-positions.mjs — stop-gate validator for the position batch.
 * Same voice constraints as the arcana validator, adapted to the 5 position fields.
 */
import { readFileSync } from 'fs';
const raw0 = readFileSync('src/data/matrix-position-deepdive.ts', 'utf8');
// Only parse the content record, not the POSITION_SLUGS mapping above it.
const recStart = raw0.indexOf('matrixPositionDeepDive: Record');
const raw = recStart >= 0 ? raw0.slice(recStart) : raw0;
const FIELDS = ['whatItIs','howDerived','howToRead','commonMisread','oneLine'];
const SLUGS = ['center','calling','material','past','growth','sky-past','earth-past','earth-future','sky-future'];
const errors=[], warns=[];

const entryRe = /'([a-z-]+)'\s*:\s*\{([\s\S]*?)\}\s*,?\s*(?='[a-z-]+'\s*:|\}\s*;)/g;
const entries={}; let m;
while((m=entryRe.exec(raw))!==null){
  const body=m[2], f={};
  for(const fld of FIELDS){
    const fm=body.match(new RegExp(fld+String.raw`\s*:\s*(["'])([\s\S]*?)\1\s*,?`));
    if(fm)f[fld]=fm[2];
  }
  entries[m[1]]=f;
}
const keys=Object.keys(entries);
console.log(`Found ${keys.length} position entries: ${keys.join(', ')||'(none)'}`);
if(!keys.length){console.log('\nStub state, nothing to validate.');process.exit(0);}

const PREDICTIVE=/\byou will\b|\bexpect to\b|\bthis means you are\b|\bis going to\b|\bawaits you\b/i;
const HYPE=/\bjourney\b|\bunlock\b|\bmanifest\b|\bnative frequency\b|\bhigh vibration\b|\bactivate your\b|\buniverse is telling\b/i;
const FIREWALL=/\bplane\b|\blife path\b|\bcheiro\b|\bbuchanan\b|\barrow(s)? of\b|\bpythagorean\b/i;
const sentCount=s=>(s.match(/[.!?](\s|$)/g)||[]).length;

for(const k of keys){
  const e=entries[k], at=`position ${k}`;
  if(!SLUGS.includes(k)) errors.push(`${at}: unknown slug (not in the fixed 9)`);
  for(const f of FIELDS){
    if(!(f in e)) errors.push(`${at}: missing "${f}"`);
    else if(!e[f].trim()) errors.push(`${at}: empty "${f}"`);
  }
  const all=FIELDS.map(f=>e[f]||'').join(' ');
  if(all.includes('\u2014')) errors.push(`${at}: em dash glyph`);
  if(/\\u2014/.test(all)) errors.push(`${at}: escaped \\u2014`);
  const pm=all.match(PREDICTIVE); if(pm) errors.push(`${at}: predictive "${pm[0]}"`);
  const hm=all.match(HYPE); if(hm) errors.push(`${at}: hype "${hm[0]}"`);
  const fw=all.match(FIREWALL); if(fw) errors.push(`${at}: FIREWALL drift "${fw[0]}"`);
  if(e.oneLine&&e.oneLine.length>140) errors.push(`${at}: oneLine ${e.oneLine.length} chars (max 140)`);
  for(const f of ['whatItIs','howToRead']){ if(e[f]){const n=sentCount(e[f]); if(n<2||n>3) warns.push(`${at}: "${f}" ${n} sentences (asks 2-3)`);}}
  for(const f of ['howDerived','commonMisread']){ if(e[f]){const n=sentCount(e[f]); if(n>2) warns.push(`${at}: "${f}" ${n} sentences (asks 1-2)`);}}
}
console.log('');
if(warns.length){console.log(`WARNINGS (${warns.length}):`);warns.forEach(w=>console.log('  ~ '+w));console.log('');}
if(errors.length){console.log(`ERRORS (${errors.length}):`);errors.forEach(e=>console.log('  ✗ '+e));console.log('\nSTOP GATE: FAILED');process.exit(1);}
console.log('STOP GATE: PASSED'+(warns.length?' (with warnings)':''));
