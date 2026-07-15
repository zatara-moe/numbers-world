// arrows.ts — the complete arrow system, grounded in Phillips (The Complete
// Book of Numerology, Ch. 5-6). Every line on the 3x3 grid has a FILLED form
// (three numbers present = strength) and an EMPTY form (three spaces = the
// weakness twin). Both are canonical Phillips.
//
// Grid index (Mind row on top, per site canon):
//   0 1 2   = 3 6 9  (Mind)
//   3 4 5   = 2 5 8  (Soul)
//   6 7 8   = 1 4 7  (Physical)
//
// ── RATIFIED (final review pass) ──
// Corrections made during ratification, against Phillips directly:
//   * 4-5-6 empty is his ARROW OF FRUSTRATION ("absence of numbers 4, 5 and 6
//     ... reveals a divided Birth Chart and, all too often, a weak will").
//     Our earlier placeholder name "Weak Will" is superseded.
//   * 1-5-9 empty is his ARROW OF PROCRASTINATION ("divides the Birth Chart in
//     two, separating the intuitive analytical components from the practical").
//     Our earlier placeholder "Hesitancy" is superseded.
//   * 1-2-3 empty and 7-8-9 empty are NOT named by Phillips. Both are impossible
//     in any 20th-century birth date (every such date carries a 1 and a 9), so
//     his book never needed names for them. Our labels are marked as ours.
//
// Register: descriptive, mirror-not-oracle, no hype, no em-dashes.
// Sourcing: filled + empty arrow meanings are Phillips. Reading arrows across a
// PAIR (partnership / shared-absence) is our extension, flagged at render time.
// Gate: scripts/validate-arrows.mjs.

export type ArrowKind = 'row' | 'column' | 'diagonal';

export interface ArrowDef {
  id: string;
  filledName: string;
  emptyName: string;
  emptyNameIsOurs?: boolean; // true where Phillips does not name the empty form
  cells: [number, number, number];
  kind: ArrowKind;
  geometry: string; // what the direction means (Finding 4)
  filled: string;   // strength reading
  empty: string;    // weakness-twin reading
  source: string;   // Phillips grounding note (for validation, not display)
}

