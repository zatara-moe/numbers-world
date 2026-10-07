/**
 * other-numbers.ts (data): readings for numbers this site's main source does
 * not use, retold from Matthew Oliver Goodwin, Numerology: The Complete Guide,
 * Vol. 1 (Chart 7, the Karmic Debt; Chart 9, the Challenge).
 *
 * Goodwin writes these in strong, negative terms. Here each is said as what he
 * describes, then what he says it can become, so no reader is handed a verdict.
 * The past-life basis of the Karmic Debt is named as a belief, once.
 */

export const KARMIC_READING: Record<13 | 14 | 16 | 19, { theme: string; hard: string; grows: string }> = {
  13: {
    theme: 'work',
    hard: 'Goodwin describes a 13/4 as feeling boxed in and stuck in one way of doing things.',
    grows: 'He says it eases through steady, patient work and keeping both the details and the big picture in view.',
  },
  14: {
    theme: 'freedom',
    hard: 'Goodwin describes a 14/5 as restless, jumping between things, and prone to overdoing pleasures.',
    grows: 'He says it eases by learning from experience instead of repeating mistakes, and using freedom with a sense of proportion.',
  },
  16: {
    theme: 'pride and closeness',
    hard: 'Goodwin describes a 16/7 as feeling different and hard to reach, with close partnerships taking extra work.',
    grows: 'He says it eases through humility, care for others, and keeping faith in yourself when things go wrong.',
  },
  19: {
    theme: 'independence',
    hard: 'Goodwin describes a 19/1 as going to one of two extremes: so focused on your own needs that you miss others’, or finding it hard to act on your own.',
    grows: 'He says it eases by learning to see your needs and other people’s needs side by side.',
  },
};

export const CHALLENGE_READING: Record<number, { hard: string; grows: string }> = {
  0: {
    hard: 'Goodwin describes a 0 Challenge as seeing your choices clearly but finding it hard to act on them.',
    grows: 'He says it eases with practice, as choosing and then acting gets easier and usually works out.',
  },
  1: {
    hard: 'Goodwin describes a 1 Challenge as feeling held back by stronger people early on, and trying to please everyone.',
    grows: 'He says it eases by weighing everyone’s needs, including your own, and then moving forward with your own choice.',
  },
  2: {
    hard: 'Goodwin describes a 2 Challenge as strong sensitivity early on: shyness, fear of being hurt, and worry about what others think.',
    grows: 'He says the same sensitivity can become a real strength, noticing things others miss.',
  },
  3: {
    hard: 'Goodwin describes a 3 Challenge as hiding your creativity and social side early on, out of shyness or fear of criticism.',
    grows: 'He says it eases as you let yourself speak, write, or create in front of others.',
  },
  4: {
    hard: 'Goodwin describes a 4 Challenge as trouble with work early on: either avoiding it or doing it rigidly.',
    grows: 'He says it eases into the ability to work well and patiently, with attention to detail.',
  },
  5: {
    hard: 'Goodwin describes a 5 Challenge as restlessness early on, moving on from things quickly.',
    grows: 'He says it eases by choosing among opportunities and seeing the good ones through.',
  },
  6: {
    hard: 'Goodwin describes a 6 Challenge as very high standards early on, which can come across as rigid.',
    grows: 'He says it eases into a real skill for bringing people together, once others feel heard.',
  },
  7: {
    hard: 'Goodwin describes a 7 Challenge as feeling stuck and keeping feelings to yourself early on, which can turn into criticism.',
    grows: 'He says it eases through study, trusting your own judgment, and sharing what you know openly.',
  },
  8: {
    hard: 'Goodwin describes an 8 Challenge as an early belief that only money and status bring security.',
    grows: 'He says it eases into handling money and success with a sense of proportion.',
  },
};
