/**
 * pinnacle-readings.ts: what each Pinnacle number is about, and a question for
 * looking back at a chapter and one for the chapter you are in.
 *
 * No single book owns these readings. Numerology books broadly agree that a
 * Pinnacle carries the themes of its number across a stretch of life, so these
 * lines are written by Numbers World from those shared themes, in the site's
 * voice: plain, descriptive, never a forecast. The page says so.
 *
 * Chapters that have not started get the theme only, never a question.
 */

export interface PinnacleReading {
  /** A few words, for the timeline band. */
  short: string;
  /** What a chapter with this number tends to be about. */
  plain: string;
  /** For a chapter that is over. */
  lookBack: string;
  /** For the chapter you are in now. */
  now: string;
}

export const PINNACLE_READING: Record<number, PinnacleReading> = {
  1: {
    short: 'standing on your own',
    plain: 'A chapter about standing on your own: starting things, making your own choices, and learning to lead, sometimes because no one else would.',
    lookBack: 'When in these years did you first do something completely your own way?',
    now: 'Where are you being asked to stand on your own right now?',
  },
  2: {
    short: 'partnership and patience',
    plain: 'A chapter about other people: partnership, cooperation, patience, and small details. Progress often comes slowly and through working with someone.',
    lookBack: 'Who did you work most closely with in these years, and what did that teach you?',
    now: 'Who are you working alongside right now, and how is it going?',
  },
  3: {
    short: 'expression and friends',
    plain: 'A chapter about expressing yourself: words, creativity, friendships, and a social life. It is often a lighter, more visible stretch.',
    lookBack: 'What did you make, say, or share in these years that still feels like you?',
    now: 'What do you want to say or make right now?',
  },
  4: {
    short: 'work and foundations',
    plain: 'A chapter about building: steady work, routines, and laying foundations. It often asks for effort before it shows results.',
    lookBack: 'What did you build in these years that you still stand on?',
    now: 'What are you building right now that you want to last?',
  },
  5: {
    short: 'change and freedom',
    plain: 'A chapter about change: moves, new people, new work, and more freedom. It often asks you to adapt quickly.',
    lookBack: 'What changed most in these years: where you lived, who you were with, or what you did?',
    now: 'What is changing right now, and what is staying the same?',
  },
  6: {
    short: 'home and responsibility',
    plain: 'A chapter about home and the people you care for: family, responsibility, and looking after others, and sometimes learning to be looked after.',
    lookBack: 'Who were you responsible for in these years, and who looked after you?',
    now: 'Who depends on you right now, and who do you depend on?',
  },
  7: {
    short: 'inner life and study',
    plain: 'A chapter turned inward: study, reflection, skill, and questions of meaning or faith. It can feel quieter or more private than the years around it.',
    lookBack: 'What did you spend these years trying to understand?',
    now: 'What are you trying to understand right now?',
  },
  8: {
    short: 'work, money, and authority',
    plain: 'A chapter about the practical world: career, money, being in charge, and handling resources. It often brings more responsibility at work.',
    lookBack: 'What did these years teach you about work, money, or being in charge?',
    now: 'What are you in charge of right now, and how does it feel?',
  },
  9: {
    short: 'completion and the wider world',
    plain: 'A chapter about finishing and giving: endings, letting go, and caring about people beyond your own circle.',
    lookBack: 'What ended in these years, and what did that make room for?',
    now: 'What is finishing right now?',
  },
  11: {
    short: 'intuition and ideals',
    plain: 'A chapter about intuition and ideals: strong instincts, sensitivity, and a pull to stand for something. Books that reduce 11 read it as a 2, about partnership and patience.',
    lookBack: 'What did you sense or believe in these years before you could explain it?',
    now: 'What are you noticing right now that is hard to put into words?',
  },
};

/** The Challenge for each chapter, in a few words (from Goodwin's Chart 9). */
export const CHALLENGE_SHORT: Record<number, string> = {
  0: 'acting on your choices',
  1: 'standing up for yourself',
  2: 'sensitivity',
  3: 'letting yourself be seen',
  4: 'work and order',
  5: 'restlessness',
  6: 'very high standards',
  7: 'trust and openness',
  8: 'money and status',
};

/** Chapter names, plain. */
export const CHAPTER_NAME = ['First chapter', 'Second chapter', 'Third chapter', 'Fourth chapter'] as const;
