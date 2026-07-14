/**
 * matrix-position-deepdive.ts — expanded per-position content.
 *
 * FIREWALL: Destiny Matrix register only. Receives the Fable batch from
 * FABLE-BRIEF-matrix-positions.md. Each entry EXPANDS the fixed POSITIONS
 * seeds in destiny-matrix.ts; it never alters labels, rings, or derivations.
 *
 * The /matrix/positions/[slug] route works WITHOUT this data (seed fallback)
 * and upgrades automatically as entries land. Partial batches are fine.
 */

export interface PositionDeepDive {
  whatItIs: string;
  howDerived: string;
  howToRead: string;
  commonMisread: string;
  oneLine: string;
}

/** Slug -> engine position id. Fixed, matches FABLE-BRIEF-matrix-positions.md. */
export const POSITION_SLUGS: Record<string, { id: 'E'|'A'|'B'|'C'|'D'|'F'|'G'|'H'|'I'; derivation: string }> = {
  'center':       { id: 'E', derivation: 'the sum of the day, month, year, and synthesis values, reduced' },
  'calling':      { id: 'A', derivation: 'the birth day, reduced' },
  'material':     { id: 'C', derivation: 'the digit-sum of the birth year, reduced' },
  'past':         { id: 'B', derivation: 'the birth month' },
  'growth':       { id: 'D', derivation: 'the day, month, and year values added together, reduced' },
  'sky-past':     { id: 'F', derivation: 'the calling and past values added together, reduced' },
  'earth-past':   { id: 'G', derivation: 'the past and material values added together, reduced' },
  'earth-future': { id: 'H', derivation: 'the material and growth values added together, reduced' },
  'sky-future':   { id: 'I', derivation: 'the growth and calling values added together, reduced' },
};

