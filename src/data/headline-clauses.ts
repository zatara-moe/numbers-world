/**
 * headline-clauses.ts: the hand-written pieces the chart headline is built from.
 *
 * The composer (lib/numerology/chart-headline.ts) picks which pieces apply to a
 * chart; every word a reader sees comes from here.
 *
 * Register (v5, after the Buchanan-lens review and three rounds of reader testing):
 *  - Spoken to the reader, warm and plain, 7th grade or lower.
 *  - Literal: say what a thing means, not what it is like. No figures of
 *    speech a literal reader has to decode ("rising", "stand on their own").
 *  - One word per idea: "row" (not plane), "line" (not arrow), "Personal Year"
 *    (not "a 7 year"). Phillips's terms appear in the chapters, glossed once.
 *  - Plain description first; Phillips's label second, named once, and called
 *    a name for a grid shape so it never reads as a diagnosis.
 *  - Readings are attributed ("Phillips reads it as ..."), so the basis is visible.
 *  - One word per idea: "row" for rows, "pattern" for a named line of three.
 *  - Every pattern name for an empty line is followed at once by
 *    "only a name for a pattern of digits, not a medical term".
 *  - The 4 and 7 years are "quieter years", never "low points" or "troughs".
 *  - Ends on an optional, gentle question. No em-dashes.
 * Faithful to arrows.ts and Phillips; nothing here adds a claim he does not make.
 */

/** Short bold lead for each line of the headline, in order. */
export const LEADS = {
  who: 'Who you are',
  chapter: 'This chapter of life',
  build: 'What repeats',
  lines: 'What stands out',
  connect: 'How it connects',
  year: 'This year',
  question: 'Something to think about, if it helps',
} as const;

/** What a repeated digit adds (Phillips's count readings). */
export const REPEAT_NOUN: Record<number, string> = {
  1: 'self-expression',
  2: 'intuition',
  3: 'imagination',
  4: 'order',
  5: 'emotional drive',
  6: 'creativity',
  7: 'learning by experience',
  8: 'drive to lead and organize',
  9: 'idealism',
};

/**
 * How Phillips reads each pattern, as a phrase that follows "reads it as".
 * Keyed by arrows.ts id. For the two empty forms Phillips leaves unnamed,
 * the phrase follows "is read here as".
 */
export const ARROW_READ: Record<string, { filled: string; empty: string }> = {
  intellect: { filled: 'thinking things through and remembering well', empty: 'memory that takes steady practice rather than coming easily' },
  balance: { filled: 'feelings that tend to stay steady, with a ready sense of what others feel', empty: 'feeling things deeply and needing time to recover when something hurts' },
  practicality: { filled: 'being hands-on and feeling best when doing something', empty: 'thoughts and feelings that can take extra effort to turn into action' },
  planner: { filled: 'a liking for order and step-by-step methods', empty: 'planning that is learned on purpose' },
  will: { filled: 'a strong will', empty: 'expecting things to go a certain way and feeling stuck when they do not' },
  activity: { filled: 'expressing yourself through action', empty: 'finishing what you start needing extra care' },
  determination: { filled: 'keeping going until things are done', empty: 'putting things off, because thinking and doing feel separate' },
  spirituality: { filled: 'an understanding that deepens through experience', empty: 'questioning things carefully before trusting them' },
};

/** Literal, reader-facing description of each line, keyed by arrows.ts id. */
export const ARROW_PLAIN: Record<string, { filled: string; empty: string }> = {
  intellect: {
    filled: 'You tend to think things through and remember well',
    empty: 'Remembering things may take steady practice rather than coming easily',
  },
  balance: {
    filled: 'Your feelings tend to stay steady, and you often sense what others feel',
    empty: 'You may feel things deeply and need time to recover when something hurts',
  },
  practicality: {
    filled: 'You tend to be hands-on and feel best when you are doing something',
    empty: 'Turning thoughts and feelings into action may take extra effort',
  },
  planner: {
    filled: 'You tend to like order and step-by-step methods',
    empty: 'Planning may be something you learn on purpose',
  },
  will: {
    filled: 'You tend to have a strong will',
    empty: 'You may expect things to go a certain way and feel stuck when they do not',
  },
  activity: {
    filled: 'You tend to express yourself through action',
    empty: 'Finishing what you start may need extra care',
  },
  determination: {
    filled: 'You tend to keep going until things are done',
    empty: 'You may put things off, because thinking and doing feel separate',
  },
  spirituality: {
    filled: 'Your understanding tends to deepen through experience',
    empty: 'You may question things carefully before you trust them',
  },
};

/**
 * Each Personal Year in literal words, built on Phillips's chapter headings.
 * The 4 and 7 (his troughs) carry his own reminder that they are steadying
 * years, not bad ones.
 */
