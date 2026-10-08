/**
 * story-copy.ts: the words for the four-part story (/story/).
 *
 * Voice: warm and specific, second person, 7th-grade reading level. Every line
 * earns its place by telling the reader something the visual cannot. Descriptive,
 * never predictive. All readings retell what is already on the site.
 *  - Life Path lines come from life-path-content.ts (strengths, growth edges).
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
    lead: 'Your Life Path is 1: the number of beginnings. You were built to start things. When a room hesitates, something in you steps forward, not from recklessness, but because waiting can feel like a kind of dishonesty.',
    gift: 'You begin things other people spend years deciding whether to try. That first step, the one everyone else stands back from, is where you live.',
    stretch: 'The same confidence that gets you moving can make feelings hard to voice. You tend to act before you talk, and others sometimes read that as distance.',
    shows: 'Work where you own a direction: a project, a team, a practice. Best when starting is the point, not maintaining what someone else built.',
  },
  2: {
    lead: 'Your Life Path is 2: the number of sensitivity and cooperation. You read people before they finish their sentence. That is not a soft skill. It is a form of intelligence that groups depend on.',
    gift: 'You hold things together without making noise about it. A team feels steadier when you are in it. People open up to you because you were already listening.',
    stretch: 'You absorb the room. Other people\'s tension, their unspoken needs, they land on you and take time to shake off. Learning what is yours to carry is the ongoing work.',
    shows: 'Anywhere that runs on human connection: the person who listens, mediates, and remembers what mattered to someone three months ago.',
  },
  3: {
    lead: 'Your Life Path is 3: the number of expression. Your mind reaches in five directions at once and usually finds something none of the others missed. You do not just communicate, you translate.',
    gift: 'You put words around what is hard to say. An idea that was stuck in someone\'s head becomes clear when you get near it.',
    stretch: 'With so many threads alive at once, completion is the discipline. It is not a flaw. It is where the energy of a 3 goes if it is not deliberately directed.',
    shows: 'Work that lives between ideas and people: writing, design, teaching, speaking, making. Where how you say something matters as much as what is said.',
  },
  4: {
    lead: 'Your Life Path is 4: the number of foundations. You build things that outlast the moment. You understand, without anyone telling you, that the base has to hold before anything goes on top of it.',
    gift: 'You finish. In a world of big starts and unfinished plans, that is rarer and more valuable than it sounds.',
    stretch: 'The same care that makes your work last can make you carry too much alone. And when the structure needs to change, letting go of it can feel like losing something real.',
    shows: 'Work where the quality of execution matters: building, engineering, managing, any role where following through is not optional.',
  },
  5: {
    lead: 'Your Life Path is 5: the number of freedom and change. You learn by living, by moving, by adapting. What you pick up in motion, no book could have taught you.',
    gift: 'You adjust. A situation that would stall someone else reorganizes around you. That adaptability is built into how you move through the world.',
    stretch: 'The pull toward what is new and next is strong. Some of your best starts are still unfinished because something more interesting arrived.',
    shows: 'Work with variety built in: people, places, change of scene. Never the same routine twice if you can help it.',
  },
  6: {
    lead: 'Your Life Path is 6: the number of care and responsibility. You notice what is wrong before it is said out loud. That instinct to fix, to steady, to look after, it is not a role you chose. It is closer to who you are.',
    gift: 'People feel genuinely looked after around you. Not managed, not watched. Looked after. There is a real difference, and you know it.',
    stretch: 'Care without limits becomes something else. You give until you are empty, then feel guilty for needing to stop. The growth is in knowing your own steadiness is what makes the care sustainable.',
    shows: 'Healing, teaching, creating things that serve people: anywhere the reason for doing it matters as much as the doing.',
  },
  7: {
    lead: 'Your Life Path is 7: the number of depth. You do not accept the first answer. You go back, ask again, and live with the question until something real turns up. Your understanding is earned, not given.',
    gift: 'You see the pattern inside the pattern. Where others take things at face value, you stay with it until you understand what is underneath.',
    stretch: 'The same depth that makes you perceptive can become isolation. The inner world gets rich while the outer one feels thin. Staying in reach of people is the practice.',
    shows: 'Research, analysis, any work that rewards going deeper rather than wider, where depth is not a detour but the point.',
  },
  8: {
    lead: 'Your Life Path is 8: the number of authority and ambition. You see how the pieces of a system fit together, and the size of a real challenge does not scare you off. It steadies you.',
    gift: 'You can hold something large without being overwhelmed by it. Your sense of structure is what makes that possible. You see the operation and know what it needs.',
    stretch: 'Drive is a tool, not a destination. The push to accomplish can lose track of what the accomplishing was for.',
    shows: 'Leadership, business, finance: work large enough to hold your energy and specific enough to keep you accountable.',
  },
  9: {
    lead: 'Your Life Path is 9: the number of breadth and compassion. You care about people outside your own circle. Things that do not bother most people bother you. That is not a weakness. It is the shape of your attention.',
    gift: 'You see the whole where others see their part. That wider view is what lets you build something that outlasts the immediate problem.',
    stretch: 'Wide care and one clear task can feel like opposites. Finishing what is in front of you, when so much else clearly needs attention, is the discipline of your number.',
    shows: 'Work with a cause large enough to hold your care and specific enough to finish.',
  },
  11: {
    lead: 'Your Life Path is 11, a master number: the number of intuition. You take in more than most people realize, usually before you can explain what you noticed or why. That gap between knowing and explaining is where you live.',
    gift: 'Your intuition arrives ahead of the logic. In the right role, that makes you the one who sees what is coming before it becomes obvious.',
    stretch: 'Taking in everything takes a toll. Sensitivity at this level needs real rest and space to process, or it turns into noise you cannot quiet.',
    shows: 'Counseling, the arts, teaching, healing: work where what you sense becomes something others can use or hold onto.',
  },
  22: {
    lead: 'Your Life Path is 22, a master number: the number of vision paired with the patience to build it. You think at a scale most people only imagine, and you are not in a hurry, because you understand that scale takes time.',
    gift: 'You can hold a large picture in your head and still attend to what it takes to make it real today. That combination is genuinely rare.',
    stretch: 'The size of what you see can freeze you if you do not break it into steps you can actually take today. Vision without traction becomes a very detailed worry.',
    shows: 'Projects that outlast you: systems, structures, works designed to serve people you will never meet.',
  },
};

/**
 * Phillips's arrows, as real insight in plain second person.
 * `have` = all three cells filled, `open` = all three cells empty.
 * Each sentence tells you something the shaded grid cannot.
 */
