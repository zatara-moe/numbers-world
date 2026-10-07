/**
 * peak-readings.ts: Phillips's Peak Numbers (ch. 11) and Three Phases of Life
 * (ch. 10), retold plainly.
 *
 * Phillips writes these as forecasts ("will"). Here each one is said as what
 * he links the peak with, so it reads as a description to reflect on, never a
 * prediction. Nothing is added that he does not say. Where he moralizes (souls,
 * barbarians, "older souls"), it is left out rather than softened.
 */

export interface PeakReading {
  /** A few words, for lists. */
  short: string;
  /** One or two plain sentences, attributed in the page around it. */
  plain: string;
  /** Phillips's caution for this peak, said plainly, or null. */
  watch: string | null;
}

export const PEAK_READING: Record<number, PeakReading> = {
  1: {
    short: 'working on your own',
    plain: 'Phillips links a 1 peak with a stretch of individual effort and more personal expression. He notes it often comes with stepping back from an arrangement that had stopped fitting, or with a relationship changing shape as you speak up more.',
    watch: null,
  },
  2: {
    short: 'intuition and patience',
    plain: 'Phillips links a 2 peak with intuition and feeling coming forward. He describes it as a time of hard work and slow material progress.',
    watch: 'He says pushing for fast material results in a 2 peak tends to bring frustration.',
  },
  3: {
    short: 'learning and travel',
    plain: 'Phillips links a 3 peak with learning, reviewing, and thinking things through. Travel as a way of learning often stands out.',
    watch: 'He says an active mind with nowhere to go can turn into criticism of others.',
  },
  4: {
    short: 'work and material results',
    plain: 'Phillips links a 4 peak with work and material results. He says steady, hands-on effort counts for a lot in this period.',
    watch: 'He says greed or working only for gain tends to bring strain instead of progress.',
  },
  5: {
    short: 'freedom and steadier feelings',
    plain: 'Phillips links a 5 peak with changes in how feelings are handled, leading to more emotional control and more personal freedom. He notes old money worries often ease into a more balanced view.',
    watch: null,
  },
  6: {
    short: 'creativity and home',
    plain: 'Phillips links a 6 peak with strong creative energy. For many people he says it shows up as a focus on home, or a wish to settle into one.',
    watch: 'He says worry about the home, or rushing into marriage, is the same energy pointed the wrong way.',
  },
  7: {
    short: 'sharing what you know',
    plain: 'Phillips links a 7 peak with sharing what you have learned, often through some kind of teaching, and with being tested by experience. He calls it a period of many surprising changes.',
    watch: null,
  },
  8: {
    short: 'independence',
    plain: 'Phillips links an 8 peak with independence. He says that with an even Ruling Number it tends toward money and business, and with an odd one toward art or study.',
    watch: 'He says if others hold you back, it can show as a distance that does not feel like you.',
  },
  9: {
    short: 'service and big changes',
    plain: 'Phillips links a 9 peak with helping others and with big decisions about work, relationships, and where you live. He notes a move, a job change, or a new circle of people is common in the year after.',
    watch: 'He says some demands on your time are real needs and some are not, and telling them apart is part of this peak.',
  },
  10: {
    short: 'helping others adjust',
    plain: 'Phillips links a 10 peak with a special ability to help other people through big changes, drawn from your own experience. It can only come on the third or fourth peak.',
    watch: null,
  },
  11: {
    short: 'intuition and integrity',
    plain: 'Phillips links an 11 peak with strong intuition and inspired action. He ties it to compassion, balance, honesty, and quiet reflection. It can only come on the third or fourth peak.',
    watch: null,
  },
};

/** The three phases of life, in plain words. */
export const PHASES = [
  {
    id: 'adolescence',
    name: 'Growing up',
    phillips: 'adolescence',
    plain: 'From birth to your first peak. Phillips describes this phase as mostly physical: learning through the body and the senses, school, family, and finding out who you are.',
  },
  {
    id: 'maturity',
    name: 'Maturity',
    phillips: 'maturity',
    plain: 'From your first peak to your fourth, always 27 years, three full nine-year cycles. Phillips describes it as mostly mental: work, money, family, and learning to handle your feelings.',
  },
  {
    id: 'fulfilment',
    name: 'Fulfillment',
    phillips: 'fulfilment',
    plain: 'From your fourth peak on. Phillips describes it as mostly spiritual: wisdom, compassion, and inner growth. He says this phase should be the most rewarding.',
  },
] as const;
