/**
 * personal-year-readings.ts: what each Personal Year tends to be about.
 *
 * Source: David A. Phillips, The Complete Book of Numerology, ch. 9, his account
 * of each Personal Year (PY1 "an active year of adjustment" through PY9 "the
 * peak year of change"). Rewritten in the site's voice: descriptive, never a
 * forecast. Where Phillips goes further than the site will (health advice,
 * money promises, "prompt karma"), `further` says so in plain words; that is
 * the site's habit of arguing with its own source where it overclaims.
 *
 * Timeless on purpose: the /2027/ pages use these, and so can any later year.
 */

export interface PersonalYearReading {
  /** Phillips's own name for the year, quoted. */
  phillipsName: string;
  /** A short title in plain words. */
  title: string;
  about: string;
  /** Where Phillips goes further than this site does. Optional. */
  further?: string;
  question: string;
}

export const PERSONAL_YEAR: Record<number, PersonalYearReading> = {
  1: {
    phillipsName: 'an active year of adjustment',
    title: 'A year of beginning',
    about: 'A Personal Year 1 starts a new nine-year round. It is a year of settling into whatever changed the year before, and of daring to do things a new way. Old habits are easier to drop now, because a new routine needs the room.',
    further: 'Phillips adds that it is a strong year for money, selling and property. We put it more simply: starting things tends to come easier in a 1 year, whatever those things are.',
    question: 'What are you starting this year that is truly yours?',
  },
  2: {
    phillipsName: 'a spiritual growth year of sharing',
    title: 'A year of sharing',
    about: 'A Personal Year 2 is quieter than the year before it. The work is cooperation: partnerships at home and at work, patience, and closer attention to feelings, your own and other people\'s. Phillips suggests a daily quiet practice, such as meditation, to help you act rather than react.',
    question: 'Who are you building something with this year?',
  },
  3: {
    phillipsName: 'a mind-expansive year',
    title: 'A year of the mind',
    about: 'A Personal Year 3 is a curious year. A class, a trip, or a book that changes how you think are all typical of it. Phillips links it with memory and with sharper thinking, and he is just as firm that it needs room for humor and good company.',
    question: 'What do you want to learn this year?',
  },
  4: {
    phillipsName: 'a year of consolidation',
    title: 'A year of steadying',
    about: 'A Personal Year 4 is one of the two quiet low points in the cycle. It is a year for rest, routines, and pruning what no longer fits, the way a vine is cut back in winter to make room for spring.',
    further: 'Phillips warns that big changes in a 4 year rarely work and can cost money or health, and he gives diet and nerve-tonic advice. We read that as a tendency, not a rule. Plenty of people make good changes in a 4 year. The pattern he points to is that building on what you have tends to go easier than starting over.',
    question: 'What would be easier to keep up if you made it simpler?',
  },
  5: {
    phillipsName: 'a year of freedom',
    title: 'A year of freedom',
    about: 'A Personal Year 5 sits between the quiet 4 and the creative 6, and often brings a wish for more room: a new place, a new hobby, a new way of saying who you are. Phillips makes a good point here. The freedom most people want is not only freedom to go somewhere. It is freedom to express themselves, and making things is one of the best ways to find it.',
    question: 'Where do you want more room this year?',
  },
  6: {
    phillipsName: 'a year of creativity',
    title: 'A year of creating, and of home',
    about: 'A Personal Year 6 is the smaller peak in the cycle. New projects, home, and close relationships are the focus. Relationships tend to sort themselves out this year, either growing stronger or being let go, as honesty shows what is real.',
    question: 'What are you making, at home or at work, that you care about?',
  },
  7: {
    phillipsName: 'a trough year of focus',
    title: 'A year of focus',
    about: 'A Personal Year 7 is the second quiet low point. It is a year for looking back at what the last few years taught you, learning from your own experience, and passing that on. Expanding tends to matter less this year than understanding.',
    further: 'Phillips describes this year as one of "sacrifice," with losses of money, health or love for people who ignore their own wisdom, and he calls it "prompt karma." We do not read any year as a punishment. What holds up is simpler: a 7 year tends to reward reflection more than expansion.',
    question: 'What have the last few years taught you that you have not had time to think about?',
  },
  8: {
    phillipsName: 'a year of independence and wisdom',
    title: 'A year of independence',
    about: 'A Personal Year 8 is the climb out of the quiet 7 toward the peak years. Opportunities open up, and many people notice how much steadier they have become: acting on what they know instead of reacting to what happens.',
    question: 'Where are you more independent than you were a few years ago?',
  },
  9: {
    phillipsName: 'the peak year of change',
    title: 'A year of change and completion',
    about: 'A Personal Year 9 ends one nine-year round. Things start to move: home, work, travel, friendships. Some older relationships end as new ones begin. It is a good year to settle old debts and make peace with people. Phillips notes that many of the changes set in motion now only become clear the following year.',
    question: 'What are you ready to finish?',
  },
};
