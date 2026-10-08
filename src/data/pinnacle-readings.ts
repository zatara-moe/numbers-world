/**
 * pinnacle-readings.ts: what each Pinnacle number is about, and a question for
 * looking back at a chapter and one for the chapter you are in.
 *
 * No single book owns these readings. Numerology books broadly agree that a
 * Pinnacle carries the themes of its number across a stretch of life, so these
 * lines are written by Numbers World from those shared themes, in the site's
 * voice: plain, descriptive, never a forecast. The page says so.
 *
 * Each number has four variants of plain, lookBack, and now -- one per chapter
 * position. When the same pinnacle repeats across consecutive chapters, the
 * renderer adds a short note so the reader sees deepening, not duplication.
 *
 * Chapters that have not started get the theme only, never a question.
 */

export interface PinnacleReading {
  /** A few words, for the timeline band and the year-travel line. */
  short: string;
  /** One-sentence summary used in the static meanings reference list. */
  summary: string;
  /** What this number tends to be about, per chapter position [ch1, ch2, ch3, ch4]. */
  plain: [string, string, string, string];
  /** Reflective question for a chapter that is over, per position [ch1, ch2, ch3, ch4]. */
  lookBack: [string, string, string, string];
  /** Reflective question for the chapter you are in, per position [ch1, ch2, ch3, ch4]. */
  now: [string, string, string, string];
}

