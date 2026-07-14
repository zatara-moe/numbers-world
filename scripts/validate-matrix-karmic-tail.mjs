/** validate-matrix-karmic-tail.mjs — stop-gate for the karmic tail batch. */
import { readFileSync } from 'fs';
const raw0 = readFileSync('src/data/matrix-karmic-tail-deepdive.ts', 'utf8');
const s = raw0.indexOf('matrixKarmicTailDeepDive: Record');
const raw = s >= 0 ? raw0.slice(s) : raw0;
const FIELDS = ['concentrates','defusing','workingWith','oneLine'];
const errors=[], warns=[];
const entryRe = /(\d+)\s*:\s*\{([\s\S]*?)\}\s*,?\s*(?=\d+\s*:|\}\s*;)/g;
const entries={}; let m;
while((m=entryRe.exec(raw))!==null){ const b=m[2],f={}; for(const fld of FIELDS){const fm=b.match(new RegExp(fld+String.raw`\s*:\s*(["'])([\s\S]*?)\1\s*,?`)); if(fm)f[fld]=fm[2];} entries[Number(m[1])]=f; }
const keys=Object.keys(entries).map(Number).sort((a,b)=>a-b);
console.log(`Found ${keys.length} karmic-tail entries: ${keys.join(', ')||'(none)'}`);
if(!keys.length){console.log('\nStub state, nothing to validate.');process.exit(0);}
const PRED=/\byou will\b|\bexpect to\b|\bthis predicts\b|\bis going to\b/i;
const HYPE=/\bjourney\b|\bunlock\b|\bmanifest\b|\bnative frequency\b|\bhigh vibration\b/i;
const FW=/\bplane\b|\blife path\b|\bcheiro\b|\bbuchanan\b|\bpythagorean\b/i;
// karmic-tail specific banned assertions (debt/owe/punishment/curse as fact)
const DEBT=/\b(you owe|is a debt|a punishment for|cursed by|karmic debt of)\b/i;
for(const k of keys){ const e=entries[k], at=`tail ${k}`;
  for(const f of FIELDS){ if(!(f in e))errors.push(`${at}: missing "${f}"`); else if(!e[f].trim())errors.push(`${at}: empty "${f}"`); }
  const all=FIELDS.map(f=>e[f]||'').join(' ');
  if(all.includes('\u2014'))errors.push(`${at}: em dash glyph`);
  if(/\\u2014/.test(all))errors.push(`${at}: escaped u2014`);
  const p=all.match(PRED); if(p)errors.push(`${at}: predictive "${p[0]}"`);
  const h=all.match(HYPE); if(h)errors.push(`${at}: hype "${h[0]}"`);
  const w=all.match(FW); if(w)errors.push(`${at}: FIREWALL "${w[0]}"`);
  const d=all.match(DEBT); if(d)errors.push(`${at}: asserts debt/punishment "${d[0]}"`);
  if(e.oneLine&&e.oneLine.length>140)errors.push(`${at}: oneLine ${e.oneLine.length} chars`);
  // every page must defuse in the defusing field
  const def=(e.defusing||'').toLowerCase();
  if(!/not a (debt|punishment|curse|verdict|sentence)|not something owed|not owed|marks a theme/.test(def)) errors.push(`${at}: defusing field must explicitly state it is not a debt/punishment`);
}
console.log('');
if(warns.length){console.log(`WARNINGS (${warns.length}):`);warns.forEach(w=>console.log('  ~ '+w));console.log('');}
if(errors.length){console.log(`ERRORS (${errors.length}):`);errors.forEach(e=>console.log('  ✗ '+e));console.log('\nSTOP GATE: FAILED');process.exit(1);}
console.log('STOP GATE: PASSED'+(warns.length?' (with warnings)':''));