export const ARROW_STORY: Record<string, { have: string; open: string }> = {
  intellect: {
    have: 'Your mind is the first tool you reach for. You think your way into problems, and what you work out tends to stay with you. People notice that you remember things they mentioned once in passing.',
    open: 'You arrive at understanding through living it, not through study. You may need to meet something more than once before it settles. Writing things down and returning to them is what keeps your thinking sharp.',
  },
  balance: {
    have: 'You stay steady when things get hard, and you can sense when someone near you is not alright before they say it. That emotional awareness is not incidental. It is one of your primary ways of reading the world.',
    open: 'You feel everything more than you let on. When something hurts, it takes real time to shake. What looks like distance is often just recovery. Solitude is not withdrawal, it is how you come back to yourself.',
  },
  practicality: {
    have: 'You are most at ease when you are doing something: a task, a problem, a physical project. Sitting with unresolved things is harder for you than working through them. Action is your native language.',
    open: 'Your richness is in thinking and feeling. Getting from thought to action takes a deliberate extra step. That gap is not a character flaw. It is how your energy moves, and knowing it means you can plan for it.',
  },
  planner: {
    have: 'You are drawn to order and method before the practical detail. Systems make sense to you intuitively. You often know what the next step should be before anyone has to ask.',
    open: 'Structure is something you build on purpose rather than reach for automatically. Once it exists, you use it well. The part that takes effort is making it in the first place.',
  },
  will: {
    have: 'Once you commit to something, you follow it through. The center of your chart is intact, what Phillips calls the spine of the will. It is what keeps you moving when the reason is no longer obvious.',
    open: 'When things do not go as expected, frustration sets in faster than for most. Phillips reads it as expecting things to go a certain way and feeling stuck when they do not. The shift is learning to prefer rather than expect, so no outcome carries an emotional price tag.',
  },
  activity: {
    have: 'You express yourself through what you do. Action is your native mode. The caution Phillips attaches is that all this expression needs somewhere quiet to land. Peace and time alone are not optional, they are how you stay in balance.',
    open: 'Starting is your strength. Finishing is where you need to be deliberate. The gap between a plan and its completion is the place to pay attention. Smaller, concrete versions of done are what make big plans real.',
  },
  determination: {
    have: 'Once you decide something matters, you see it through. That persistence, the ability to keep going when the reason has gotten thin, is quietly one of your most powerful qualities. At its edge it can look like stubbornness. The discernment is knowing the difference between an obstacle and a signal.',
    open: 'Starting is easier than finishing, and the distance between the two is the pattern. The practical and intuitive sides of your chart are not naturally connected, so ideas do not always convert to action without real effort. Patience with the follow-through is the thing to build.',
  },
  spirituality: {
    have: 'Your understanding of life grows through living it, not through being told. Earlier hardship tends to deepen it. You trust practice over theory, and what you have earned through experience you hold with more confidence than what you were handed.',
    open: 'Before you trust something, you examine it carefully. That skepticism protects you, and it can also slow you down. Phillips reads a tendency toward worry here, the kind that runs ahead of what is actually happening. A sense of purpose, something genuinely yours, tends to quiet it.',
  },
};

