/**
 * life-path-content.ts — page-level content for each Life Path number.
 *
 * The three-lens facets and core meaning live in facets.ts / meanings.ts and are
 * reused here. This file adds the LONGER-FORM page content a meaning page needs:
 * the opening portrait, the strengths and growth edges, the relationship and work
 * notes, and the SEO metadata. One entry per Life Path (1-9, 11, 22, 33).
 *
 * Voice: descriptive, mirror-not-oracle. Grounded in Phillips and the tradition.
 */

export interface LifePathContent {
  /** SEO title + meta description. */
  seoTitle: string;
  seoDescription: string;
  /** The opening portrait — 2-3 sentences that set the number in motion. */
  portrait: string;
  /** How this Life Path is calculated, in words (the "show the work" beat). */
  howCalculated: string;
  /** Strengths, framed as patterns not promises. */
  strengths: string[];
  /** Growth edges, framed as tendencies not flaws. */
  growthEdges: string[];
  /** How it tends to show up in work. */
  atWork: string;
  /** How it tends to show up in relationships. */
  inRelationships: string;
  /** The one-line essence for share cards and quick reference. */
  essence: string;
}

export const LIFE_PATH_CONTENT: Record<number, LifePathContent> = {
  1: {
    seoTitle: 'Life Path 1 Meaning: The Pioneer',
    seoDescription:
      'What Life Path 1 means: independence, initiative, and self-expression. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 1 is the number of beginnings and independent action. In the Pythagorean tradition the 1 is the only absolute number, the one that every other number contains, which is why it reads as the foundation of the self: the drive to initiate, to lead, and to arrive first. The lifelong work is learning to lead without needing the credit.',
    howCalculated:
      'A Life Path reduces the full birth date to a single digit. A date that sums to 10, 19, 28, 37, or 46 reduces to 1. In Pythagorean practice this is often written as 10/1, since the 1 is understood to carry the fullness of the 10 rather than a bare 1.',
    strengths: [
      'A natural capacity to start things others hesitate to begin.',
      'Independence and self-reliance that does not wait for permission.',
      'The courage to hold a position alone when it matters.',
    ],
    growthEdges: [
      'Self-expression can be difficult. Putting inner feelings into words takes deliberate practice.',
      'The drive to lead can tip into going it alone when collaboration would serve better.',
      'Ego and the need to be first can crowd out other people.',
    ],
    atWork:
      'The 1 does its best work where it can initiate rather than maintain, whether founding, launching, or leading. Structure that requires waiting for consensus tends to frustrate it.',
    inRelationships:
      'The 1 brings loyalty and drive, but its difficulty verbalising feelings can read as distance. The growth is in learning that expressing need is not weakness.',
    essence: 'Beginnings, independence, the courage to go first.',
  },
  2: {
    seoTitle: 'Life Path 2 Meaning: The Harmonizer',
    seoDescription:
      'What Life Path 2 means: sensitivity, cooperation, and intuition. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 2 is the number of sensitivity and cooperation. In the tradition it is the first Soul Plane number, the gateway to intuition and the need to be part of a pair. The 2 reads a room before it is spoken, and its work is trusting that sensitivity as a strength rather than a vulnerability to defend.',
    howCalculated:
      'A birth date summing to 20 reduces to 2. (A date summing to 11 is held as the master 11 rather than reduced to 2, which is a separate reading.) Pure 2 Life Paths are relatively rare.',
    strengths: [
      'An immediate, accurate read of people and situations.',
      'A gift for partnership, mediation, and creating harmony.',
      'Patience and the capacity to work behind the scenes.',
    ],
    growthEdges: [
      'Sensitivity can become absorbency, taking on emotional weather that was never its own.',
      'The need for harmony can lead to disappearing into others’ needs.',
      'Without recovery time, the 2 depletes.',
    ],
    atWork:
      'The 2 excels in roles that require reading people and building consensus, the connective tissue of a team rather than its solo star.',
    inRelationships:
      'Deeply attuned and devoted, the 2 needs a partner who values sensitivity and does not mistake it for fragility.',
    essence: 'Sensitivity, cooperation, intuition you can trust.',
  },
  3: {
    seoTitle: 'Life Path 3 Meaning: The Storyteller',
    seoDescription:
      'What Life Path 3 means: expression, creativity, and communication. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 3 is the number of expression and joy. As the first Mind Plane number it is the gateway to the conscious mind, the seat of memory, imagination, and communication. The 3 makes meaning by putting the inner world into words, colour, or play, and it needs that outlet the way lungs need air.',
    howCalculated:
      'A birth date summing to 12, 21, 30, or 39 reduces to 3.',
    strengths: [
      'A quick, connective mind that makes links others miss.',
      'Natural expressive and communicative gifts.',
      'Optimism and the ability to lift a room.',
    ],
    growthEdges: [
      'The mind can scatter across too many interests without a channel.',
      'Expression can tip into performance that hides real feeling.',
      'Imagination unsupervised runs toward overthinking or fantasy.',
    ],
    atWork:
      'The 3 thrives where it can create and communicate, whether writing, design, teaching, or performance. Routine without an outlet drains it.',
    inRelationships:
      'Warm and expressive, the 3 needs a partner who enjoys its brightness and gently helps it land its scattered energy.',
    essence: 'Expression, creativity, the joy of making meaning.',
  },
  4: {
    seoTitle: 'Life Path 4 Meaning: The Builder',
    seoDescription:
      'What Life Path 4 means: structure, discipline, and reliability. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 4 is the number of foundation and discipline. It sits at the centre of the Physical Plane, drawn as the square, the basis of all practical construction. The 4 turns effort into structure that lasts, and its lifelong work is leaving a door in the structure for itself.',
    howCalculated:
      'A birth date summing to 13, 22, 31, or 40 reduces to 4. (A date summing to 22 is held as the master 22 rather than reduced to 4, the key fork every calculator handles differently.)',
    strengths: [
      'Reliability and the patience to build things that endure.',
      'A natural ease with the concrete, organisational, and material.',
      'The discipline to finish what others abandon.',
    ],
    growthEdges: [
      'Structure can harden into rigidity.',
      'Over-identification with material output can crowd out feeling and thought.',
      'The 4 tends to hold it all alone rather than ask for help.',
    ],
    atWork:
      'The 4 excels where reliability and system matter, whether building, engineering, or operations, anything that must not fall down.',
    inRelationships:
      'Steady and dependable, the 4 shows love through reliability. The growth is in extending its patience inward, to itself.',
    essence: 'Foundation, discipline, the patience to build.',
  },
  5: {
    seoTitle: 'Life Path 5 Meaning: The Adventurer',
    seoDescription:
      'What Life Path 5 means: freedom, change, and versatility. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 5 is the number of freedom and change. It sits at the exact centre of the chart, the only number touching every other. That is why it reads as freedom, connected to everything and bound to nothing. The 5 needs variety and direct experience, and its discovery is that real freedom is the presence of choice, not the absence of commitment.',
    howCalculated:
      'A birth date summing to 14, 23, 32, or 41 reduces to 5.',
    strengths: [
      'Versatility and the ability to adapt to almost anything.',
      'A magnetic, experience-hungry energy.',
      'Emotional freedom that, when steadied, becomes a reliable guide.',
    ],
    growthEdges: [
      'Restlessness can mean nothing gets finished.',
      'Freedom can be mistaken for the avoidance of commitment.',
      'The pull toward the next thing can scatter real talent.',
    ],
    atWork:
      'The 5 thrives in roles with variety and movement, anything that does not confine it to one repetitive lane.',
    inRelationships:
      'The 5 needs a partner who understands that its need for freedom is not a lack of love, but the condition under which it can love fully.',
    essence: 'Freedom, change, the presence of choice.',
  },
  6: {
    seoTitle: 'Life Path 6 Meaning: The Nurturer',
    seoDescription:
      'What Life Path 6 means: responsibility, care, and creativity. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 6 is the number of responsibility and care. At the centre of the Mind Plane it is where creativity and analysis meet, and where, pointed the other way, worry lives. The 6 is pulled toward home, family, and the people nearby, and its work is learning that care given from an empty tank is a pattern, not devotion.',
    howCalculated:
      'A birth date summing to 15, 24, 33, or 42 reduces to 6. (Some systems hold 33 as a master number; Phillips reads it as a powerful 6.)',
    strengths: [
      'A deep, natural capacity for care and responsibility.',
      'Creativity that integrates the analytical and the imaginative.',
      'The instinct to balance and harmonise what is out of alignment.',
    ],
    growthEdges: [
      'Care can become martyrdom, over-giving until depleted.',
      'The same perceptiveness that notices need can invent it, becoming anxiety.',
      'Responsibility can tip into control wearing a kind face.',
    ],
    atWork:
      'The 6 excels in caretaking, teaching, healing, and creative work, anywhere its responsibility and eye for balance are valued.',
    inRelationships:
      'Devoted and nurturing, the 6 must learn that a structure of care which includes the self is not selfish but sustainable.',
    essence: 'Responsibility, care, the balance of giving.',
  },
  7: {
    seoTitle: 'Life Path 7 Meaning: The Seeker',
    seoDescription:
      'What Life Path 7 means: analysis, depth, and wisdom. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 7 is the number of analysis and depth. In the tradition it is the temple, the body and its seven centres, and the teaching-learning number whose lessons come through direct experience, often through loss. The 7 processes everything through a filter first, and its work is trusting intuitive knowing as much as what can be proven.',
    howCalculated:
      'A birth date summing to 16, 25, 34, or 43 reduces to 7.',
    strengths: [
      'A penetrating, analytical mind that reaches real depth.',
      'Philosophic understanding earned through lived experience.',
      'A capacity for solitude and independent thought.',
    ],
    growthEdges: [
      'The inner world can become isolating.',
      'Lessons tend to repeat until they are consciously recognised.',
      'The thread back to other people needs deliberate maintenance.',
    ],
    atWork:
      'The 7 thrives in research, analysis, and any field that rewards depth over speed and independent discovery over instruction.',
    inRelationships:
      'The 7 needs space and a partner who does not mistake its need for solitude as withdrawal of love.',
    essence: 'Depth, analysis, wisdom earned by living.',
  },
  8: {
    seoTitle: 'Life Path 8 Meaning: The Powerhouse',
    seoDescription:
      'What Life Path 8 means: authority, ambition, and material mastery. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 8 is the number of authority and material mastery. At the active end of the Soul Plane it is wisdom expressed through loving action, the mechanism by which intuition becomes results in the world. The 8 grasps how systems, money, and power move, and its lifelong work is ensuring that real authority serves something beyond itself.',
    howCalculated:
      'A birth date summing to 17, 26, 35, or 44 reduces to 8.',
    strengths: [
      'Executive vision and a natural grasp of systems and resources.',
      'Independence and the confidence to take charge.',
      'The drive to build and produce at scale.',
    ],
    growthEdges: [
      'Ambition can become its own purpose, detached from meaning.',
      'Drive can tip into dominance or proving worth.',
      'The self-reliance can harden into unnecessary isolation.',
    ],
    atWork:
      'The 8 excels in leadership, business, finance, and any domain large enough to exercise its executive energy.',
    inRelationships:
      'The 8 shows love through provision and protection, and grows by learning that power does not require loneliness.',
    essence: 'Authority, ambition, power that serves.',
  },
  9: {
    seoTitle: 'Life Path 9 Meaning: The Visionary',
    seoDescription:
      'What Life Path 9 means: compassion, breadth, and idealism. See how the number is calculated and read through three lenses, with sources shown.',
    portrait:
      'Life Path 9 is the number of breadth and compassion. As the last single digit it has absorbed all that came before. It is mind in action, combining ambition, responsibility, and idealism. The 9 holds the widest view and cares beyond the immediate, and its work is carrying that scope while learning to let go.',
    howCalculated:
      'A birth date summing to 18, 27, 36, or 45 reduces to 9.',
    strengths: [
      'A wide, humanitarian view and genuine compassion.',
      'The ability to see the whole where others see parts.',
      'Idealism that can inspire and mobilise.',
    ],
    growthEdges: [
      'Idealism can run ahead of the practical.',
      'Caring about everything makes finishing anything difficult.',
      'The gap between what ought to be and what is can become burnout.',
    ],
    atWork:
      'The 9 thrives in work with a cause, anything large enough to hold its scope but specific enough to produce results.',
    inRelationships:
      'Generous and giving, the 9 must learn that compassion without proportion depletes, and that releasing outcomes is not the same as ceasing to care.',
    essence: 'Compassion, breadth, the wide view.',
  },
  11: {
    seoTitle: 'Life Path 11 Meaning: The Illuminator (Master Number)',
    seoDescription:
      'What master number 11 means: intuition, sensitivity, and heightened perception. See how it is calculated, why it is not reduced to 2, and read through three lenses.',
    portrait:
      'Life Path 11 is a master number, the highest spiritual number in the tradition, a doubled 1 held unreduced. It carries heightened intuition and sensitivity, a channel for perception that takes in a great deal at once. The 11 is written as 11, not reduced to 2, because it operates at a different octave.',
    howCalculated:
      'A birth date summing to 11 (or, in some practices, 29 → 11) is held as the master 11 rather than reduced to 2. This preservation is exactly where numerology calculators disagree. Some keep the 11, some reduce it. Numbers World shows both.',
    strengths: [
      'Strong, immediate intuition and perception.',
      'A capacity to channel insight others cannot access.',
      'Sensitivity that, when grounded, becomes a rare guide.',
    ],
    growthEdges: [
      'Nervous tension and overwhelm from taking in so much.',
      'The perception can consume before it becomes useful.',
      'The intensity needs deliberate grounding to be sustainable.',
    ],
    atWork:
      'The 11 thrives where insight and perception matter, whether counselling, the arts, or teaching, any work that translates the felt into the shared.',
    inRelationships:
      'The 11 needs a partner who understands its sensitivity and helps it stay grounded rather than overwhelmed.',
    essence: 'Intuition, sensitivity, heightened perception.',
  },
  22: {
    seoTitle: 'Life Path 22 Meaning: The Master Builder',
    seoDescription:
      'What master number 22 means: visionary building at scale. See how it is calculated, why it is not reduced to 4, and read through three lenses, with sources shown.',
    portrait:
      'Life Path 22 is a master number, the master builder, the double 11 grounded by the practical 4. It pairs large vision with the capacity to make it structural and lasting. Mathematically, 22 expresses the circle (22:7, pi), and metaphysically it carries the power to make the imagined real.',
    howCalculated:
      'A birth date summing to 22 is held as the master 22 rather than reduced to 4. This is the single most common source of "am I a 4 or a 22?" confusion. Numbers World surfaces every master hiding in a date and shows both readings.',
    strengths: [
      'Vision paired with the capacity to build it.',
      'The patience of the 4 married to the frequency of the 11.',
      'The ability to create things meant to outlast the builder.',
    ],
    growthEdges: [
      'The scale of the vision can paralyse rather than motivate.',
      'The pressure to fully realise the blueprint can feel like constant failure.',
      'The 22 carries the nervous intensity of the 11 alongside its power.',
    ],
    atWork:
      'The 22 thrives on projects worthy of its capacity, whether building institutions, systems, or works of scale. Anything too small frustrates it.',
    inRelationships:
      'The 22 needs a partner who understands the weight of its vision and does not mistake its intensity for distance.',
    essence: 'Vision made structural, building at scale.',
  },
  33: {
    seoTitle: 'Life Path 33 Meaning: The Master Teacher (a contested number)',
    seoDescription:
      'What 33 means, and the genuine disagreement about it: master teacher of compassion, or a powerful 6? See both positions, the calculation, and three lenses.',
    portrait:
      'Life Path 33 is read by many modern systems as the master teacher, devotion and creativity turned outward at scale. But this is a genuine disagreement: David Phillips holds that 33 is not a true master number, only a powerful 6. Numbers World shows both positions rather than asserting either.',
    howCalculated:
      'A birth date summing to 33 is held by some as the master 33 and by others (including Phillips) as reducing to 6. The mathematics is not in dispute; the interpretation is. This is a live example of where the tradition is still being negotiated.',
    strengths: [
      'Devotion and care turned toward the collective.',
      'Creativity and responsibility at the scale of community, not just home.',
      'A teaching, healing pull that extends beyond the immediate circle.',
    ],
    growthEdges: [
      'Self-sacrifice and the idealism that can lead to burnout.',
      'The same over-responsibility that challenges the 6, amplified.',
      'The pressure of a vocation that feels larger than the self.',
    ],
    atWork:
      'Whether read as a 33 or a powerful 6, this Life Path is drawn to teaching, healing, and service at scale.',
    inRelationships:
      'The devotion is deep and outward-facing; the growth, as with the 6, is including the self in its care.',
    essence: 'Devotion turned outward, master teacher or powerful 6.',
  },
};
