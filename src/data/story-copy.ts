/**
 * story-copy.ts: the words for the four-part story (/story/).
 *
 * Voice: warm and guiding, second person, 7th-grade reading level. Descriptive,
 * never predictive. Every line is a plain retelling of a reading already on the
 * site, so the story and the reference pages never disagree:
 *  - Life Path lines come from life-path-content.ts (strengths, growth edges, at work).
 *  - Grid lines come from Phillips's arrows (arrows.ts) and repeat counts
 *    (count-readings.ts), chapters 5 and 6 of The Complete Book of Numerology.
 */

export interface LifePathStory {
  lead: string;
  gift: string;
  stretch: string;
  shows: string;
}

export const LP_STORY: Record<number, LifePathStory> = {
  1: {
    lead: 'Your Life Path is 1: the number of beginnings. You have the courage to go first, and you do not wait for permission.',
    gift: 'You start things others hesitate to begin.',
    stretch: 'Putting your inner feelings into words can take practice.',
    shows: 'Work where you can start something new, rather than keep something running.',
  },
  2: {
    lead: 'Your Life Path is 2: the number of sensitivity and cooperation. You read people quickly, and your sense of them is often right.',
    gift: 'You bring people together and smooth over friction.',
    stretch: 'You can take on feelings that were never yours to carry.',
    shows: 'Roles where reading people matters: the one who holds a team together.',
  },
  3: {
    lead: 'Your Life Path is 3: the number of expression. Your mind makes quick connections, and you can lift the mood of a room.',
    gift: 'You see links others miss, and you can put them into words.',
    stretch: 'With so many interests, your energy can scatter.',
    shows: 'Work where you create and communicate: writing, design, teaching, or the stage.',
  },
  4: {
    lead: 'Your Life Path is 4: the number of foundations. You are patient and reliable, and you build things that last.',
    gift: 'You finish what others leave half done.',
    stretch: 'Structure can turn rigid, and you may carry too much alone.',
    shows: 'Work where reliability matters: building, engineering, or running things well.',
  },
  5: {
    lead: 'Your Life Path is 5: the number of freedom and change. You adapt to almost anything, and you learn by living it.',
    gift: 'You can adjust to almost any situation.',
    stretch: 'The pull toward the next new thing can leave things unfinished.',
    shows: 'Work with variety and movement, never stuck in one lane.',
  },
  6: {
    lead: 'Your Life Path is 6: the number of care and responsibility. You notice what people need, and you want things in balance.',
    gift: 'You care deeply, and people feel looked after around you.',
    stretch: 'Giving can turn into over-giving, until you are worn out.',
    shows: 'Caring, teaching, healing, and creative work.',
  },
  7: {
    lead: 'Your Life Path is 7: the number of depth. You think things through, and your understanding comes from living, not from being told.',
    gift: 'Your mind goes deep, past the surface of things.',
    stretch: 'Your inner world can grow lonely if you let it.',
    shows: 'Research, study, and any work that rewards depth over speed.',
  },
  8: {
    lead: 'Your Life Path is 8: the number of authority and ambition. You see how systems and resources fit together, and you are at ease taking charge.',
    gift: 'You can see the whole operation and make it run.',
    stretch: 'Drive can become its own goal, apart from what it is for.',
    shows: 'Leadership, business, and finance: work large enough for your energy.',
  },
  9: {
    lead: 'Your Life Path is 9: the number of breadth and compassion. You see the big picture, and you care about people beyond your own circle.',
    gift: 'You see the whole where others see parts.',
    stretch: 'Because you care about so much, finishing one thing at a time can be hard.',
    shows: 'Work with a cause: big enough for your wide view, small enough to finish.',
  },
  11: {
    lead: 'Your Life Path is 11, a master number: the number of intuition. You take in a great deal at once, often before you can explain it.',
    gift: 'Your intuition is strong and quick.',
    stretch: 'Taking in so much can leave you tense and overwhelmed.',
    shows: 'Counseling, the arts, or teaching: work that turns what you sense into something shared.',
  },
  22: {
    lead: 'Your Life Path is 22, a master number: vision paired with the patience to build it. You think in large structures that can outlast you.',
    gift: 'You can turn a big vision into something real.',
    stretch: 'The size of the vision can stall you instead of moving you.',
    shows: 'Projects worthy of your scale: lasting systems and works.',
  },
};