export const ARROWS: ArrowDef[] = [
  // ── ROWS: whole planes ──────────────────────────────────────────
  {
    id: 'intellect',
    filledName: 'Intellect',
    emptyName: 'Poor Memory',
    cells: [3, 6, 9],
    kind: 'row',
    geometry: 'The whole Mind row. A complete plane of thinking.',
    filled:
      'An active, memory-led mind that dwells more in thought than in feeling and leans toward the intellectual over the aesthetic. Phillips names its shadow too: a pull toward intellectual snobbishness, and irritability when the brain is overdriven without rest.',
    empty:
      'With no numbers on the Mind row, Phillips reads a memory that has to be worked at rather than relied on. It is not an absence of mind, but a plane that loses its keenness quickly if left mentally lazy, and stays sharp only through constant, deliberate use.',
    source: 'Phillips: Arrow of the Intellect (3-6-9 present) / Arrow of Poor Memory (Mind row empty).',
  },
  {
    id: 'balance',
    filledName: 'Emotional Balance',
    emptyName: 'Hypersensitivity',
    cells: [2, 5, 8],
    kind: 'row',
    geometry: 'The whole Soul row. A complete plane of feeling.',
    filled:
      'A natural balance in the emotional life and a readiness to perceive what other people feel, a quality Phillips ties to counselling, healing, and acting. Its caution is staying in charge of the emotions rather than letting them take control.',
    empty:
      'With no numbers on the Soul row, Phillips reads a sensitivity left unguarded rather than a lack of feeling. These people are easily hurt young, may turn inward or mask their feelings, and their central lesson is to move from reaction into chosen action.',
    source: 'Phillips: Arrow of Emotional Balance (2-5-8 present) / Arrow of Hypersensitivity (Soul row empty).',
  },
  {
    id: 'practicality',
    filledName: 'Practicality',
    emptyName: 'Disorder',
    cells: [1, 4, 7],
    kind: 'row',
    geometry: 'The whole Physical row. A complete plane of doing.',
    filled:
      'Phillips calls these the doing people, satisfied only when involved in the practicalities of life and usually clever with their hands. The caution is acting before thinking it through, and a materialism that hardens if left unbalanced by the other planes.',
    empty:
      'With no numbers on the Physical row, Phillips reads the Arrow of Disorder: thought and feeling that struggle to reach action. Every feeling and thought stays theoretical until carried through the body, so the lesson is patient, practical follow-through.',
    source: 'Phillips: Arrow of Practicality (1-4-7 present) / Arrow of Disorder (Physical row empty).',
  },

  // ── COLUMNS: a drive moving gateway -> centre -> action ──────────
  {
    id: 'planner',
    filledName: 'The Planner',
    emptyName: 'Unbuilt Planning',
    emptyNameIsOurs: true,
    cells: [1, 2, 3],
    kind: 'column',
    geometry: 'The left column: the three gateway numbers, ego to intuition to analysis.',
    filled:
      'Phillips links the three gateway numbers, ego (1), intuition (2), and analytical memory (3), into an inherent love of order and method. These people are drawn to organising more than to the practical detail, and the caution is a subtle laziness of leaving others to carry out the plan.',
    empty:
      'When the left column stands empty, the gateway numbers that begin planning are absent, so structure and method must be built deliberately rather than come by instinct. Phillips does not name this form; it cannot occur in a 20th-century birth date, which always carries the 1.',
    source: 'Phillips: Arrow of the Planner (1-2-3 present). Empty form unnamed by Phillips; label is ours.',
  },
  {
    id: 'will',
    filledName: 'The Will',
    emptyName: 'Frustration',
    cells: [4, 5, 6],
    kind: 'column',
    geometry: 'The middle column: the three centre numbers, the spine of the chart.',
    filled:
      'Phillips joins the three centre numbers, order (4), freedom (5), and creativity (6), into what he calls the Arrow of the Will, the human spine and the life force through it. Its power can tip into forcefully overriding others and ignoring both advice and intuition.',
    empty:
      'With 4, 5, and 6 all absent, Phillips reads the Arrow of Frustration: a divided chart and, in his words, all too often a weak will. He defines frustration as unfulfilled expectation, the habit of expecting more from others than one is prepared to give, and its lesson as learning to prefer rather than to expect, so no emotional demand is tied to the outcome.',
    source: 'Phillips: Arrow of the Will (4-5-6 present) / Arrow of Frustration (4-5-6 empty), "frustration ... is unfulfilled expectation".',
  },
  {
    id: 'activity',
    filledName: 'Activity',
    emptyName: 'Unbuilt Activity',
    emptyNameIsOurs: true,
    cells: [7, 8, 9],
    kind: 'column',
    geometry: 'The right column: experience to wisdom to ambition, the drive to act.',
    filled:
      'Phillips calls this the arrow of great expression, linking experience (7), perceptiveness (8), and ambition (9). Its forcefulness can tip past balanced activity into hyperactivity, which is why he pairs it with a strong need for peace, quiet, and time in nature.',
    empty:
      'When the right column stands empty, the numbers that carry action to completion are missing, and follow-through on ambition must be developed with care. Phillips does not name this form; it cannot occur in a 20th-century birth date, which always carries the 9.',
    source: 'Phillips: Arrow of Activity (7-8-9 present). Empty form unnamed by Phillips; label is ours.',
  },

  // ── DIAGONALS: the symbolic numbers crossing all three planes ─────
  {
    id: 'determination',
    filledName: 'Determination',
    emptyName: 'Procrastination',
    cells: [1, 5, 9],
    kind: 'diagonal',
    geometry: 'The rising diagonal, crossing all three planes through the centre 5.',
    filled:
      'Phillips reads this as persistence underlying almost everything the person undertakes, a decisiveness that becomes dogged stubbornness at its extreme. With single numbers the arrow points toward the idealism or ambition of the 9 at its head. Its lesson is telling a real obstacle from one meant to redirect you.',
    empty:
      'With this diagonal empty, Phillips reads the Arrow of Procrastination: the chart is divided in two, the intuitive and analytical side separated from the practical, so things are delayed or not carried out at all. The counsel he attaches is patience and the persistence to finish what is started.',
    source: 'Phillips: Arrow of Determination (1-5-9 present) / Arrow of Procrastination (1-5-9 empty), "divides the Birth Chart in two".',
  },
  {
    id: 'spirituality',
    filledName: 'Spirituality',
    emptyName: 'Scepticism',
    cells: [3, 5, 7],
    kind: 'diagonal',
    geometry: 'The falling diagonal, crossing all three planes through the centre 5.',
    filled:
      'Phillips links the three most symbolic numbers of each plane, understanding (3), compassion (5), and philosophic experience (7), into a deep awareness that grows through living rather than through advice. People with it generally prefer practice to theory, and earlier hardship often deepens it.',
    empty:
      'With this diagonal empty, Phillips reads a tendency toward scepticism and what he calls the worry syndrome, uncertainty that turns reactive. He counsels developing a sense of purpose, compassion, and deeper self-expression through writing, art, or music.',
    source: 'Phillips: Arrow of Spirituality (3-5-7 present) / sceptic-and-worry reading (3-5-7 empty).',
  },
];

// ── Finding 2: the two diagonals are read together in the 20th century ──
export const DIAGONAL_PAIR_NOTE =
  'In any 20th-century birth date, these two diagonals appear together, and Phillips reads them as a pair rather than separately.';

// ── Finding 3: the centre 5 anchors four arrows ──
export const PIVOT_FIVE_NOTE =
  'The 5 sits at the centre of four arrows: both diagonals, the Soul row, and the middle column. Phillips reads it as the one number that keeps any corner from being cut off.';

// ── Finding 4: what each direction means as a reading ──
export const DIRECTION_FRAME: Record<ArrowKind, string> = {
  row: 'Rows are whole planes. A full row means one mode of being, thinking, feeling, or doing, is intact across the chart.',
  column: 'Columns follow a single drive from its gateway through its centre to its action end.',
  diagonal: 'Diagonals link the most symbolic number of each plane, crossing thinking, feeling, and doing through the centre.',
};

// ── A note on universality (epistemic honesty for the pair overlay) ──
// Phillips: "the number 1 and 9 are standard to every birth date in the 20th
// century." Any shared 1 or shared 9 between two 20th-century charts is
// therefore common to the whole century, not distinctive to the pair. Renderers
// should prefer a non-universal shared cell for the synthesis when one exists,
// or say so plainly when it does not.
export const UNIVERSAL_CELLS_20TH_CENTURY: number[] = [1, 9];