/** Keyed by slug. Populated by the validated Fable batch. Empty until then. */
export const matrixPositionDeepDive: Record<string, PositionDeepDive> = {
  'center': {
    whatItIs: "A Destiny Matrix chart is an eight-pointed diagram built from a birth date, and the center is the point every other position is read against. In this system it holds the core task: the domain a person meets most often across every area of life, in work, in love, in the quieter parts of a day. It names where attention keeps returning, not an outcome that has been decided.",
    howDerived: "The center is derived by adding the day, month, and year values together with the synthesis point that sits between them, then reducing the total to fall between 1 and 22. It gathers all four base energies of the chart into one.",
    howToRead: "Read the center first, then hold every other position in relation to it, because the matrix reads the outer points as ways this central energy expresses itself. A calling or a bridge means something different depending on what sits at the middle. Start here, settle into it, and only then move outward.",
    commonMisread: "Newcomers often treat the center as a verdict on the whole life, a fixed identity handed down. It is better held as the theme a person works with, not a sentence passed on them; the same central arcana can be lived many ways.",
    oneLine: "The center of a Destiny Matrix holds the core task, the domain met most across life, read before everything else."
  },
  'calling': {
    whatItIs: "In a Destiny Matrix chart, the calling position sits at the top of the diagram and names the higher-purpose direction: what a nature reaches toward rather than what it already is. It describes an orientation, a pull, the kind of meaning a person tends to move in the direction of. It is a direction of travel, not a destination promised.",
    howDerived: "The calling is derived from the birth day alone, reduced to fall between 1 and 22. Of all the positions it stays closest to a single raw piece of the birth date.",
    howToRead: "Read the calling as the upward axis of the chart, the aim the center is trying to grow toward. It pairs naturally with the material position at the bottom, which grounds it; a calling without its material counterpart can read as aspiration with no floor under it. Hold the two together.",
    commonMisread: "People often read the calling as a career they are destined for, a job title waiting to be claimed. It is looser than that, a quality of purpose that can take many outward forms; the arcana here describes the flavor of the reaching, not the role.",
    oneLine: "The calling position names the higher-purpose direction a nature reaches toward, the upward aim of the chart."
  },
  'material': {
    whatItIs: "In a Destiny Matrix chart, the material position sits at the bottom of the diagram and holds the worldly, inherited dimension: security, the body, money, and the ancestral patterns carried through a family. It names the ground a life stands on and the practical realm where energy meets consequence. It describes a domain of attention, not a fortune told.",
    howDerived: "The material position is derived from the digit-sum of the birth year, reduced to fall between 1 and 22. It draws on the part of the birth date most tied to lineage and era.",
    howToRead: "Read the material position as the lower anchor of the chart, the counterweight to the calling at the top. Together they form the vertical axis, purpose above and ground below, and the center sits between them holding both. A chart is easier to read once this axis is clear.",
    commonMisread: "Newcomers sometimes read a difficult arcana here as a sentence of hardship or poverty. In this system it marks where material attention concentrates, the area asking for deliberate care; a demanding arcana names work to be done, not a lack to be endured.",
    oneLine: "The material position holds the worldly, inherited dimension of a chart: security, the body, and ancestral pattern."
  },
  'past': {
    whatItIs: "In a Destiny Matrix chart, the past position sits on the left of the diagram and holds early conditioning: the patterns carried in from before, whether that is read as childhood formation or as something older, depending how literally a reader takes the frame. It describes the material a person starts with rather than chooses. It names a shaping influence, not a fate fixed at birth.",
    howDerived: "The past position is derived from the birth month, taken directly. Of all the positions it is the least transformed from the raw birth date.",
    howToRead: "Read the past position as the inward edge of the horizontal axis, paired with growth on the right; together they trace where a person has come from and where deliberate effort points. The past is not a weight to be escaped but context to be understood. Hold it beside the center to see what the core task is working with.",
    commonMisread: "Newcomers sometimes read this position as damage or baggage, a wound that defines them. In this system it names formative material, some of it a resource; the arcana here describes what was shaped early, not a flaw to be fixed.",
    oneLine: "The past position holds early conditioning, the patterns carried in from before, the material a life starts with."
  },
  'growth': {
    whatItIs: "In a Destiny Matrix chart, the growth position sits on the right of the diagram and names the direction that opens through deliberate development: what becomes available when a person works at it rather than what arrives on its own. It describes an edge, the place effort tends to pay out. It marks a direction of possible movement, not an achievement promised.",
    howDerived: "The growth position is derived by adding the day, month, and year values together and reducing the total to fall between 1 and 22. It draws on the same three base energies the center gathers, without the synthesis point.",
    howToRead: "Read growth as the forward edge of the horizontal axis, the counterpart to the past on the left. Where the past names what was given, growth names what can be built; the two describe a line of travel with the center holding its middle. This position rewards being read as an invitation rather than a demand.",
    commonMisread: "People often read the growth position as a guarantee, the direction their life is bound to go. It is conditional, an opening that deliberate attention can take up or leave; the arcana here names what effort can develop, not what arrives on its own.",
    oneLine: "The growth position names the direction that opens through deliberate effort, the forward edge of a chart."
  },
  'sky-past': {
    whatItIs: "In a Destiny Matrix chart, the sky-past bridge is one of four integration points that sit between the main directions, this one between the calling above and the past behind. It describes how a person's higher-purpose direction meets the material they were formed with. It names a meeting place, a domain where two energies of the chart negotiate.",
    howDerived: "The sky-past bridge is derived by adding the calling and past values together and reducing the total to fall between 1 and 22. It is a blend of the two positions it sits between.",
    howToRead: "Read a bridge as the conversation between its two neighbors, not as a lesser position tucked in the corner. The sky-past bridge shows how aspiration and origin inform each other, whether they pull together or against. It is read after the center and the four directions, because it only makes sense once those are clear.",
    commonMisread: "Newcomers often skip the bridges as minor or decorative, background to the real positions. In this system they carry the integration work of the chart; a bridge names where two domains are learning to hold each other, which is rarely a small thing.",
    oneLine: "The sky-past bridge is an integration point between the calling and the past, where aspiration meets origin."
  },
  'earth-past': {
    whatItIs: "In a Destiny Matrix chart, the earth-past bridge is an integration point sitting between the past and the material, the lower-left meeting of the diagram. It describes how early conditioning meets the worldly, practical dimension of a life. It names where formation and material reality inform one another.",
    howDerived: "The earth-past bridge is derived by adding the past and material values together and reducing the total to fall between 1 and 22. It blends the two positions on either side of it.",
    howToRead: "Read this bridge as the negotiation between where a person came from and the ground they stand on, whether inheritance and security reinforce each other or strain. Like all bridges it sits beneath the four directions in reading order. Hold it once the past and material positions are both clear.",
    commonMisread: "This position is often passed over as a secondary detail. It carries real weight in the chart: the earth-past bridge names how ancestral and material patterns meet, an area that tends to repay attention rather than reward being ignored.",
    oneLine: "The earth-past bridge is an integration point between the past and the material, where formation meets ground."
  },
  'earth-future': {
    whatItIs: "In a Destiny Matrix chart, the earth-future bridge is an integration point between the material below and growth ahead, the lower-right meeting of the diagram. It describes how the practical, worldly dimension of a life meets the direction that opens through effort. It names where security and development come into contact.",
    howDerived: "The earth-future bridge is derived by adding the material and growth values together and reducing the total to fall between 1 and 22. It is a blend of its two neighboring positions.",
    howToRead: "Read this bridge as the meeting of ground and growth, whether material stability supports development or holds it back. It sits with the other three bridges after the center and directions in reading order. It becomes legible once the material and growth positions are settled.",
    commonMisread: "Like the other bridges, this one is often dismissed as filler between the important points. It marks genuine integration work: the earth-future bridge names how the ground a person stands on shapes what they can build, which is not a minor concern.",
    oneLine: "The earth-future bridge is an integration point between the material and growth, where ground meets development."
  },
  'sky-future': {
    whatItIs: "In a Destiny Matrix chart, the sky-future bridge is an integration point between growth and the calling, the upper-right meeting of the diagram. It describes how the direction that opens through effort meets the higher-purpose the chart reaches toward. It names where development and aspiration inform each other.",
    howDerived: "The sky-future bridge is derived by adding the growth and calling values together and reducing the total to fall between 1 and 22. It blends the two positions it sits between.",
    howToRead: "Read this bridge as the conversation between what a person is building and what they are reaching for, whether the two align or diverge. It is read alongside the other bridges, after the center and the four directions have been held. It clarifies once growth and calling are both understood.",
    commonMisread: "Newcomers tend to treat this as a lesser corner of the chart. In this system it carries the integration between effort and aspiration; the sky-future bridge names where growth and calling meet, a domain worth reading closely rather than skipping.",
    oneLine: "The sky-future bridge is an integration point between growth and the calling, where development meets aspiration."
  },
};
