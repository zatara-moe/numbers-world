/**
 * destiny-matrix.ts: the Destiny Matrix engine and its arcana corpus.
 *
 * FIREWALL NOTE. This system is NOT Pythagorean. It is a separate, syncretic
 * tradition (tarot + kabbalah + numerology, arranged by Natalia Ladini in 2006).
 * Its register, Major Arcana, karmic tail, shadow work, must never be
 * cross-wired onto the site's Pythagorean pages, exactly as Cheiro's compound
 * meanings are kept off angel-number moment-readings. It lives only under
 * /matrix/*, with its own disclaimer frame and its own voice.
 *
 * METHOD NOTE. Sources disagree on the derivation (some center = D+M+Y; others
 * = A+B+C+D). We implement the eight-point method from destiny-matrix.cc, which
 * ships working code and a validated worked example (07.01.1987). Reduction:
 * any value > 22 reduces by repeated digit-sum until <= 22; 22 is preserved.
 * This choice is stated openly on the page, the transparency is the point.
 */

export interface Matrix {
  A: number; B: number; C: number; D: number; E: number;
  F: number; G: number; H: number; I: number;
  tail: number[];
}

export function reduce(n: number): number {
  while (n > 22) n = String(n).split('').reduce((a, d) => a + Number(d), 0);
  return n;
}

function sumDigits(n: number): number {
  return String(n).split('').reduce((a, d) => a + Number(d), 0);
}

export function computeMatrix(day: number, month: number, year: number): Matrix {
  const A = reduce(day);
  const B = reduce(month);
  const C = reduce(sumDigits(year));
  const D = reduce(A + B + C);
  const E = reduce(A + B + C + D);
  const F = reduce(A + B);
  const G = reduce(B + C);
  const H = reduce(C + D);
  const I = reduce(D + A);
  const tail = String(year).split('').map((d) => (Number(d) === 0 ? 22 : reduce(Number(d))));
  return { A, B, C, D, E, F, G, H, I, tail };
}

export interface Arcana {
  name: string;
  domain: string;
  conscious: string;
  shadow: string;
}

/**
 * The 22 Major Arcana, rewritten into descriptive "mirror" language from
 * practitioner summaries. Every entry pairs a conscious path with a shadow
 * path: no arcana is a verdict, and none is described predictively.
 */
