// Numbers World : planes deep-dive hub content data.
// Prose written around FIXED engine values (planes.ts, isolation.ts,
// count-readings.ts). Nothing here recomputes an assignment, arrow, isolation
// rule, or count threshold.
// Register: quiet precision, mirror not oracle. Sourced claims attributed to
// Phillips; the compatibility-5 section is flagged throughout as our extension.

export const planesDeepDive = {
  planes: [
    {
      plane: 'phys',
      name: 'Physical',
      verb: 'doing',
      numbers: [1, 4, 7],
      flowIntro:
        'The row is not three separate traits. It is one motion in three beats, and it only reads right in order.',
      arrowFrame:
        'Once you have the three beats, the presence or absence of the whole row becomes a single reading. It points one way when complete and the other way when bare.',
      essence:
        'The Physical plane is the register of doing. Its numbers work through the concrete: starting things, building them, and grounding what is learned in direct experience. Someone weighted here trusts what can be touched, made, and finished.',
      progression: [
        {
          n: 1,
          keyword: 'Initiation',
          line: 'The row opens with the 1, the first step. Initiation here is the raw willingness to begin, to act before the whole road is visible.',
        },
        {
          n: 4,
          keyword: 'Foundation',
          line: 'The 4 turns that start into structure. Foundation is the patient middle of the row, effort becoming something that stands.',
        },
        {
          n: 7,
          keyword: 'Wisdom',
          line: 'The 7 closes the row by turning experience into understanding. Wisdom on this plane is earned by hand, learned through what was actually lived rather than read.',
        },
      ],
      fullRow: {
        arrowLabel: 'Practicality',
        line: 'A chart with 1, 4, and 7 all filled carries the arrow Phillips labels Practicality. This tends to show up as hands-on, grounded competence, a comfort with making things real. The whole cycle of doing, from first step to earned understanding, is connected.',
      },
      emptyRow: {
        arrowLabel: 'Frustration',
        line: 'An empty bottom row is read as the arrow of Frustration. Nothing on the Physical plane means practical matters do not come free; patience and hands-on skill get built consciously instead of arriving as defaults. It names a growth edge, not a verdict.',
      },
      overweight:
        'Leaning hard on the Physical plane tends to look like a life measured in finished things. The risk is treating what cannot be touched, feeling and reflection, as less real than what can.',
      mirror:
        'What in your life right now exists only as action, and what might change if you let yourself feel or think it through first?',
      needsFeature: null,
      sourceQuery: null,
    },
    {
      plane: 'soul',
      name: 'Soul',
      verb: 'feeling',
      numbers: [2, 5, 8],
      flowIntro:
        'Feeling matures more slowly than doing, and this row shows the stages. Each step below asks more of the heart than the one before it.',
      arrowFrame:
        'A full emotional row and an empty one are not opposites so much as two answers to the same question: where does feeling settle. Phillips gives each answer a name, and his names run blunter than the patterns underneath them.',
      essence:
        'The Soul plane is the register of feeling. Its numbers work through sensitivity, intuition, and connection: reading a room, following an impression, meeting the world heart first. Someone weighted here senses before they reason.',
      progression: [
        {
          n: 2,
          keyword: 'Cooperation',
          line: 'The row opens with the 2, the other person entering the frame. Cooperation here is perception itself, the capacity to feel what a situation holds before logic confirms it.',
        },
        {
          n: 5,
          keyword: 'Freedom',
          line: 'The 5 sits at the centre of the row, and of the whole grid. Freedom on this plane is emotional freedom, feeling that moves rather than clings.',
        },
        {
          n: 8,
          keyword: 'Authority',
          line: 'The 8 closes the row by putting feeling to work. Authority here is wisdom expressed through action, intuition that has learned to execute.',
        },
      ],
      fullRow: {
        arrowLabel: 'Emotional balance',
        line: 'A chart with 2, 5, and 8 all filled carries the arrow Phillips labels Emotional balance. This tends to show up as steadiness under feeling: sensitivity that informs rather than floods. The full range from perception to expression stays connected.',
      },
      emptyRow: {
        arrowLabel: 'Hypersensitivity',
        line: 'An empty middle row is read as the arrow of Hypersensitivity. Phillips reads it not as an absence of soul but as a lack of its natural protection: feeling arrives exposed, easily hurt, often masked by withdrawal. The work it names is conscious grounding.',
      },
      overweight:
        'Leaning hard on the Soul plane tends to look like a life navigated by feel. The risk is absorbing more of a room than can be carried, and needing recovery time that never gets scheduled.',
      mirror:
        'What did you sense this week before you could explain it, and did you trust the read?',
      needsFeature: null,
      sourceQuery: null,
    },
    {
      plane: 'mind',
      name: 'Mind',
      verb: 'thinking',
      numbers: [3, 6, 9],
      flowIntro:
        'Most people read this row backwards, starting from intelligence and working down. It runs the other way: what begins as a voice grows into a wider way of holding other people in mind.',
      arrowFrame:
        "This row's two readings sit further apart than any other plane's, one naming a strength and one naming a leak. Neither is a verdict; both describe where thought tends to pool or drain.",
      essence:
        'The Mind plane is the register of thinking. Its numbers work through imagination, reason, and meaning: turning the inner world into ideas, words, and care that reaches past the immediate. Someone weighted here processes life by making sense of it.',
      progression: [
        {
          n: 3,
          keyword: 'Expression',
          line: 'The row opens with the 3, the gateway to the conscious mind. Expression here is thought becoming visible, ideas taking a sayable shape.',
        },
        {
          n: 6,
          keyword: 'Responsibility',
          line: 'The 6 sits at the centre of the row, where analysis and imagination meet. Responsibility here is thinking in service of what is close: home, the people nearby, the creative work in front of you.',
        },
        {
          n: 9,
          keyword: 'Compassion',
          line: 'The 9 closes the row by widening the view. Compassion on this plane is mind in action at scale, ambition and idealism turned toward more than one life.',
        },
      ],
      fullRow: {
        arrowLabel: 'Intellect',
        line: 'A chart with 3, 6, and 9 all filled carries the arrow Phillips labels Intellect. This tends to show up as sharp mental capacity: memory, reasoning, and the ability to hold ideas and connect them across the whole row.',
      },
      emptyRow: {
        arrowLabel: 'Poor memory',
        line: 'An empty top row is read as the arrow Phillips labels Poor memory. It names a need to consciously develop memory, analysis, and sustained thought, not an inability to think. The label is his, and it is blunter than the reality it points at.',
      },
      overweight:
        'Leaning hard on the Mind plane tends to look like a life lived a half-step above events, always interpreting. The risk is that theory outruns follow-through, meaning made faster than anything gets done.',
      mirror:
        'What have you fully understood but not yet acted on, and what is the understanding waiting for?',
      needsFeature: null,
      sourceQuery: null,
    },
  ],

  pivotFive: {
    essence:
      "The 5 is the only number at the centre of the grid, and the only cell in direct contact with every other. Phillips treats it as the chart's pivot: the first thing a practitioner checks, because its presence or absence changes how everything else connects.",
    activation:
      'The mechanic is simple. Each corner of the grid, the 1, 3, 7, and 9, stays connected to the chart through its neighbouring cells. When those links are empty, a corner can become isolated, cut off from the rest of the chart. The 5 touches all four corners at once, so when a 5 is present, no corner can isolate. One filled cell at the centre keeps every corner in reach of the rest of the chart.',
    onTheArrows:
      'The centre is also load-bearing for the arrow system. Four of the eight arrows pass through the 5: the Soul row (2-5-8), the middle column (4-5-6), and both diagonals (1-5-9 and 3-5-7). Half of the arrows the grid can form depend on that one cell being filled.',
    present:
      "With a 5 in the chart, the corners stay connected, the centre holds, and four arrows remain possible. Phillips reads the structural effect as balance: no corner is left stranded from the rest.",
    absent:
      'Without a 5, the corners can isolate if their other links are also empty, and the four centre arrows are off the table. Phillips reads this as emotional freedom that has to be consciously developed rather than drawn on as a given. It is a different starting geometry, not a worse chart.',
    mirror:
      'Where in your life do the separate parts connect, and where does something sit off on its own, waiting for a link?',
    needsFeature: null,
    sourceQuery: null,
  },

  slotEvolution: {
    intro:
      'A cell on the grid is not simply present or absent. Its meaning shifts along two axes. The first is count: how many times the digit appears in the birth date. Phillips gives each digit a distinct reading at one, two, three, and four appearances, and these are qualitatively different readings, not louder versions of the same one. A single 5 reads as balance; two 5s read as driving intensity. The detailed readings live on the chart itself; this page describes the model.',
    connectionAxis:
      'The second axis is connection. A corner number linked to the rest of the chart reads differently from the same number isolated, even at the same count. A connected 7 feeds what it learns back into the chart; an isolated 7 learns the same lessons on repeat, because nothing carries them across.',
    corners: [
      {
        n: 1,
        isolatedWhenEmpty: [2, 4, 5],
        line: 'A 1 with the 2, 4, and 5 all empty is isolated: Phillips reads the ego as cut off, inner feelings hard to put into words. The same 1, linked, expresses.',
      },
      {
        n: 3,
        isolatedWhenEmpty: [2, 5, 6],
        line: "A 3 with the 2, 5, and 6 all empty is isolated: strong mental potential that diffuses, imagination running ahead of anything practical. Linked, the 3's ideas find channels.",
      },
      {
        n: 7,
        isolatedWhenEmpty: [4, 5, 8],
        line: "A 7 with the 4, 5, and 8 all empty is isolated: lessons that repeat until recognised, because the learning cannot cross to the rest of the chart. Linked, the 7's depth circulates.",
      },
      {
        n: 9,
        isolatedWhenEmpty: [5, 6, 8],
        line: "A 9 with the 5, 6, and 8 all empty is isolated: idealism without a channel to action. Linked, the 9's wide view finds hands.",
      },
    ],
    needsFeature: null,
    sourceQuery: null,
  },

  compatibilityFive: {
    claim:
      'Phillips reads the 5 as the balancing pivot of a single chart. We extend that idea to pairs: when one person in a pairing carries a 5, we read it as a potential bridge for the two of them, the same connecting quality working between charts instead of within one. That extension is ours, not his. Phillips makes no claim about the 5 in compatibility, so hold this section more lightly than the rest of the site.',
    neitherHasFive:
      'When neither chart carries a 5, we read the pair as one that may have to build its bridging quality consciously, the way a single chart without a 5 develops emotional freedom by choice rather than default. This is our inference from the pivot idea, not a sourced reading.',
    oneHasFive:
      "When one chart carries a 5 and the other does not, we read that person as the one who may find it easier to hold the pair's balance, to loosen a stuck dynamic. A tendency, not a role: nothing here says that person must lead, and the reading is our extension of Phillips, not his claim.",
    bothHaveFive:
      'When both charts carry a 5, we read the pair as doubly free and doubly mobile, with scatter as the matching risk: two pivots and no fixed point. Again, our reading rather than a sourced one.',
    mirror:
      'When the two of you get stuck, who tends to loosen it first, and does that match what the charts suggest?',
    needsFeature: null,
    sourceQuery: null,
  },
};
