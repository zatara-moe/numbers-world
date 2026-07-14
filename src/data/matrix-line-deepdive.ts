/**
 * matrix-line-deepdive.ts — overlay guide prose for the Destiny Matrix.
 * Geometry fixed by destiny-matrix.ts and matrix-reveal.ts; this file describes it.
 * FIREWALL: matrix register only. honestNote carries only the overlay-specific
 * caveat; origin/mirror framing lives on /matrix/method.
 */
export interface LineDeepDive {
  whatItIs: string;
  howItRuns: string;
  howToRead: string;
  honestNote: string;
  oneLine: string;
}
export const LINE_SLUGS: Record<string, { label: string; runs: string; accent: string }> = {
  'love':        { label: 'The love line',   runs: 'from the sky-past bridge through the center to the earth-future bridge', accent: 'var(--phys)' },
  'money':       { label: 'The money line',  runs: 'from the sky-future bridge through the center to the earth-past bridge', accent: 'var(--soul)' },
  'karmic-tail': { label: 'The karmic tail', runs: 'along the four raw digits of the birth year, each read as an arcana', accent: 'var(--accent)' },
};
export const matrixLineDeepDive: Record<string, LineDeepDive> = {
  'love': {
    whatItIs: "The love line is the Destiny Matrix overlay that this system associates with relationship: how a person tends to enter connection, what the bond keeps returning to, and what partnership asks of them over time. It is a lens laid across three positions of the chart, not a separate reading of its own. In this system, the line describes a relational theme, not a relationship outcome.",
    howItRuns: "It runs as a diagonal across the chart, from the sky-past bridge in the upper left, through the center, to the earth-future bridge in the lower right; three positions in all, read as a sequence. Each position holds an arcana from 1 to 22, and those three arcana are the line.",
    howToRead: "Read the three arcana in order and let the center carry the most weight, since it is also the core task of the whole chart; the matrix reads the line as relationship passing through whatever the life keeps working on anyway. Hold each arcana as its usual conscious and shadow pair rather than a romantic verdict. If the same arcana appears more than once along the line, this system reads that as the theme concentrating, asking for more deliberate attention in how connection is approached.",
    honestNote: "The name is the tradition's, and the line does not forecast romance, compatibility, or whether a relationship arrives or lasts. It names where relational attention tends to gather.",
    oneLine: "The overlay this system links to relationship: three arcana across the chart naming a relational theme, never a romantic forecast."
  },
  'money': {
    whatItIs: "The money line is the Destiny Matrix overlay that this system associates with material life: how a person tends to relate to resources, security, and the work that produces them. Like the love line, it is a lens across three positions of the chart rather than a reading of its own. In this system, the line describes a material theme, not a financial outlook.",
    howItRuns: "It runs as the opposite diagonal, from the sky-future bridge in the upper right, through the center, to the earth-past bridge in the lower left; three positions, read as a sequence. Each position holds an arcana from 1 to 22, and those three arcana are the line.",
    howToRead: "Read the three arcana in order and let the center carry the most weight, since it is also the core task of the whole chart; the matrix reads the line as material life passing through whatever the life keeps working on anyway. Hold each arcana as its conscious and shadow pair rather than a verdict on earning or security. If the same arcana appears more than once along the line, this system reads that as the theme concentrating, asking for more deliberate attention in how resources are handled.",
    honestNote: "The name is the tradition's, and the line does not forecast wealth, income, or financial events. It names where material attention tends to gather.",
    oneLine: "The overlay this system links to material life: three arcana across the chart naming a resource theme, never a wealth forecast."
  },
  'karmic-tail': {
    whatItIs: "The karmic tail is the Destiny Matrix overlay drawn from the birth year itself: the tradition reads it as material carried in from before the life begins, however literally or loosely that frame is taken. Despite the name, it is the same mirror as the rest of the chart, a set of arcana naming themes, not a ledger of anything owed. In this system, the tail describes inherited emphasis, not judgment.",
    howItRuns: "The four digits of the birth year are taken separately, never summed, and each is read as an arcana from 1 to 22, with any zero read as 22. A year like 1985 gives the four arcana 1, 9, 8, and 5; a year like 2000 gives 2, 22, 22, and 22.",
    howToRead: "Read each digit as its own arcana, holding the usual conscious and shadow pair, and notice repeats before anything else: when the same digit appears more than once, this system reads that arcana's material as concentrated, a theme that shows up with more weight because it appears more than once. The tradition's past-life framing is the tradition's claim; the practical reading is simply that these themes tend to feel present from early on. The tail sits alongside the chart, coloring it rather than overruling it.",
    honestNote: "A repeated digit is concentration of attention, never a sentence, a debt, or something owed. The word karmic is the tradition's; nothing in the tail is a punishment.",
    oneLine: "The birth year's four digits read as arcana: inherited emphasis in this system, with repeats as concentration, never as debt."
  },
};
