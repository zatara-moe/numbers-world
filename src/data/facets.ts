/**
 * facets.ts — three-lens content for every number.
 *
 * Each number gets a Mind (structure / why it works), Physical (practical /
 * what to do), and Soul (feeling / how it feels) facet. These are not three
 * phrasings of one idea — they are three genuinely different readings of the
 * same energy, grounded in Phillips' three-fold framework (Conscious Self,
 * Basic Self, High Self).
 *
 * Voice: descriptive, mirror-not-oracle. No "you will / you are / you must."
 * Sourced from Phillips (The Complete Book of Numerology) and rewritten.
 */

export interface Facet {
  lead: string;
  body: string;
}

export interface NumberFacets {
  mind: Facet;
  phys: Facet;
  soul: Facet;
}

export const FACETS: Record<number, NumberFacets> = {
  1: {
    mind: {
      lead: 'The 1 is the only absolute number. Every other number contains it.',
      body: 'Structurally it sits at the entrance of the Physical Plane, where the ego meets the outside world. Phillips calls it the foundation of the personality: how the self is expressed or suppressed. Understanding the 1 means understanding that self-expression is not vanity but the first condition of communication. Without it, nothing else on the chart can speak.',
    },
    phys: {
      lead: 'The practical work of a 1 is learning to say what you actually mean.',
      body: 'Phillips observes that a single 1 often signals difficulty putting inner feelings into words — not inability to speak, but a gap between what is felt and what comes out. The concrete practice he recommends: write your thoughts at the end of each day, then read them aloud to yourself the next morning. Over time, the confidence in self-expression grows measurably. The 1 develops through doing, not thinking about doing.',
    },
    soul: {
      lead: 'A 1 feels like standing at the edge of something — the impulse to step forward before permission is given.',
      body: 'The felt experience of 1 energy is a tension between wanting to be understood and struggling to find the words. There is courage in it — the willingness to go first — and a loneliness that comes from going first. The discovery, over time, is that leading does not require being seen to lead. The ego quiets when expression stops performing and starts simply saying what is true.',
    },
  },
  2: {
    mind: {
      lead: 'The 2 is the first Soul Plane number — duality and the gateway to sensitivity.',
      body: 'Phillips places it as the symbol of intuition: the capacity to perceive before logic confirms. On the grid it sits at the gateway of the Soul Plane, opposite the 1\'s position on the Physical. Where the 1 expresses outward, the 2 receives inward. Understanding the 2 structurally means recognising that sensitivity is not a liability to manage but the primary instrument of perception.',
    },
    phys: {
      lead: 'The practical need of a 2 is time in nature and away from competitive intensity.',
      body: 'Phillips notes that people carrying the 2 need ample time to decompress — the sensitivity that makes them perceptive also makes them absorbent. Practically, this means building recovery time into the structure of life rather than treating it as optional. The 2 is at its best when it has a reliable rhythm of engagement and withdrawal, not when it is always on.',
    },
    soul: {
      lead: 'A 2 feels like knowing something before you can explain how you know it.',
      body: 'The felt experience is a deep, immediate read of people and situations — almost instant impressions that tend to be accurate when the ego does not interfere. The difficulty is trusting those impressions enough to act on them, especially when logic offers no supporting evidence. The 2 learns, over time, that intuition does not need to justify itself to be reliable.',
    },
  },
  3: {
    mind: {
      lead: 'The 3 is the first Mind Plane number — the gateway to the conscious mind.',
      body: 'Phillips positions it as the key to memory, rational understanding, and left-brain activity. On the grid it opens the Mind Plane the way the 1 opens the Physical and the 2 opens the Soul. Structurally, the 3 is the bridge between perception (2) and expression (1): it processes what is sensed into what can be thought and articulated. Without the 3\'s contribution, ideas stay felt but unformed.',
    },
    phys: {
      lead: 'The practical expression of a 3 is making the mental tangible — writing, creating, telling.',
      body: 'Phillips observes that imagination without an outlet diffuses. The 3 needs a concrete channel: writing, speaking, visual art, storytelling. The practical advice for someone carrying strong 3 energy is to give the mind a daily outlet that produces something — even a journal entry counts. The alternative is a mind that runs unsupervised, which Phillips explicitly warns tends toward overthinking or fantasy.',
    },
    soul: {
      lead: 'A 3 feels like a mind that never fully stops — alert, curious, and sometimes exhausting.',
      body: 'The felt experience of 3 energy is brightness: a quickness of thought that makes connections others miss, paired with a restlessness that can feel like the engine is always idling. The discovery, over time, is that the brightness is not the problem — the lack of a landing strip for it is. When the 3 has a form to pour into, the restlessness becomes flow.',
    },
  },
  4: {
    mind: {
      lead: 'The 4 is the centre of the Physical Plane — containment, regularity, the square.',
      body: 'Phillips calls it the key to orderliness, practicality, and organising. It sits at the structural heart of doing: not the impulse to act (that is the 1) but the discipline to sustain. Understanding the 4 means recognising that structure is not rigidity — it is the frame that allows complex things to stand. Every building, every system, every reliable habit is a 4 at work.',
    },
    phys: {
      lead: 'The practical gift of a 4 is a natural ease with the concrete and material.',
      body: 'Phillips notes that people with the 4 prefer practice to principles and become impatient with unwarranted delay. They want to get on with the task. The practical advice: the 4 thrives when given a domain to organise, but must guard against becoming so identified with material output that the mental and spiritual go undeveloped. Phillips specifically warns that too much emphasis on the physical leads to a materialism that crowds out care and compassion.',
    },
    soul: {
      lead: 'A 4 feels like knowing that effort, patiently applied, will eventually hold.',
      body: 'The felt experience is solidity — a ground-level confidence that things can be built and that the building matters. The difficulty is that the same solidity can become a wall: rigid, load-bearing, and unwilling to open a door for the builder. The 4 learns, over time, that patience is a gift only when it extends inward — patient with the self, not just with the task.',
    },
  },
  5: {
    mind: {
      lead: 'The 5 is the only number that touches every other cell on the grid.',
      body: 'Phillips gives it a unique structural role: the centre of the entire Birth Chart and the centre of the Soul Plane. It is completely surrounded — every adjacent number connects to it — which makes it paradoxically the number of freedom. The structural insight is that freedom is not about being uncontained; it is about being connected to everything and bound to nothing. That is why the 5\'s presence or absence governs whether corner numbers become isolated.',
    },
    phys: {
      lead: 'The practical need of a 5 is variety — a life built with room to move.',
      body: 'Phillips reads the 5 as emotional control strengthened by the capacity to choose wisely rather than react. Practically, this means building a life that offers genuine options rather than one that substitutes restlessness for choice. The 5 at its best is versatile and adaptable; at its worst, it mistakes motion for progress. The practical work is learning which changes are growth and which are escape.',
    },
    soul: {
      lead: 'A 5 feels like an openness that cannot be argued into closing.',
      body: 'The felt experience is a pull toward direct experience — a need to feel things firsthand rather than accept them described. Phillips calls it love and freedom of expression, and the emotional truth is that the 5 does not separate the two: to love, for a 5, requires freedom, and freedom without love feels empty. The discovery, over time, is that real freedom is found inside commitment, not outside it.',
    },
  },
  6: {
    mind: {
      lead: 'The 6 sits at the centre of the Mind Plane — creativity as the integration of left and right brain.',
      body: 'Phillips defines the 6 as the point where analysis and imagination meet. It is responsible for creativity in its constructive form and worry in its destructive form — the same mental engine pointed in opposite directions. Understanding the 6 structurally means recognising that anxiety and creativity are the same capacity: intense mental focus. The difference is whether it is pointed at something being built or something being feared.',
    },
    phys: {
      lead: 'The practical work of a 6 is caring without depleting.',
      body: 'Phillips places the 6 as the number of home responsibility, the domestic axis. Practically, people carrying the 6 are drawn to tending: the home, the family, the people nearby. The risk Phillips identifies is martyrdom — giving from an empty tank and calling it devotion. The practical discipline is learning to distinguish between responsibility and over-responsibility, and building a structure of care that includes the self.',
    },
    soul: {
      lead: 'A 6 feels like noticing what people need before they say it.',
      body: 'The felt experience is attunement to the domestic and the immediate — a sensitivity to who in the room is struggling, who needs attention, what in the home is not right. The difficulty is that this attunement can become anxiety: the same perceptiveness that notices need can start inventing it. The 6 learns, over time, that care given from steadiness is love, and care given from worry is control wearing a kind face.',
    },
  },
  7: {
    mind: {
      lead: 'The 7 is the temple — the human body and its seven chakras.',
      body: 'Phillips calls it the teaching-learning number: practical philosophical experience acquired through sacrifice. On the grid it sits at the action end of the Physical Plane, which is why its lessons are physical — health, money, love lost and recovered. Understanding the 7 structurally means recognising that it is not an intellectual number despite appearances. It learns by living, not by reading, and the depth it reaches is a product of what it has been through, not what it has studied.',
    },
    phys: {
      lead: 'The practical reality of a 7 is that lessons repeat until they are recognised.',
      body: 'Phillips is direct: when the 7 is isolated on the chart (no 4, 5, or 8 in contact), the same sacrifices recur — in health, in love, in material life — until the lesson lands. The practical work is developing the qualities of the missing connections: the patience of the 4, the emotional freedom of the 5, the active wisdom of the 8. These are not abstract goals; they are concrete skills that, once built, break the repetition.',
    },
    soul: {
      lead: 'A 7 feels like understanding something deeply precisely because it cost you.',
      body: 'The felt experience is a philosophic depth that is earned, not studied into being. The 7 knows things the way a person who has been through something knows — with a quiet certainty that does not need to prove itself. The difficulty is isolation: the depth can become a private world, and the thread back to other people requires deliberate maintenance. The 7 learns, over time, that sharing the understanding is part of the lesson, not a departure from it.',
    },
  },
  8: {
    mind: {
      lead: 'The 8 is the most active Soul Plane number — wisdom expressed through loving action.',
      body: 'Phillips places it at the action end of the Soul Plane, where intuition becomes executive. It is the bridge between feeling and doing at scale: not just sensing what is right but organising resources to make it happen. Understanding the 8 structurally means recognising that its commercial and material drive is not separate from its spiritual position — it is the mechanism by which soul-level understanding gets into the world.',
    },
    phys: {
      lead: 'The practical expression of an 8 is organising at scale — systems, resources, people.',
      body: 'Phillips reads the 8 as independence and material competence: the capacity to take charge and produce results. Practically, the 8 needs a domain large enough to exercise its executive energy — small tasks frustrate it. The risk is that the drive becomes its own purpose: achievement for achievement\'s sake, detached from the compassion that gives it meaning. The practical discipline is ensuring the ambition serves something beyond itself.',
    },
    soul: {
      lead: 'An 8 feels like knowing you can handle it — whatever "it" turns out to be.',
      body: 'The felt experience is a deep self-reliance that borders on defiance: the 8 does not wait for permission or help. Phillips calls this wisdom expressed intuitively through loving action, but the "loving" part is the part that takes longest to develop. The 8 learns, over time, that the competence is real but the isolation that often accompanies it is optional — power does not require loneliness.',
    },
  },
  9: {
    mind: {
      lead: 'The 9 is the three-fold number at the action end of the Mind Plane — ambition, responsibility, and idealism combined.',
      body: 'Phillips describes it as mind in action, combining the physical aspect (ambition), the thinking aspect (responsibility), and the spiritual aspect (idealism). On the grid it absorbs the qualities of every preceding number — the widest view, the broadest scope. Understanding the 9 structurally means recognising that its breadth is both its gift and its burden: it sees everything, which makes letting go of anything feel like abandonment.',
    },
    phys: {
      lead: 'The practical work of a 9 is grounding the ideal in the specific.',
      body: 'Phillips warns that the 9 can become impractical idealism or unrequited ambition when it has no channel to the physical. Practically, the 9 needs a cause, a project, or a vocation large enough to absorb its scope — but specific enough to produce tangible results. The discipline is proportion: caring about everything makes it difficult to finish anything, and the 9 must learn to hold the wide view while acting on one concrete piece of it.',
    },
    soul: {
      lead: 'A 9 feels like caring about more than your own life — and finding that both necessary and exhausting.',
      body: 'The felt experience is a scope of concern that extends beyond the personal. The 9 feels pulled toward the broader picture: fairness, meaning, what ought to be. The difficulty is that the gap between what ought to be and what is can become a source of persistent frustration. The 9 learns, over time, that compassion without proportion becomes burnout, and that releasing attachment to outcomes is not the same as stopping caring.',
    },
  },
  11: {
    mind: {
      lead: 'The 11 is the highest spiritual number — a doubled 1 held unreduced.',
      body: 'Phillips identifies it as carrying unique metaphysical significance. Structurally, the 11 doubles the ego-expression of the 1 but holds it at a higher octave rather than reducing it to 2. This means the 11 processes self-expression through a spiritual filter — the drive is not just to speak but to channel. Understanding the 11 means recognising that the intuition it carries is not a talent but a frequency: constant, demanding, and difficult to turn off.',
    },
    phys: {
      lead: 'The practical challenge of an 11 is managing the intensity without burning out.',
      body: 'The nervous energy Phillips associates with the 11 is not metaphorical — it manifests as physical tension, sensitivity to environment, and a need for deliberate recovery. Practically, the 11 must build a life that includes regular decompression, physical grounding (exercise, nature, manual activity), and permission to not always be "on." The channel only works if the instrument is maintained.',
    },
    soul: {
      lead: 'An 11 feels like picking up a signal nobody else in the room seems to hear.',
      body: 'The felt experience is heightened perception: a continuous intake of subtle information — moods, tensions, undercurrents — that can be overwhelming before it becomes useful. The difficulty is trusting the signal without becoming consumed by it. The 11 learns, over time, that the perception is real, the overwhelm is manageable, and the gift is not in receiving the signal but in translating it into something others can use.',
    },
  },
  22: {
    mind: {
      lead: 'The 22 is the double 11 grounded by the practical 4 — vision made structural.',
      body: 'Phillips recognises it as a master number with unique significance: mathematically, 22 is the lowest whole number expressing the ratio of circumference to diameter (22:7, pi), symbolising the circle and eternal life. Structurally, the 22 combines the 11\'s spiritual frequency with the 4\'s capacity to build lasting form. Understanding the 22 means recognising that its power is architectural: not just seeing what could be, but knowing how to make it stand.',
    },
    phys: {
      lead: 'The practical expression of a 22 is building at a scale most people only imagine.',
      body: 'Phillips\' 22 is a master builder in the literal sense: the vision is large, the execution is patient, and the result is meant to outlast the builder. Practically, the 22 needs a project worthy of the capacity — anything too small produces frustration proportional to the gap. The risk is that the scale of the vision paralyses rather than motivates. The practical discipline is starting before the plan is perfect.',
    },
    soul: {
      lead: 'A 22 feels like carrying a blueprint for something that does not yet exist.',
      body: 'The felt experience is a persistent awareness of what could be built — a structure, a system, an institution — paired with the weight of knowing it will take sustained effort to realise. The difficulty is the pressure of the vision itself: the 22 can feel that anything less than the full expression is failure. The discovery, over time, is that the blueprint is not a demand but an invitation, and the building happens one piece at a time.',
    },
  },
  33: {
    mind: {
      lead: 'The 33 is read by some as a master teacher — though Phillips treats it as a powerful 6, not a true master number.',
      body: 'This is a genuine disagreement in the tradition. Phillips holds that only 11 and 22 carry true master-number significance, and that 33 reduces to 6 — the number of creativity, responsibility, and domestic care. Other modern systems treat 33 as a master of compassion turned outward at scale. The structural view: the 33 debate itself is instructive. It shows where the tradition is still being negotiated rather than settled, and honest engagement with that uncertainty is worth more than false certainty in either direction.',
    },
    phys: {
      lead: 'The practical expression of a 33 is the 6\'s care expanded beyond the immediate circle.',
      body: 'Whether read as a master or a powerful 6, the practical reality is the same: a deep pull toward service, teaching, and tending. The scale may differ — the 6 tends the home, the 33 (in systems that recognise it) tends the community — but the work is the same. Care without depletion, responsibility without martyrdom, and a structure of giving that refills what it spends.',
    },
    soul: {
      lead: 'A 33 feels like the 6\'s devotion amplified to the point where it becomes a vocation.',
      body: 'The felt experience is an intensity of care that extends beyond the personal and into the collective. Whether that is a master-number quality or a concentrated 6 depends on which tradition you follow — but the person carrying it feels the same pull regardless of the label. The discovery, over time, is that devotion sustains itself only when it includes the self in its care.',
    },
  },
};

export function facetsFor(n: number): NumberFacets {
  if (FACETS[n]) return FACETS[n];
  let b = n;
  while (b > 9 && b !== 11 && b !== 22 && b !== 33) {
    b = String(b).split('').map(Number).reduce((a, c) => a + c, 0);
  }
  return FACETS[b] ?? FACETS[1];
}

export const LENS_META = {
  mind: { label: 'Structure', verb: 'why it works', plane: 'Mind' as const },
  phys: { label: 'Practical', verb: 'what to do', plane: 'Physical' as const },
  soul: { label: 'Feeling', verb: 'how it feels', plane: 'Soul' as const },
} as const;

export type LensKey = keyof typeof LENS_META;
