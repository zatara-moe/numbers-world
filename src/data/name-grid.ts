// Numbers World : name-and-grid content data (Phase 2 of the living matrix).
// The Name Chart and its three relationships to the Birth Chart, per Phillips.
// This is SOURCED technique, stated plainly as his method (unlike the
// compatibility-5 extension, which required flags). Prose renders around FIXED
// engine values (letter values from name.ts, planes, isolation rules); nothing
// here recomputes an assignment or a letter value.
// Register: quiet precision, mirror not oracle. Name-change advice appears only
// as a report of what Phillips suggests, never as instruction to the reader.

export const nameGrid = {
  intro:
    "Your name has a chart of its own. Each letter converts to a number, and those numbers land on the same three by three grid as your birth date, one cell per digit. Phillips calls this the Name Chart, and he reads it side by side with the Birth Chart, looking for three relationships: the name can balance a weakness, intensify a strength, or do little either way. Use the name you most identify with, whether that is your birth name, a nickname, a married name, or a name you chose. The chart follows the name you actually live under.",

  whichName:
    'Use the name you go by, not necessarily the one on your birth certificate. Phillips works with the name a person most identifies with: a nickname, a married name, or a chosen name all count.',

  relationships: {
    balance:
      "The name supplies what the birth chart lacks: letters landing in empty cells, or weight arriving on an underfed plane. Phillips reads this as the most desirable relationship, since the name helps a person develop what the birth date did not hand them. A name that completes a row the birth chart left open is the clearest case.",
    intensify:
      'The name piles onto a plane or number the birth chart already holds in strength. Phillips reads this as the least desirable relationship: wherever power over-concentrates, he writes, compounded weakness follows. The chart leans harder in a direction it already leaned.',
    nothing:
      "The name neither fills a gap nor adds to a strength, or it repeats the same empty spaces the birth chart has. Phillips goes as far as suggesting a change of spelling, or even a new name, to bring better balance, since a birth chart cannot change but a name can. This site only describes the relationship it finds; what you do with a name is yours.",
  },

  reconnects:
    "This name reaches the exact cells that were cutting a corner number off from the rest of the chart. Phillips reads a birth chart's isolated corner as reconnected when the 5, or the corner's linking numbers, get developed, and a name can supply those same cells directly. The isolated quality gains a channel to the rest of the chart.",

  mirror:
    "Set the two charts side by side. Where does your name reach that your birth date does not, and does that match anything you have noticed about what this name feels like to live under?",

  needsFeature: null,
  sourceQuery: null,
};