export const YEAR_PLAIN: Record<number, string> = {
  1: 'a year of new starts and adjusting to change',
  2: 'a year for sharing, patience, and slower growth',
  3: 'a year for learning, ideas, and expressing yourself',
  4: 'a steadier year for building on what you have. Quieter does not mean bad',
  5: 'a year of freedom and change',
  6: 'a year of creativity and caring for others',
  7: 'a quieter year for focus and learning. Quieter does not mean bad',
  8: 'a year of independence and good judgment',
  9: 'a year of big change, when things finish so new ones can start',
};

/** A few words per Personal Year, for lists such as the nine-year cycle. */
export const YEAR_SHORT: Record<number, string> = {
  1: 'fresh starts',
  2: 'sharing and patience',
  3: 'learning and ideas',
  4: 'steady building',
  5: 'freedom and change',
  6: 'creativity and care',
  7: 'focus and learning',
  8: 'independence and good decisions',
  9: 'wrapping up and making room',
};

/** Level of each Personal Year in the cycle, in plain words. 9 and 1 are Phillips's peak, 6 his smaller peak, 4 and 7 his troughs. */
export const YEAR_LEVEL: Record<number, { h: number; word: string }> = {
  1: { h: 3, word: 'peak' }, 9: { h: 3, word: 'peak' }, 6: { h: 2, word: 'smaller peak' },
  2: { h: 1, word: 'in between' }, 3: { h: 1, word: 'in between' }, 5: { h: 1, word: 'in between' }, 8: { h: 1, word: 'in between' },
  4: { h: 0, word: 'quieter year' }, 7: { h: 0, word: 'quieter year' },
};

/**
 * What the tradition links each Personal Year with, said as description, not
 * advice. Drawn from Phillips's ch. 9 accounts of each year.
 */
export const YEAR_TRADITION: Record<number, string> = {
  1: 'In this tradition, a 1 year is linked with starting things and breaking old habits.',
  2: 'In this tradition, a 2 year is linked with partnership, patience, and letting things grow slowly.',
  3: 'In this tradition, a 3 year is linked with study, ideas, and saying what you think.',
  4: 'In this tradition, a 4 year is linked with routines, building, and finishing what is underway, more than with big new starts. A new start in a 4 year is framed as laying the base.',
  5: 'In this tradition, a 5 year is linked with change, movement, and travel.',
  6: 'In this tradition, a 6 year is linked with home, family, and creative work.',
  7: 'In this tradition, a 7 year is linked with study and reflection more than with launching new things. A new start in a 7 year is framed as groundwork and research.',
  8: 'In this tradition, an 8 year is linked with work, money, and making your own decisions.',
  9: 'In this tradition, a 9 year is linked with finishing things, moving on, and making room for what comes next.',
};

/** Phillips's own heading for each Personal Year (ch. 9), kept for the Go deeper section. */
export const YEAR_HEADING: Record<number, string> = {
  1: 'an active year of adjustment',
  2: 'a year of sharing and spiritual growth',
  3: 'a mind-expansive year',
  4: 'a year of consolidation',
  5: 'a year of freedom',
  6: 'a year of creativity',
  7: 'a trough year of focus',
  8: 'a year of independence and wisdom',
  9: 'the peak year of change',
};

/** The optional closing question, keyed to the Personal Year. Concrete, never an instruction. */
export const YEAR_QUESTION: Record<number, string> = {
  1: 'What is one thing you would like to start?',
  2: 'Who could you share part of the load with?',
  3: 'What is one idea you would like to say out loud or write down?',
  4: 'What is one thing you are building that you want to last?',
  5: 'What is one change you have been putting off?',
  6: 'Who or what has felt steadying lately?',
  7: 'What is one thing you would like to understand better this year?',
  8: 'What is one decision you would like to make for yourself?',
  9: 'What is one thing that is ready to finish?',
};

/** Row names and what each row is about. */
export const PLANE_PLAIN: Record<'phys' | 'soul' | 'mind', { row: string; about: string }> = {
  phys: { row: 'Physical row', about: 'doing' },
  soul: { row: 'Soul row', about: 'feeling' },
  mind: { row: 'Mind row', about: 'thinking' },
};

/** A question to keep, one per Life Path, for the end of each Life Path page. A mirror, never an instruction. */
export const LIFE_PATH_QUESTION: Record<number, string> = {
  1: 'What is one thing you started that you are glad you did not wait for permission on?',
  2: 'When has a first impression of yours turned out to be right?',
  3: 'What would you make if no one were going to judge it?',
  4: 'What have you built that still holds, and who helped you hold it?',
  5: 'Which of your recent changes was growth, and which was a way out?',
  6: 'Who looks after you the way you look after others?',
  7: 'Which lesson keeps coming back, and what might it be asking?',
  8: 'What is your strength for, beyond getting things done?',
  9: 'What are you carrying that is not yours to carry?',
  11: 'What do you notice that others seem to miss, and what do you do with it?',
  22: 'What would you build if it only had to serve one person well?',
  33: 'Where does your care need a limit so that it can last?',
};
