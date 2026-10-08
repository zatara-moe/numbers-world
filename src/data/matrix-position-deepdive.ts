/**
 * matrix-position-deepdive.ts: expanded per-position content.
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
    whatItIs: "The sky-past bridge is the upper-left meeting point of the chart, where the calling arcana and the past arcana blend into one number. It covers the seam between aspiration and formation: what a person reaches for, read against what shaped them before they could choose. The tradition frames the past parent in past-life terms; taken plainly, this bridge asks whether early conditioning feeds the aspiration or quietly argues with it. The number names the terms of that question, not its answer.",
    howDerived: "Add the calling arcana at the top of the chart to the past arcana on the left, then reduce if the sum passes 22. A calling of 16 and a past of 9 make 25, which reduces to 7. The result is read as its own arcana, not as a footnote to either parent.",
    howToRead: "Read it after the two positions it joins, never first. If calling and past pull in different directions, this bridge states the pull without resolving it. Hold it against the center as well; a bridge that repeats the core task carries more weight in this system than one standing alone. The tradition treats the blend as inherited purpose. The more defensible reading is smaller: it marks where old formation and current ambition touch.",
    commonMisread: "The frequent error is taking this bridge as a verdict on whether someone is on their path. It describes a relation between two positions, not a grade. A hard arcana here does not mean the aspiration is wrong; it means formation and aspiration have unfinished business.",
    oneLine: "The sky-past bridge asks how what a person reaches for sits with what shaped them first, and leaves the answer to the person."
  },
  'earth-past': {
    whatItIs: "Attitudes about money and safety arrive early, usually before anyone in the house names them out loud. The earth-past bridge is where the chart holds that inheritance: the lower-left blend of the past position and the material position, formation meeting ground. Of the four bridges it is the only one whose parents both look backward and downward at once, toward what was given rather than what is being built, which is why readings here so often sound like family history told through a bank account. The tradition calls this inheritance karmic; the name is the tradition's, and the plainer claim underneath it is that security patterns tend to be absorbed rather than chosen. Whether an absorbed pattern is currently steadying a person or straining them is exactly what a chart cannot settle on its own.",
    howDerived: "The past arcana on the left and the material arcana at the bottom are summed, reducing only if the result passes 22. A past of 14 and a material of 8 make exactly 22, which is preserved in this system as its own arcana rather than reduced to 4. Sums of 22 or below stand as they are.",
    howToRead: "This bridge reads as a conversation between neighbors: the past position supplies the pattern, the material position supplies the ground it landed on. Check whether the same arcana appears in either parent; repetition marks a theme the whole lower-left corner is carrying. Then put the practical question the tradition dresses in older language: is the inherited stance toward security funding this person's present life, or billing it.",
    commonMisread: "Readers often take a heavy arcana here as proof of a cursed family line, which imports more fatalism than the arithmetic supports. The bridge describes a learned relationship to material safety. Learned relationships can be renegotiated, and nothing in the derivation says otherwise.",
    oneLine: "The earth-past bridge tracks the security habits a household hands down, and leaves open what the current owner does with them."
  },
  'earth-future': {
    whatItIs: "What does the current ground actually permit? The earth-future bridge holds that question in the lower right of the chart, where the material position meets the growth position. Its particular tension is a budgeting problem in the widest sense: whether present stability is the fuel for the next effort or the fence around it, and a single arcana cannot say which without the person's own account of their circumstances. The tradition reads this corner as resources meeting destiny; destiny is the tradition's word, and the working content is closer to capacity.",
    howDerived: "Sum the material arcana at the bottom with the growth arcana on the right. A material of 6 and a growth of 12 make 18, which needs no reduction and stands directly as the bridge arcana. Only sums above 22 reduce.",
    howToRead: "Start from the material parent, since this bridge inherits its realism from there, then let the growth parent set the direction of the question. Compare the result with the center; when the two rhyme, the core task is likely running through practical life rather than around it. Avoid reading the arcana as a forecast of prosperity. It describes how effort and ground currently relate, on the evidence of a birth date, which is thin evidence and should be held that way.",
    commonMisread: "The common misstep is treating this bridge as a money-luck indicator, a yes or no on abundance. It is a relation, not a quantity. A person with modest ground and a well-matched growth pattern can read stronger here than someone with more resources pointed nowhere.",
    oneLine: "The earth-future bridge sits where present ground and next effort negotiate, without ruling on who wins."
  },
  'sky-future': {
    whatItIs: "Two forward-facing positions meet in the upper right: growth on the right edge, calling at the top, blended into one arcana. The sky-future bridge is the only place in the chart where both inputs point ahead, so its tension is not past against present but effort against aim, whether the thing being built and the thing being reached for are the same thing. In this system the convergence gets called the path of realization; the phrase promises more than a sum of two numbers can deliver. What the number can do is name the register in which building and aiming currently meet, and leave the alignment itself for the person to judge.",
    howDerived: "The blend here is growth plus calling, with any sum above 22 reduced by repeated digit-summing. A growth of 21 and a calling of 19 make 40, which collapses to 4 in one step. Large sums can drop a long way; the small arcana that results carries no less weight for the fall.",
    howToRead: "Read this bridge last among the four, once the backward-looking corners are in view, because it borrows meaning from contrast with them. Weigh it against the calling parent in particular; where the two diverge sharply, the reading usually turns on whether daily effort has drifted from the stated aim. That is a question to put to the person, not a fact to announce. The chart supplies the vocabulary, the conversation supplies the content.",
    commonMisread: "Newcomers tend to skip the bridges entirely and jump from calling straight to conclusions, and this corner suffers most from the shortcut, because the gap between calling and current effort is precisely what it exists to describe. Skipping it turns aspiration into prophecy. Reading it keeps aspiration a working question.",
    oneLine: "The sky-future bridge holds effort and aim in one number, and reports their relation rather than a destination."
  },
};
