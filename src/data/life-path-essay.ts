/**
 * life-path-essay.ts — the lens-essay content for each Life Path.
 *
 * Direction 2: a quiet opener, then a short flowing essay. Each paragraph reads
 * the same for everyone, but a lens toggle re-emphasises different phrases
 * depending on which plane the reader chooses. The emphasis is the interactive
 * layer; the prose underneath stays constant so nothing is hidden from crawlers.
 *
 * Voice: humanised, no em dashes, short sentences, contractions where natural.
 * Claims attributed to the tradition, not asserted. Descriptive, never "you are".
 */

export interface EssayParagraph {
  /** The full paragraph text. */
  text: string;
  /** The exact substring to highlight, per lens. Must appear verbatim in text. */
  emphasis: { mind: string; phys: string; soul: string };
}

export interface LifePathEssay {
  /** One quiet line under the number, before the essay. */
  opener: string;
  /** 3-4 short paragraphs forming the reading. */
  paragraphs: EssayParagraph[];
}

export const LIFE_PATH_ESSAY: Record<number, LifePathEssay> = {
  1: {
    opener: 'Life Path 1 is the number of beginnings.',
    paragraphs: [
      {
        text: 'The old numerologists gave the 1 a special place. It is the only absolute number, the one that every other number contains. That is why they read it as the foundation of the self, the drive to start, to lead, and to arrive first.',
        emphasis: {
          mind: 'the only absolute number, the one that every other number contains',
          phys: 'the drive to start, to lead, and to arrive first',
          soul: 'the foundation of the self',
        },
      },
      {
        text: 'In a life this shows up as initiative. A 1 begins things other people hesitate over. The tradition is honest about the cost of that. Self-expression does not always come easily, and putting inner feelings into words can take real practice.',
        emphasis: {
          mind: 'putting inner feelings into words',
          phys: 'A 1 begins things other people hesitate over',
          soul: 'Self-expression does not always come easily',
        },
      },
      {
        text: 'The hard edge is the ego. The same drive that leads can turn into going it alone when working with others would serve better. The lesson the old writers kept returning to was simple. Leading well does not require being seen to lead.',
        emphasis: {
          mind: 'Leading well does not require being seen to lead',
          phys: 'going it alone when working with others would serve better',
          soul: 'The hard edge is the ego',
        },
      },
    ],
  },
  2: {
    opener: 'Life Path 2 is the number of sensitivity.',
    paragraphs: [
      {
        text: 'The 2 opens the Soul plane in the old charts. It is the gateway to intuition and the pull toward partnership, the sense that reads a room before anyone speaks.',
        emphasis: {
          mind: 'It is the gateway to intuition',
          phys: 'the pull toward partnership',
          soul: 'the sense that reads a room before anyone speaks',
        },
      },
      {
        text: 'People who carry a 2 tend to get an immediate, accurate read on others. The tradition treats this as a strength, not a weakness. The difficulty is trusting it. An intuition that arrives without evidence is easy to talk yourself out of.',
        emphasis: {
          mind: 'An intuition that arrives without evidence',
          phys: 'get an immediate, accurate read on others',
          soul: 'The difficulty is trusting it',
        },
      },
      {
        text: 'The shadow is absorbency. The same openness that lets a 2 feel a room can leave it carrying weather that was never its own. The old writers were clear that recovery time is not a luxury here. It is maintenance.',
        emphasis: {
          mind: 'recovery time is not a luxury here',
          phys: 'carrying weather that was never its own',
          soul: 'The shadow is absorbency',
        },
      },
    ],
  },
  3: {
    opener: 'Life Path 3 is the number of expression.',
    paragraphs: [
      {
        text: 'The 3 opens the Mind plane. The old numerologists called it the gateway to the conscious mind, the seat of memory and imagination, the number that turns what is felt into what can be said.',
        emphasis: {
          mind: 'the seat of memory and imagination',
          phys: 'turns what is felt into what can be said',
          soul: 'the gateway to the conscious mind',
        },
      },
      {
        text: 'A 3 makes meaning by putting the inner world out into the open, in words or colour or play. The tradition says it needs that outlet the way lungs need air. Without one, the mind runs unsupervised and tends toward overthinking.',
        emphasis: {
          mind: 'the mind runs unsupervised and tends toward overthinking',
          phys: 'putting the inner world out into the open, in words or colour or play',
          soul: 'it needs that outlet the way lungs need air',
        },
      },
      {
        text: 'The difficulty is scatter. So many interests, so little that gets finished. And expression can slide into performance, a brightness that entertains while the real feeling stays hidden behind it.',
        emphasis: {
          mind: 'So many interests, so little that gets finished',
          phys: 'a brightness that entertains',
          soul: 'the real feeling stays hidden behind it',
        },
      },
    ],
  },
  4: {
    opener: 'Life Path 4 is the number of foundation.',
    paragraphs: [
      {
        text: 'The old charts put the 4 at the centre of the Physical plane and drew it as a square, the shape everything practical is built on. It is the number of structure, the discipline that turns effort into something that lasts.',
        emphasis: {
          mind: 'drew it as a square, the shape everything practical is built on',
          phys: 'the discipline that turns effort into something that lasts',
          soul: 'the number of structure',
        },
      },
      {
        text: 'A 4 is reliable in a way that gets noticed slowly. It prefers practice to theory and finishes what other people abandon. The tradition warns that too much weight on the material can crowd out the inner life, so the mental and the spiritual go untended.',
        emphasis: {
          mind: 'too much weight on the material can crowd out the inner life',
          phys: 'finishes what other people abandon',
          soul: 'the mental and the spiritual go untended',
        },
      },
      {
        text: 'The shadow is rigidity. Structure that starts as a frame can harden into a wall, load-bearing and unwilling to let the builder through. The old writers put it gently. A 4 learns to leave a door in the structure for itself.',
        emphasis: {
          mind: 'Structure that starts as a frame can harden into a wall',
          phys: 'leave a door in the structure for itself',
          soul: 'The shadow is rigidity',
        },
      },
    ],
  },
  5: {
    opener: 'Life Path 5 is the number of freedom and change.',
    paragraphs: [
      {
        text: 'It sits at the exact centre of the chart, the only number that touches every other one. A 5 is connected to everything and tied to nothing, and the old numerologists read the whole personality out of that single fact.',
        emphasis: {
          mind: 'the only number that touches every other one',
          phys: 'connected to everything and tied to nothing',
          soul: 'read the whole personality out of that single fact',
        },
      },
      {
        text: 'In a life it reads as a need for variety and firsthand experience. New places, new work, a low tolerance for the same day twice. The lesson the tradition kept returning to was that freedom is not the absence of commitment. It is the presence of real choice.',
        emphasis: {
          mind: 'freedom is not the absence of commitment',
          phys: 'a low tolerance for the same day twice',
          soul: 'the presence of real choice',
        },
      },
      {
        text: 'Used carelessly, the same energy scatters. The old writers were blunt about it. Years can pass before a 5 looks back and sees how little got finished, despite every advantage of talent and opportunity.',
        emphasis: {
          mind: 'sees how little got finished',
          phys: 'the same energy scatters',
          soul: 'despite every advantage of talent and opportunity',
        },
      },
    ],
  },
  6: {
    opener: 'Life Path 6 is the number of care.',
    paragraphs: [
      {
        text: 'The 6 sits at the centre of the Mind plane, where the old charts placed creativity. Pointed one way it builds and imagines. Pointed the other way, the same engine becomes worry. Anxiety and creativity, in this tradition, are the same intense focus aimed differently.',
        emphasis: {
          mind: 'the same engine becomes worry',
          phys: 'Pointed one way it builds and imagines',
          soul: 'Anxiety and creativity, in this tradition, are the same intense focus',
        },
      },
      {
        text: 'A 6 is pulled toward home, family, and the people nearby. The tradition calls it the number of responsibility, and it means the word literally. The trouble is that care given from an empty tank looks like devotion but works like depletion.',
        emphasis: {
          mind: 'care given from an empty tank looks like devotion but works like depletion',
          phys: 'pulled toward home, family, and the people nearby',
          soul: 'the number of responsibility',
        },
      },
      {
        text: 'The shadow is martyrdom. The same eye that notices what people need can start inventing need, and care can quietly become control wearing a kind face. The old writers said a 6 learns to build a circle of care that includes itself.',
        emphasis: {
          mind: 'The same eye that notices what people need can start inventing need',
          phys: 'build a circle of care that includes itself',
          soul: 'The shadow is martyrdom',
        },
      },
    ],
  },
  7: {
    opener: 'Life Path 7 is the number of depth.',
    paragraphs: [
      {
        text: 'The old numerologists called it the temple, the body and its seven centres, and they meant something specific. This is the number that learns the hard way. Its lessons arrive through living, not through reading, and often through loss.',
        emphasis: {
          mind: 'they meant something specific',
          phys: 'Its lessons arrive through living, not through reading',
          soul: 'the number that learns the hard way',
        },
      },
      {
        text: 'A 7 processes everything through a filter first. That is where the depth comes from, and also where the distance does. The tradition treats its understanding as earned rather than studied, the kind of knowing that only comes from having been through something.',
        emphasis: {
          mind: 'processes everything through a filter first',
          phys: 'the kind of knowing that only comes from having been through something',
          soul: 'its understanding as earned rather than studied',
        },
      },
      {
        text: 'The old charts noticed something specific about the isolated 7. When it sits cut off from the rest, the same lessons repeat until they land. The difficulty is that the inner world can close over, and the thread back to other people needs tending on purpose.',
        emphasis: {
          mind: 'the same lessons repeat until they land',
          phys: 'the thread back to other people needs tending on purpose',
          soul: 'the inner world can close over',
        },
      },
    ],
  },
  8: {
    opener: 'Life Path 8 is the number of authority.',
    paragraphs: [
      {
        text: 'The old charts placed the 8 at the active end of the Soul plane and called it wisdom expressed through action. It is where feeling turns into results, the mechanism that gets an inner sense of what is right out into the actual world.',
        emphasis: {
          mind: 'wisdom expressed through action',
          phys: 'the mechanism that gets an inner sense of what is right out into the actual world',
          soul: 'where feeling turns into results',
        },
      },
      {
        text: 'An 8 grasps how systems, money, and power actually move. The tradition reads it as executive vision, the confidence to take charge and produce at scale. Small tasks tend to frustrate it. It needs a domain large enough to work in.',
        emphasis: {
          mind: 'grasps how systems, money, and power actually move',
          phys: 'the confidence to take charge and produce at scale',
          soul: 'It needs a domain large enough to work in',
        },
      },
      {
        text: 'The shadow is ambition that forgets what it is for. Drive can become its own purpose, and self-reliance can harden into unnecessary isolation. The old writers put the lesson plainly. Real authority serves something beyond itself.',
        emphasis: {
          mind: 'Real authority serves something beyond itself',
          phys: 'Drive can become its own purpose',
          soul: 'self-reliance can harden into unnecessary isolation',
        },
      },
    ],
  },
  9: {
    opener: 'Life Path 9 is the number of breadth.',
    paragraphs: [
      {
        text: 'The 9 is the last single digit, and the old numerologists read it as the number that has absorbed all the others. They called it mind in action, holding ambition, responsibility, and idealism together in one place.',
        emphasis: {
          mind: 'the number that has absorbed all the others',
          phys: 'mind in action',
          soul: 'ambition, responsibility, and idealism together in one place',
        },
      },
      {
        text: 'A 9 carries the widest view and cares past the edge of its own life. The tradition treats that scope as the gift. It also treats it as the burden, because a number that sees everything finds letting go of anything hard.',
        emphasis: {
          mind: 'a number that sees everything finds letting go of anything hard',
          phys: 'cares past the edge of its own life',
          soul: 'the widest view',
        },
      },
      {
        text: 'The difficulty is proportion. Idealism runs ahead of the practical, and caring about everything makes finishing anything difficult. The old writers said the work of a 9 is holding the wide view while acting on one real piece of it.',
        emphasis: {
          mind: 'holding the wide view while acting on one real piece of it',
          phys: 'caring about everything makes finishing anything difficult',
          soul: 'Idealism runs ahead of the practical',
        },
      },
    ],
  },
  11: {
    opener: 'Life Path 11 is a master number.',
    paragraphs: [
      {
        text: 'The old numerologists ranked the 11 as the highest spiritual number. It is a doubled 1 held at a higher octave rather than reduced to 2, and they wrote it as 11 for that reason. It runs at a different frequency.',
        emphasis: {
          mind: 'a doubled 1 held at a higher octave rather than reduced to 2',
          phys: 'they wrote it as 11 for that reason',
          soul: 'the highest spiritual number',
        },
      },
      {
        text: 'What an 11 carries is not really a talent. It is a signal that stays on. The tradition describes a steady intake of things other people miss, moods and tensions and undercurrents, arriving faster than they can be sorted.',
        emphasis: {
          mind: 'arriving faster than they can be sorted',
          phys: 'a steady intake of things other people miss',
          soul: 'a signal that stays on',
        },
      },
      {
        text: 'The cost is nervous tension. Taking in that much can overwhelm before it becomes useful. The old writers were clear that the gift is not in receiving the signal. It is in learning to translate it into something other people can use.',
        emphasis: {
          mind: 'learning to translate it into something other people can use',
          phys: 'Taking in that much can overwhelm',
          soul: 'The cost is nervous tension',
        },
      },
    ],
  },
  22: {
    opener: 'Life Path 22 is a master number.',
    paragraphs: [
      {
        text: 'The tradition calls the 22 the master builder. It is the doubled 11 set on the ground by the practical 4, vision married to the patience that makes vision hold. The old writers even noticed the mathematics, that 22 over 7 is the circle.',
        emphasis: {
          mind: '22 over 7 is the circle',
          phys: 'the patience that makes vision hold',
          soul: 'vision married to the patience',
        },
      },
      {
        text: 'A 22 tends to carry a blueprint for something that does not exist yet. The tradition reads it as the power to make the imagined real, a structure or a system meant to outlast the person who built it.',
        emphasis: {
          mind: 'a blueprint for something that does not exist yet',
          phys: 'a structure or a system meant to outlast the person who built it',
          soul: 'the power to make the imagined real',
        },
      },
      {
        text: 'The weight is the vision itself. Anything short of the full expression can feel like failure, and the 22 carries the same nervous charge as the 11 underneath its power. The old writers said the building happens one piece at a time.',
        emphasis: {
          mind: 'the same nervous charge as the 11',
          phys: 'the building happens one piece at a time',
          soul: 'Anything short of the full expression can feel like failure',
        },
      },
    ],
  },
  33: {
    opener: 'Life Path 33 is a number the tradition argues about.',
    paragraphs: [
      {
        text: 'Many modern systems read the 33 as the master teacher, care and creativity turned outward at scale. David Phillips disagreed. He held that 33 is not a true master number at all, only a powerful 6. Both positions are here, and neither is settled.',
        emphasis: {
          mind: 'He held that 33 is not a true master number at all, only a powerful 6',
          phys: 'care and creativity turned outward at scale',
          soul: 'the master teacher',
        },
      },
      {
        text: 'Whatever label you use, the pull is the same. A deep drive toward service, teaching, and tending, aimed past the immediate circle. The 6 tends the home. The 33, in the systems that recognise it, tends the community.',
        emphasis: {
          mind: 'in the systems that recognise it',
          phys: 'service, teaching, and tending',
          soul: 'A deep drive toward service',
        },
      },
      {
        text: 'The shadow is the same one the 6 carries, amplified. Self-sacrifice, idealism, the pressure of a vocation that feels larger than the self. The lesson does not change. Devotion sustains itself only when it includes the person giving it.',
        emphasis: {
          mind: 'The shadow is the same one the 6 carries, amplified',
          phys: 'the pressure of a vocation that feels larger than the self',
          soul: 'Devotion sustains itself only when it includes the person giving it',
        },
      },
    ],
  },
};
