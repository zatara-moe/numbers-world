// Numbers World : mutual-filling content data (Phase 3 of the living matrix).
// Two birth charts on one grid, read in each direction. The two-chart
// comparison is sourced (Phillips compared complete charts in his counselling
// work); the cell-filling mechanic between two people is OUR EXTENSION and is
// flagged in every reading. The four outcomes reference the shipped classifier
// (name-grid-classify.ts) applied chart-to-chart; nothing here redefines them.
// Register: quiet precision, mirror not oracle. Structure on a grid, never a
// verdict on a relationship or a person. Directional: the UI runs each reading
// twice, once per direction, and the directions can differ.

export const mutualFilling = {
  intro:
    "Two birth charts can be laid on the same grid and read together. Comparing charts this way is Phillips's own practice; he set two complete charts side by side in his counselling work and read their differences. This view goes a step further, and the step is ours: we read whether one chart's numbers land in the cells the other chart leaves empty, the way a name chart can. Phillips makes no such claim about pairs, so hold these readings more lightly than the rest of the site. The reading also runs in both directions, and the two directions are rarely alike.",

  relationships: {
    reconnects:
      "One chart reaches the exact cells that were cutting a corner number off in the other. We read this as the most concrete form of structural support one chart can show another, borrowing Phillips's single-chart reconnection idea and applying it across two people. That crossing is our extension, not his claim, and it describes grid structure, not what either person is to the other.",
    balance:
      "One chart's numbers land in cells the other's birth date left empty. We read this as the pair's version of the balance a name chart can bring, a shape where one person's presence covers ground the other's chart does not. This is our extension of Phillips's single-chart idea, not something he states about pairs.",
    intensify:
      'One chart adds weight to a plane the other already leans on heavily. We read this as concentration doubling down: the shared register deepens, and so does its blind spot. This crossing of two charts is our reading, not a claim Phillips makes.',
    nothing:
      'One chart neither fills the other\u2019s gaps nor adds to its lean, or the two charts share the same empty spaces. We read this as a pairing the grids leave neutral, neither adding nor taking away, which says nothing about the people or what they build together. Again our extension, held lightly.',
  },

  directionality:
    'There are two readings here because the relationship runs both ways, and the two directions are rarely alike. One chart may reconnect the other\u2019s isolated corner while receiving only mild filling in return. Neither direction adds to the other to make a verdict; they are two descriptions of one shared grid.',

  mirror:
    'Looking at the two grids together, where does each of you reach that the other does not, and does that echo anything about how the two of you divide the world?',

  needsFeature: null,
  sourceQuery: null,
};
