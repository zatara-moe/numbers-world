// Numbers World : paired-chart compatibility signals content data.
// Three independent connection signals, held as equals: pivot (the 5),
// balance (plane spread), isolation (cut-off corners). Prose renders around
// FIXED engine values (isolation.ts rules, the structural-parser 60% balance
// threshold). Nothing here recomputes a rule.
// Register: quiet precision, mirror not oracle. Every pair-level reading is
// flagged as our extension of Phillips' single-chart ideas, never as his claim.
// The pivot-5 pair readings live in compatibility.ts (readFive) and are
// deliberately NOT duplicated here; only the pivot intro is new.

export const pairedSignals = {
  synthesis:
    'Two charts connect in more than one way. This view reads three separate signals: whether each chart carries the pivot 5, whether its digits spread across the planes or gather on one, and whether any corner sits cut off. They are three different kinds of connection, not one, and they do not add up to a score. A pair can carry any mix of them, and the three sit side by side, none above the others.',

  balance: {
    intro:
      'Balance is about where a chart\u2019s digits land. Some charts spread across the Physical, Soul, and Mind planes; others gather most of their digits on one plane and lean heavily toward it. This is a separate fact from the 5 and from isolation: a chart with no 5 can be evenly spread, and a chart with a 5 can lean hard.',
    bothBalanced:
      'Both charts spread across the planes. We read this pair as one where each person already moves between doing, feeling, and thinking on their own, so neither depends on the other for range. That is our extension of the grid, not a claim Phillips makes: he reads charts one at a time.',
    mixed:
      'One chart spreads across the planes; the other gathers on one. We read this as a pair where breadth and depth sit on different sides: one person covers range, the other brings concentration in a single register. Our reading, not Phillips\u2019, and a description of shape, not of worth.',
    bothConcentrated:
      'Both charts lean heavily toward one plane, whether the same one or different ones. Where the planes match, we read a shared register with shared blind spots; where they differ, two depths that meet across a gap. Either way this is our extension of a single-chart idea to a pair, not a sourced reading.',
  },

  isolation: {
    intro:
      'Isolation is a local fact about corners. A corner number (1, 3, 7, or 9) is isolated when it is present but every cell that could link it to the chart is empty, so what it carries stays walled off. This is not the same as leaning on one plane, and it is not simply the absence of a 5: a chart without a 5 can still have every corner linked through other cells.',
    neither:
      'Neither chart has an isolated corner. We read this pair as one where whatever each chart holds can circulate within it, whether that connection comes through a 5 or through other filled cells. Our extension of Phillips\u2019 single-chart rule, not his claim about pairs.',
    one:
      'One chart has an isolated corner; the other does not. We read this as a pair where one person carries something walled off, a quality present but hard to bring into contact with the rest of their nature, while the other\u2019s chart holds nothing cut off. A description of structure, our reading rather than a sourced one, and not a measure of either person.',
    both:
      'Both charts have at least one isolated corner. We read this as a pair where each person carries something that sits apart, and those walled-off qualities may or may not be the same. Again our extension: Phillips describes isolation within one chart, and reading it across two is our inference.',
  },

  pivot: {
    intro:
      'The 5 is the center of the grid and the one cell that touches all four corners, so a present 5 means no corner can isolate. That is the whole of what it guarantees. It does not make a chart balanced, and in a pair it does not decide who bridges; it is one kind of connection among three.',
  },

  needsFeature: null,
  sourceQuery: null,
};