/** Repeated digits on the grid (2, 3, or 4+ of the same number). */
export const REPEAT_STORY: Record<number, Record<2 | 3 | 4, string>> = {
  1: {
    2: 'Two 1s give you the capacity to hold your own view and understand the other side at the same time. You can see both sides of a question and say so plainly.',
    3: 'Three 1s: you are either the one doing most of the talking, or in careful observation mode until someone earns your trust. Which mode you are in depends on the room.',
    4: 'Four 1s: your feelings run deeper than your words do. Being fully understood by another person takes real work, and that need is real even when you do not voice it.',
  },
  2: {
    2: 'Two 2s: your first read of a person tends to be quick and usually right. That instinct is worth paying attention to.',
    3: 'Three 2s: you feel other people\'s states as if they were your own. Distance, from time to time, is not coldness. It is how you keep yourself intact.',
    4: 'Four 2s: the emotional world is your primary reality. Staying grounded regularly is not a luxury. It is maintenance.',
  },
  3: {
    2: 'Two 3s: your imagination and your focus work together. Creative ideas stay with you long enough to become something real.',
    3: 'Three 3s: your inner world is vivid and busy. Hands-on work is what keeps it from spinning too fast. Make something with your hands, regularly.',
    4: 'Four 3s: your imagination is rich. Physical, practical work anchors you. Without it, the inner world can feel more real than the outer one.',
  },
  4: {
    2: 'Two 4s: you are practical and comfortable in the physical world. Tasks, tools, and tangible results feel right to you.',
    3: 'Three 4s: you naturally frame most things in practical terms. Abstract conversations tend to come back around to what can actually be done.',
    4: 'Four 4s: your center of gravity is physical and material. Thought and feeling are not absent, they just need to be invited in deliberately.',
  },
  5: {
    2: 'Two 5s: you have a driving restlessness and a strong will. When both are pointed at the same thing, the result tends to be significant.',
    3: 'Three 5s: the restlessness is strong. One clear focus, rather than many competing ones, is what steadies it.',
    4: 'Four 5s: you need freedom, and you find it best inside commitments you have chosen rather than ones imposed on you.',
  },
  6: {
    2: 'Two 6s: home and the people you love are the center of your world. You invest in them with a seriousness most people reserve for work.',
    3: 'Three 6s: your care runs so deep it can turn into anxiety about the people you love. The line between caring and worrying is the one to watch.',
    4: 'Four 6s: your devotion is complete. Care and control are not the same thing, and that distinction is worth returning to.',
  },
  7: {
    2: 'Two 7s: you learn most from what you live through. You understand loss, in particular, more deeply than most.',
    3: 'Three 7s: your inner life is deep and rich. Staying close to people takes deliberate effort, but that effort is worth making.',
    4: 'Four 7s: you may spend long stretches alone, and that solitude is real and needed. Reaching out is the practice that keeps the rest of your life from contracting.',
  },
  8: {
    2: 'Two 8s: you have strong drive and are at ease taking on responsibility. Those two together tend to produce results.',
    3: 'Three 8s: your drive is powerful. It works best when pointed at something larger than personal achievement.',
    4: 'Four 8s: your ambition is formidable. Putting it in service of others is what gives it meaning past the accomplishment itself.',
  },
  9: {
    2: 'Two 9s: your ideals run strong, and sometimes ahead of the practical steps. That gap between ideal and reality is the productive tension.',
    3: 'Three 9s: your ideals are vivid. Keeping proportion, specifically when life falls short of what you believe it should be, is the skill to develop.',
    4: 'Four 9s: your ideals are fierce. Wise people around you and a daily practice of grounding are what make them livable.',
  },
};