export const PINNACLE_READING: Record<number, PinnacleReading> = {
  1: {
    short: 'standing on your own',
    summary: 'A chapter about standing on your own: starting things, making your own choices, and learning to lead.',
    plain: [
      'A chapter about starting: making your own choices and finding out what your own path looks like. It often asks you to act before you feel ready, or to go first when no one else would.',
      'A chapter about owning what you have built so far: standing behind the choices you have made and making new ones without deferring to others. Independence deepens when there is a life behind it.',
      'A chapter about what it means to have lived on your own terms. The choices made in earlier years carry their full weight now; leading or standing alone feels less like a challenge and more like a settled fact.',
      'A chapter about the shape of a self-directed life. What you started, built, and chose on your own becomes the story you can see from here.',
    ],
    lookBack: [
      'When in these years did you first do something completely your own way?',
      'What choices in these years were hardest to stand behind?',
      'What did you find you could do without anyone else\'s approval by the end of these years?',
      'Looking back, what did you build on your own terms that still matters?',
    ],
    now: [
      'Where are you being asked to stand on your own right now?',
      'What decision are you carrying alone right now?',
      'What does independence look like for you at this stage?',
      'What is the most important thing you have done on your own terms?',
    ],
  },

  2: {
    short: 'partnership and patience',
    summary: 'A chapter about other people: partnership, cooperation, patience, and small details. Progress often comes slowly and through working with someone.',
    plain: [
      'A chapter about first encounters with other people as equals: partnerships, cooperation, and the slow pace that working closely with someone requires. Things move on others\' time, not yours.',
      'A chapter about sustained partnership: working alongside someone over years, navigating shared decisions, and finding that patience is more than just waiting. Small details matter more than they seem.',
      'A chapter about the partnerships that have lasted. The cooperation runs deeper now; the work is less about building trust and more about maintaining it through changing circumstances.',
      'A chapter about who you stood beside across a long life. Partnership and cooperation become the lens for looking back; the small decisions you navigated together are part of the story.',
    ],
    lookBack: [
      'Who did you work or live closely with in these years, and what did that teach you?',
      'Where did patience pay off in these years, and where did you run out of it?',
      'Which partnership from these years changed how you work with people?',
      'Who stood beside you longest, and what did you learn from that?',
    ],
    now: [
      'Who are you working alongside right now, and how is it going?',
      'Where do you need more patience right now?',
      'Who are you leaning on right now, and who is leaning on you?',
      'What partnership has defined this chapter most?',
    ],
  },

  3: {
    short: 'expression and friends',
    summary: 'A chapter about expressing yourself: words, creativity, friendships, and a social life. It is often a lighter, more visible stretch.',
    plain: [
      'A chapter about finding your voice: learning to say what you think, making friends, and discovering what you want to create. It is often lighter than the chapters around it.',
      'A chapter about expression in a fuller life: using your voice in work, relationships, and creative outlets. What you say and make now carries the weight of who you have become.',
      'A chapter about what you still have to say. Creativity does not stop; it often finds its clearest form here, with fewer pressures than earlier chapters carried.',
      'A chapter about what you put into words, made, or shared across a long life. The things you expressed become part of how you are remembered.',
    ],
    lookBack: [
      'What did you make, say, or share in these years that still feels like you?',
      'Who did you spend the most time with in these years, and what did you create together?',
      'What did you finally say or make in this chapter that you had held back before?',
      'What creative work or expression from this chapter mattered most to you?',
    ],
    now: [
      'What do you want to say or make right now?',
      'What are you putting out into the world right now?',
      'What creative work feels most alive for you right now?',
      'What is the thing you still want to say?',
    ],
  },

  4: {
    short: 'work and foundations',
    summary: 'A chapter about building: steady work, routines, and laying foundations. It often asks for effort before it shows results.',
    plain: [
      'A chapter about laying foundations: steady work, routines, and learning that results take longer than expected. Effort comes before rewards here, and that is the point.',
      'A chapter about what it means to sustain something you have already built. The work continues, but now you are maintaining and deepening rather than starting from nothing.',
      'A chapter about what your work has added up to. Foundations hold or need repair; the effort now is often about preserving what earlier work made possible.',
      'A chapter about the long view of what you built. The work and discipline you put in across a life become visible from here.',
    ],
    lookBack: [
      'What did you build in these years that you still stand on?',
      'What routines or habits from these years lasted longer than you expected?',
      'What in this chapter took the most sustained effort?',
      'What were you most determined to build, and how did it hold up?',
    ],
    now: [
      'What are you building right now that you want to last?',
      'What foundation are you maintaining right now?',
      'What work are you doing now that only shows results later?',
      'What are you most committed to finishing?',
    ],
  },

  5: {
    short: 'change and freedom',
    summary: 'A chapter about change: moves, new people, new work, and more freedom. It often asks you to adapt quickly.',
    plain: [
      'A chapter about learning to adapt: early moves, new people, and the discovery that things can change faster than expected. Freedom arrives before you know quite what to do with it.',
      'A chapter about change inside an established life. The patterns of the first half begin to loosen; something shifts in where you live, what you do, or who you are around.',
      'A chapter about what change looks like from a life with history. The restlessness of earlier years may ease; the changes feel more chosen, or at least more familiar.',
      'A chapter about the accumulation of adaptations. Every change you navigated and every new beginning you made is part of the picture from here.',
    ],
    lookBack: [
      'What changed most in these years: where you lived, who you were with, or what you did?',
      'What did you leave behind in these years, and what did that make room for?',
      'Which change in this chapter surprised you most?',
      'Looking back, which of your adaptations turned out best?',
    ],
    now: [
      'What is changing right now, and what is staying the same?',
      'What are you ready to let change right now?',
      'What freedom are you most aware of right now?',
      'What change from earlier in your life is still settling?',
    ],
  },

  6: {
    short: 'home and responsibility',
    summary: 'A chapter about home and the people you care for: family, responsibility, and looking after others, and sometimes learning to be looked after.',
    plain: [
      'A chapter about taking on responsibility: family, home, and the people who depend on you. It often arrives earlier than expected and asks more than you were ready to give.',
      'A chapter about the weight of care in the middle of life. Balancing what you give to others with what you keep for yourself is the central work here.',
      'A chapter about care in a different form. Children grow up, parents age, and the shape of who you look after and how changes significantly.',
      'A chapter about what family and home meant across a long life. The responsibility you carried, and the love behind it, becomes the story.',
    ],
    lookBack: [
      'Who were you responsible for in these years, and who looked after you?',
      'What did you give up in these years for people you cared about?',
      'How did your sense of home change during this chapter?',
      'Who did you take care of, and what did they give back?',
    ],
    now: [
      'Who depends on you right now, and who do you depend on?',
      'What does responsibility look like for you right now?',
      'What does home mean to you right now?',
      'What care are you giving, and what care do you need?',
    ],
  },

  7: {
    short: 'inner life and study',
    summary: 'A chapter turned inward: study, reflection, skill, and questions of meaning or faith. It can feel quieter or more private than the years around it.',
    plain: [
      'A chapter turned inward early: a pull toward study, reflection, and questions that do not have simple answers. It can feel more private or solitary than the years around it.',
      'A chapter about the inner life running alongside an outer one. Study and reflection deepen when they have real experience to work with; the questions become harder and more interesting.',
      'A chapter about what you spent years trying to understand. The examined life and the lived life meet here; what you sought to know becomes visible in how you see everything else.',
      'A chapter about the long arc of what you sought to understand. The questions that drove you, whether answered or not, become the thing you carried. Making sense of that is its own kind of wisdom.',
    ],
    lookBack: [
      'What did you spend these years trying to understand?',
      'What did study or reflection in these years change about how you saw things?',
      'What did you come to know in this chapter that you could not have known earlier?',
      'What were you most certain of by the end of these years, and what were you still questioning?',
    ],
    now: [
      'What are you trying to understand right now?',
      'What questions have you been carrying into this chapter?',
      'What do you know now that you want to go deeper into?',
      'What has taken the longest to understand?',
    ],
  },

  8: {
    short: 'work, money, and authority',
    summary: 'A chapter about the practical world: career, money, being in charge, and handling resources. It often brings more responsibility at work.',
    plain: [
      'A chapter about first encounters with power and responsibility: earning money, taking charge for the first time, and learning what being in authority actually feels like from the inside.',
      'A chapter about the full weight of career and resources. Leadership and financial responsibility are often at their peak here; what you are in charge of takes up much of the chapter.',
      'A chapter about what your work and resources have added up to. The drive to build and accumulate often gives way to questions about how to use what you have well.',
      'A chapter about the long view of work, money, and authority. What you earned, led, and managed across a life becomes the record from here.',
    ],
    lookBack: [
      'What did these years teach you about work, money, or being in charge?',
      'What was the biggest responsibility you carried in these years?',
      'What did you build or earn in this chapter that still matters?',
      'What was the hardest part of being in charge, looking back?',
    ],
    now: [
      'What are you in charge of right now, and how does it feel?',
      'What financial or career question is most present for you right now?',
      'What does success look like for you at this point?',
      'What did you work hardest to build?',
    ],
  },

  9: {
    short: 'completion and the wider world',
    summary: 'A chapter about finishing and giving: endings, letting go, and caring about people beyond your own circle.',
    plain: [
      'A chapter about endings in a young life: things that close before they feel finished, and a pull toward something larger than your own immediate world. Giving often comes naturally.',
      'A chapter about what it means to care beyond your own circle. Letting go and bringing things to completion arrive in their fuller form here, when there is more to release.',
      'A chapter about finishing well. Things that began long ago often come to a close, and the question becomes what you are ready to let go of.',
      'A chapter about the long sweep of completion and giving. What you cared about in the wider world, and what you released across a life, comes fully into view.',
    ],
    lookBack: [
      'What ended in these years, and what did that make room for?',
      'What did you give away or let go of in these years?',
      'What larger cause or purpose showed up for you in this chapter?',
      'What did you finish in this chapter that had been building for years?',
    ],
    now: [
      'What is finishing right now?',
      'What are you ready to let go of?',
      'What are you giving back right now?',
      'What completion feels closest?',
    ],
  },

  11: {
    short: 'intuition and ideals',
    summary: 'A chapter about intuition and ideals: strong instincts, sensitivity, and a pull to stand for something. Books that reduce 11 read it as a 2, about partnership and patience.',
    plain: [
      'A chapter about discovering your instincts: sensing things you cannot yet explain, and learning whether to trust them. For some people this chapter brings a pull toward ideals or a cause.',
      'A chapter about living with strong instincts: a pull toward meaningful work, and the effort of holding high standards while still handling everyday life.',
      'A chapter about intuition and ideals, met with years of experience behind them. Sensitivity that once felt like a weak spot often becomes something to draw on and offer to others.',
      'A chapter about what you have sensed and believed across a long life. Instinct turns into judgment, and the ideals that drove you become the lens you see through.',
    ],
    lookBack: [
      'What did you sense or believe in these years before you could explain it?',
      'What did your instincts get right in these years, even when you had no proof?',
      'When in these years did your sensitivity turn out to be useful?',
      'What conviction or ideal did you hold longest, and what did this chapter do with it?',
    ],
    now: [
      'What are you noticing right now that is hard to put into words?',
      'What does your gut know right now that your head has not caught up to?',
      'What are you more certain of now than you were twenty years ago?',
      'What do you want to pass on from what you have sensed and known?',
    ],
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