export const ARCANA: Record<number, Arcana> = {
  1:  { name: 'The Magician',      domain: 'focused will',                     conscious: 'translating intention into result, purposeful action',  shadow: 'scattered effort, skill used without ethical grounding' },
  2:  { name: 'The High Priestess',domain: 'intuition',                        conscious: 'receptivity, patience with what is not yet known',       shadow: 'indecision, refusing to act on what is already understood' },
  3:  { name: 'The Empress',       domain: 'creative abundance',               conscious: 'nurturing generosity, fertility of ideas',              shadow: 'overextension, giving past the point of depletion' },
  4:  { name: 'The Emperor',       domain: 'structure',                        conscious: 'disciplined foundation-building, lasting order',         shadow: 'rigidity, control mistaken for safety' },
  5:  { name: 'The Hierophant',    domain: 'transmitted wisdom',               conscious: 'teaching as service, belonging to something larger',    shadow: 'dogmatism, deferring to authority over discernment' },
  6:  { name: 'The Lovers',        domain: 'values-aligned choice',            conscious: 'partnership as a mirror, love as becoming',             shadow: 'avoiding commitment, using relationships to escape' },
  7:  { name: 'The Chariot',       domain: 'directed momentum',                conscious: 'movement despite obstacles, persistent will',           shadow: 'forcing outcomes, unable to stop when stopping is right' },
  8:  { name: 'Strength',          domain: 'gentle courage',                   conscious: 'compassionate power, managing instinct',                shadow: 'suppressed intensity surfacing as control' },
  9:  { name: 'The Hermit',        domain: 'the wisdom of solitude',           conscious: 'inward orientation, guiding from experience',           shadow: 'isolation as avoidance, unable to receive help' },
  10: { name: 'Wheel of Fortune',  domain: 'cyclical change',                  conscious: 'recognizing that timing is not personal',               shadow: 'fatalism, freezing during transition' },
  11: { name: 'Justice',           domain: 'cause and effect',                 conscious: 'honesty and accountability made visible',               shadow: 'harsh judgment of self and others' },
  12: { name: 'The Hanged Man',    domain: 'the productive pause',             conscious: 'seeing from a new angle, surrender for perspective',    shadow: 'martyrdom, waiting as avoidance' },
  13: { name: 'Death',             domain: 'necessary endings',                conscious: 'clearing space, releasing what has completed',          shadow: 'clinging to what must go, fear of the threshold' },
  14: { name: 'Temperance',        domain: 'integration',                      conscious: 'blending opposites, patience with slow process',        shadow: 'chronic moderation, fear of intensity' },
  15: { name: 'The Devil',         domain: 'material mastery',                 conscious: 'shadow work, facing what has been denied',              shadow: 'entrapment in comfort, patterns of attachment' },
  16: { name: 'The Tower',         domain: 'dissolution of false structures',  conscious: 'disruption that reveals what was not stable',           shadow: 'reading all disruption as punishment' },
  17: { name: 'The Star',          domain: 'long-range vision',                conscious: 'healing, quiet orientation to what matters',            shadow: 'naive idealism, bypassing present imperfection' },
  18: { name: 'The Moon',          domain: 'the unconscious depths',           conscious: 'intuitive perception, clarity after confusion',         shadow: 'unable to separate intuition from fear' },
  19: { name: 'The Sun',           domain: 'visible vitality',                 conscious: 'authentic expression, earned recognition',              shadow: 'performing for approval, difficulty with obscurity' },
  20: { name: 'Judgement',         domain: 'awakening to a calling',           conscious: 'reviewing and releasing the past',                      shadow: 'avoiding the call, endless self-examination' },
  21: { name: 'The World',         domain: 'integration and wholeness',        conscious: 'completing a cycle, genuine mastery',                   shadow: 'unable to begin what is next, performing wholeness' },
  22: { name: 'The Fool',          domain: 'pure beginning',                   conscious: 'total openness, the courage before accumulation',       shadow: 'recklessness, new starts without follow-through' },
};

/** Position metadata: id, life-domain label, and which ring it belongs to. */
export interface PositionMeta {
  id: keyof Omit<Matrix, 'tail'>;
  label: string;
  ring: 0 | 1 | 2;
  blurb: string;
}

export const POSITIONS: PositionMeta[] = [
  { id: 'E', ring: 0, label: 'Core task',        blurb: 'The energy met most repeatedly across every area of life. Read everything else in relation to it.' },
  { id: 'A', ring: 1, label: "Soul's calling",   blurb: 'The higher-purpose direction: what this nature reaches toward.' },
  { id: 'C', ring: 1, label: 'Material karma',   blurb: 'The inherited, worldly dimension: security, the physical, ancestral pattern.' },
  { id: 'B', ring: 1, label: 'Past / childhood', blurb: 'Early conditioning, or what is carried in from before, depending how literally you take the frame.' },
  { id: 'D', ring: 1, label: 'Conscious growth', blurb: 'The direction that opens through deliberate development.' },
  { id: 'F', ring: 2, label: 'Calling & origin',   blurb: 'An integration point between calling and origin.' },
  { id: 'G', ring: 2, label: 'Origin & material',  blurb: 'An integration point between origin and the material.' },
  { id: 'H', ring: 2, label: 'Material & growth',  blurb: 'An integration point between the material and growth.' },
  { id: 'I', ring: 2, label: 'Growth & calling',   blurb: 'An integration point between growth and calling.' },
];