/** Phillips's arrows, in plain second person. `have` = all three filled, `open` = all three empty. */
export const ARROW_STORY: Record<string, { have: string; open: string }> = {
  intellect: { have: 'Your mind leads, and your memory is a strong tool.', open: 'Your memory works best when you keep it busy.' },
  balance: { have: 'You stay steady in your feelings, and you sense what others feel.', open: 'You feel things deeply, and you may guard your feelings from others.' },
  practicality: { have: 'You are a doer, happiest with your hands in the practical side of life.', open: 'Turning ideas and feelings into action takes patient practice.' },
  planner: { have: 'You love order and method, and you are drawn to organizing.', open: 'Structure and planning are skills you build on purpose.' },
  will: { have: 'You have a strong will that keeps you going.', open: 'Expecting more of others than they can give can leave you frustrated.' },
  activity: { have: 'You have strong drive and expression, balanced by rest and quiet.', open: 'Following through on big plans is a skill you build with care.' },
  determination: { have: 'You keep going on what matters to you. At its edge, it can turn stubborn.', open: 'Starting is easier than finishing, so patience and follow-through matter for you.' },
  spirituality: { have: 'Your understanding of life grows from living it, not from advice.', open: 'You may doubt and worry before you trust. A sense of purpose helps.' },
};

/** Repeated digits on the grid (2, 3, or 4+ of the same number). */
export const REPEAT_STORY: Record<number, Record<2 | 3 | 4, string>> = {
  1: { 2: 'You can see both sides of a situation, and say so.', 3: 'You are either the bright talker in the room, or the quiet one who opens up with people you trust.', 4: 'Your feelings run deeper than your words, and being understood takes effort.' },
  2: { 2: 'Your first impressions of people are quick and usually right.', 3: 'You feel others deeply, so time to reset matters.', 4: 'You feel everything intensely, so staying grounded matters.' },
  3: { 2: 'Your imagination and focus are strong.', 3: 'Your imagination is vivid. Hands-on work keeps it from spinning.', 4: 'Your inner world is rich. Practical, physical work keeps you grounded.' },
  4: { 2: 'You are strongly practical, at home in the material world.', 3: 'You tend to relate most things to the practical and physical.', 4: 'Your focus is strongly physical. Thought and feeling balance it.' },
  5: { 2: 'You have a driving intensity and a strong will.', 3: 'Your restlessness is strong. One clear focus steadies it.', 4: 'You need freedom, and you find it inside your commitments.' },
  6: { 2: 'You are deeply devoted to home and the people you love.', 3: 'Your care runs so deep it can turn into worry.', 4: 'Your devotion is complete. Care and control are not the same.' },
  7: { 2: 'You learn by living, and you understand loss more than most.', 3: 'Your inner life is deep. Staying close to people takes effort.', 4: 'You may spend much time alone. Reaching out matters.' },
  8: { 2: 'You have strong drive and are at ease with responsibility.', 3: 'Your drive is powerful. A cause beyond yourself gives it meaning.', 4: 'Your drive to build is large. It works best when it serves others.' },
  9: { 2: 'Your ideals run strong, sometimes ahead of the practical steps.', 3: 'Your ideals are vivid. Keeping proportion helps when life falls short.', 4: 'Your ideals are fierce. Grounding and wise friends help.' },
};

export const STORY_PARTS = [
  { title: 'Who you are', sub: 'The number you were born with' },
  { title: 'The chapters so far', sub: 'The long chapters of your life' },
  { title: 'Where you are now', sub: 'This year, and today' },
  { title: 'What you work with', sub: 'The strengths in your birth date' },
] as const;

export const ORDINAL = ['first', 'second', 'third', 'fourth'] as const;
export const COUNT_WORD = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'] as const;
