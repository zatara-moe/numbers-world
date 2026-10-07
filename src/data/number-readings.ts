/**
 * number-readings.ts: the continuous "book" reading for each number page.
 *
 * Replaces the three boxed lens panels with one flowing passage built to a
 * fixed four-beat spine: opener, anchor, turn, close. The three plane-lenses
 * (Mind/structure, Physical/practical, Soul/feeling) are kept, re-sequenced
 * into that arc rather than filed in three parallel boxes.
 *
 * Authoring standard:
 *  - opener: one sentence, readable cold, states the number's tension.
 *  - anchor: one concrete grid fact, made load-bearing. Source named once here.
 *  - turn:   where it complicates. The trait's second face.
 *  - close:  the mirror, landing on "you". Descriptive, never predictive.
 * No em-dashes. No hype vocabulary. One source attribution per reading.
 *
 * Authored and gated July 2026; restored October 2026 after the file was
 * found missing from the repo. A number with no entry falls back to the
 * original lens panels.
 */

export interface NumberReading {
  /** Four paragraphs, in spine order: opener, anchor, turn, close. */
  paragraphs: [string, string, string, string];
}

export const NUMBER_READINGS: Partial<Record<number, NumberReading>> = {
  1: {
    paragraphs: [
      'The 1 is where everything on the chart begins, and it carries the weight of going first.',
      'It stands at the entrance of the Physical Plane, the only absolute number, the one that every other number contains. After Phillips, this is the foundation of the personality: the place where the self either gets expressed or gets swallowed. A single 1 often means the words come out at an angle to what was felt inside, not an inability to speak, but a gap between the feeling and the sentence. Nothing else on the chart can speak until this one does.',
      'The practical work, then, is learning to say what you actually mean. There is real courage in the 1, the willingness to step forward before anyone gives permission, and there is a loneliness that comes with being the one who goes first. The two travel together and always have.',
      'Underneath it is a quieter discovery that takes years to reach: leading was never about being seen to lead. The ego stops straining the moment your expression stops performing and simply tells the truth. That is when the 1 finally sounds like you.',
    ],
  },
  2: {
    paragraphs: [
      'The 2 is the number that knows things before it can explain how, and that gift is also its difficulty.',
      'It opens the Soul Plane, sitting directly opposite the 1: where the 1 expresses outward, the 2 receives inward. After Phillips, this is the symbol of intuition, the capacity to perceive before logic has caught up to confirm it. On the grid that position is not decoration; sensitivity here is not a liability to be managed but the primary instrument you perceive the world with. The read on a person or a room arrives almost instantly, and it tends to be right when the ego stays out of the way.',
      'The trouble is trusting those impressions enough to act on them, especially when logic offers nothing to back them up. And the same sensitivity that makes you perceptive makes you absorbent, so time to decompress is not a luxury for a 2, it is structural. Build the recovery in or pay for its absence.',
      'What a 2 learns, slowly, is that intuition does not owe anyone a justification to be reliable. The knowing that arrives without evidence is still knowing. You can trust it before you can prove it, and often that is the whole point.',
    ],
  },
  3: {
    paragraphs: [
      'The 3 is a mind that never fully powers down, and its brightness is inseparable from its restlessness.',
      'It opens the Mind Plane the way the 1 opens the Physical and the 2 opens the Soul. After Phillips, it is the key to memory and rational understanding, but its real structural job is to be the bridge: it takes what the 2 senses and turns it into something the 1 can say. Without the 3, ideas stay felt but unformed, weather with no words for it. This is the number that makes perception thinkable.',
      'You feel it first as quickness, a knack for connections other people miss, paired with an engine that is always idling even when there is nowhere to drive. Imagination with no outlet does not sit quietly; it diffuses into noise. The restlessness is not a flaw in the machine, it is the machine running with no road.',
      'The discovery, over time, is that the brightness was never the problem. Give it a form to pour into, a page, a canvas, a told story, and the same energy that felt like static becomes flow. A 3 with somewhere to put the mind is a different creature than a 3 without.',
    ],
  },
  4: {
    paragraphs: [
      'The 4 is the number that builds things meant to last, and its strength and its trap are the same trait.',
      'It sits at the center of the Physical Plane, the square, the frame. After Phillips, it is the key to order and organization, not the impulse to act, which belongs to the 1, but the discipline to keep going after the impulse fades. Structure here is not rigidity; it is the frame that lets complicated things stand up. Every reliable habit, every system that holds, every building that stays up is a 4 doing quiet work.',
      'You feel it as solidity, a ground-level trust that effort patiently applied will eventually hold, and a preference for practice over principles that gets impatient with delay. But the same solidity can set into a wall: load-bearing, dependable, and unwilling to open a door even for the person who built it.',
      'What a 4 learns, in time, is that patience is only a gift when it turns inward too. It is easy to be patient with the task and merciless with yourself. The steadiness you offer everything you build is meant for the builder as well.',
    ],
  },
  5: {
    paragraphs: [
      'Of all nine numbers, the 5 is the one that cannot sit still, and the grid shows you why.',
      'It sits dead center, the only number that touches every other cell. Every corner runs its lines through it; every adjacent number connects to it. That single fact, after Phillips, explains almost everything else about a 5, because a number surrounded on all sides is a number that cannot be contained, only connected. Freedom, for a 5, was never about being left alone. It is about being tied to everything and held by nothing. It is also why the 5 decides, by its presence or absence, whether the numbers in the corners end up isolated.',
      'You feel that centrality first as a need for variety, a life built with room to move. But the restlessness has two faces, and learning to tell them apart is the work of a lifetime. At its best a 5 is versatile and adaptable, choosing wisely rather than reacting. At its worst it mistakes motion for progress. Some of your changes are growth, and some are only escape wearing the same clothes.',
      'Underneath all of it is a pull toward touching the world directly, a need to feel a thing firsthand rather than take it described. Love and freedom, for a 5, are not two separate needs; to love asks for freedom, and freedom without love goes hollow. And here is what takes years to see: the openness you have been chasing on the outside is found, in the end, inside the things you choose to stay for.',
    ],
  },
  6: {
    paragraphs: [
      'The 6 runs on a single engine that points two opposite directions, and learning which way it faces is the whole task.',
      'It sits at the center of the Mind Plane, where analysis and imagination meet. After Phillips, it is creativity in its constructive form and worry in its destructive form, and the unsettling truth is that these are the same capacity: intense mental focus. Anxiety and creativity are not opposites here. They are one engine, pointed either at something being built or at something being feared.',
      'In daily life the 6 is the domestic axis, the one drawn to tending the home, the family, the people nearby, noticing what someone needs before they say it. The risk here is the martyr: giving from an empty tank until the caring curdles. The same perceptiveness that notices real need can start inventing need that is not there.',
      'What a 6 comes to see is the line between two kinds of care. Care given from steadiness is love. Care given from worry is control wearing a kind face. The difference is not in what you do for people; it is in what you are running on when you do it.',
    ],
  },
  7: {
    paragraphs: [
      'The 7 learns by living through things, and the depth it reaches is the price of admission, not a bonus.',
      'It sits at the action end of the Physical Plane, which is why, after Phillips, its lessons arrive as physical ones: health, money, love lost and recovered. Despite the mystical reputation, this is not an intellectual number. It does not read its way to wisdom; it lives its way there. When the 7 sits isolated on a chart, with no 4, 5, or 8 in contact, the same hard lessons come back around until they are finally recognized.',
      'That is the difficult part said plainly: the lessons repeat until they land. What feels like bad luck returning is often the same teaching, knocking again because the door was not answered the first time. The recurrence is not punishment; it is insistence.',
      'What a 7 discovers is a strange quiet certainty, the kind that belongs to someone who has been through something rather than studied it. The depth is real and it is earned. The thread back to other people, though, needs tending on purpose, because sharing what you understand turns out to be part of the lesson, not a step away from it.',
    ],
  },
  8: {
    paragraphs: [
      'The 8 knows it can handle whatever comes, and the hardest thing it builds is not a system but tenderness.',
      'It sits at the action end of the Soul Plane, where intuition turns executive. After Phillips, this is wisdom expressed through loving action: the bridge between sensing what is right and organizing the resources to make it real. The commercial drive people notice in an 8 is not separate from its soul-level position, it is the machinery by which deep understanding actually gets into the world. Small tasks frustrate it because it was built to move things at scale.',
      'You feel it as self-reliance bordering on defiance, a refusal to wait for permission or rescue. The competence is genuine. But the loving part of that loving action is the part that takes longest to grow, because power arrives early and warmth arrives late.',
      'What an 8 learns is that the isolation which seems to come with strength is optional, not required. You really can handle it, whatever it turns out to be. And handling it alone was a habit, never a law.',
    ],
  },
  9: {
    paragraphs: [
      'The 9 cares about more than its own life, and finds that both necessary and exhausting.',
      'It sits at the action end of the Mind Plane, the three-fold number. After Phillips, it is mind in action, folding together ambition, responsibility, and idealism at once, and on the grid it absorbs the qualities of every number before it. That is the widest view on the chart. It is also a burden, because seeing everything makes letting go of anything feel like abandonment.',
      'The scope reaches past the personal toward fairness and meaning and what ought to be, and the gap between what ought to be and what is can settle into a low, permanent frustration. Idealism with no channel to the ground turns into either impracticality or ambition that never feels answered.',
      'What a 9 learns, over time, is that compassion without proportion just becomes burnout, and that loosening your grip on the outcome is not the same as caring less. You can hold the wide view and still set it down at night. The caring was never in question; only the weight of carrying it alone.',
    ],
  },
};

export function readingFor(n: number): NumberReading | undefined {
  return NUMBER_READINGS[n];
}