/** A fuller description of what each Personal Day number means in practice. */
export const DAY_RICH: Record<number, string> = {
  1: 'A 1 day is for starting. Something that has been waiting for a first push tends to feel easier to begin on a day like this.',
  2: 'A 2 day is for listening and connecting. Things that need two people to move tend to move on days like this.',
  3: 'A 3 day is for expressing. Ideas, and conversations that have been waiting, tend to come more easily on a day like this.',
  4: 'A 4 day is for building steadily. The work done on a day like this rarely feels dramatic, but it tends to last.',
  5: 'A 5 day carries energy and the unexpected. What seemed fixed can shift, and a loose plan tends to serve better than a tight one.',
  6: 'A 6 day is for tending. The people and things you care about tend to ask for attention on a day like this.',
  7: 'A 7 day is for stepping back from the noise. Understanding tends to arrive in the quiet.',
  8: 'An 8 day is for taking charge. Decisions that have been circling tend to feel ready to be made.',
  9: 'A 9 day is for closing things out. What has been running its course tends to feel ready to end.',
};

/** A fuller description of what each Personal Year means across the nine-year cycle. */
export const YEAR_RICH: Record<number, string> = {
  1: 'A 1 year is for fresh starts. What you set in motion now tends to shape the nine years that follow it.',
  2: 'A 2 year is for sharing and patience. Things grow slowly and through partnership, not alone.',
  3: 'A 3 year is for ideas and expression. What you say, create, and put into words carries extra weight this year.',
  4: 'A 4 year is for building on solid ground. It is steadier and more contained, and that is its gift, not its limit.',
  5: 'A 5 year brings change and movement. What shifts this year tends to have been ready to shift.',
  6: 'A 6 year is for home, care, and creativity. The people around you ask more of you, and you ask more of yourself.',
  7: 'A 7 year is for learning and reflection. It is the quietest year in the cycle, and the one that prepares everything after.',
  8: 'An 8 year is for independence and good decisions. What you take charge of now is yours to build or yours to let go.',
  9: 'A 9 year is for completion. What has run its course tends to finish this year, and the space that opens is the gift.',
};

export const STORY_PARTS = [
  { title: 'Who you are', sub: 'The number you were born with' },
  { title: 'The chapters so far', sub: 'The long chapters of your life' },
  { title: 'Where you are now', sub: 'This year, and today' },
  { title: 'What you work with', sub: 'The strengths in your birth date' },
] as const;

export const ORDINAL = ['first', 'second', 'third', 'fourth'] as const;
export const COUNT_WORD = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'] as const;
