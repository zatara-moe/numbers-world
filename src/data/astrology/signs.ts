/**
 * signs.ts: the twelve signs, read through two traditions.
 *
 * FIREWALL NOTE. Astrology only. Nothing here may mention numerology terms,
 * and no numerology file may import this. See validate-astrology-firewall.mjs.
 *
 * WESTERN lens: Steven Forrest, The Inner Sky (1984). Element, mode and
 * archetypes are his; "learning", "brings" and "stuck" paraphrase his three
 * parts for each sign (endpoint and strategy, resources, shadow) in the site's
 * voice. His past-lives framing is left out.
 *
 * VEDIC lens: Parashara, Brihat Parashara Hora Shastra, trans. R. Santhanam,
 * chapter 4. Lord, movable/fixed/dual, day or night strength, the body region
 * on the "time person" (Kalapurusha, Aries at the head to Pisces at the feet),
 * and each sign's picture. Caste, skin color and health lines are left out.
 *
 * Descriptive only: no future-tense claims, no forecasts. oneLine fields avoid second person.
 */
import type { SignKey } from '../../lib/astrology/sky';

export interface SignReading {
  key: SignKey;
  name: string;
  symbol: string;
  western: {
    element: 'Fire' | 'Earth' | 'Air' | 'Water';
    mode: 'Cardinal' | 'Fixed' | 'Mutable';
    archetypes: string[];
    oneLine: string;
    learning: string;
    brings: string;
    stuck: string;
  };
  vedic: {
    sanskrit: string;
    lord: string;
    motion: 'movable' | 'fixed' | 'dual';
    strong: 'day' | 'night';
    body: string;
    picture: string;
    /** Parashara on the Sun in this sign, one short line for cards. */
    sunShort: string;
    /** Parashara on the Sun in this sign: dignity, the sign lord's cabinet role and friendship. */
    sunHere: string;
  };
  question: string;
}

export const SIGNS: SignReading[] = [
  {
    key: 'aries', name: 'Aries', symbol: 'The Ram',
    western: {
      element: 'Fire', mode: 'Cardinal',
      archetypes: ['The Warrior', 'The Pioneer', 'The Daredevil', 'The Survivor'],
      oneLine: 'A sign about courage: choosing to act while still afraid.',
      learning: 'Aries is learning courage. Not the absence of fear, but acting while your knees still shake. Forrest pictures a climber halfway up a rock face: frightened, and climbing anyway. Everyone has a different mountain. For one person it is learning to swim. For another, it is finally speaking up to a hard boss.',
      brings: 'It comes with the fire already lit: honesty, directness, enthusiasm, and a dislike of being told what to do. When a real crisis hits, Aries often turns cool and clear while everyone else panics.',
      stuck: 'A warrior with no worthy fight goes looking for one. When Aries steps around the real challenge, the fire spills into small arguments and touchy days that leave everyone tired.',
    },
    vedic: {
      sanskrit: 'Mesha', lord: 'Mars', motion: 'movable', strong: 'night', body: 'the head',
      picture: 'Parashara pictures Aries as a four-footed creature of the hills, a sign that stands for courage.',
      sunShort: 'Where Parashara says the Sun shines strongest.',
      sunHere: 'Parashara calls the Sun a king. Aries is where the king is strongest, the sign of the Sun\'s exaltation, with its peak at 10 degrees. The sign\'s ruler, Mars, is the king\'s army chief and a friend.',
    },
    question: 'What would you do this year if you were a little braver?',
  },
  {
    key: 'taurus', name: 'Taurus', symbol: 'The Bull',
    western: {
      element: 'Earth', mode: 'Fixed',
      archetypes: ['The Earth Spirit', 'The Musician', 'The Silent One'],
      oneLine: 'A sign about serenity: finding a quiet that does not depend on things.',
      learning: 'Taurus is learning peace. Picture a warm rock on a hillside in spring, and an hour spent there not thinking, just being. Forrest calls the goal serenity: being deep and still simple. Nature, quiet, and music are the Bull\'s best teachers.',
      brings: 'It comes with a dislike of drama and a trust in simple things: steady work, good food, the people who stay. Under the calm sits a strong, patient will.',
      stuck: 'Peace can slide into just staying safe. Taurus can gather comfort and security until life goes still, then dig in its heels when change knocks on the door.',
    },
    vedic: {
      sanskrit: 'Vrishabha', lord: 'Venus', motion: 'fixed', strong: 'night', body: 'the face',
      picture: 'Parashara pictures Taurus as a long, four-footed sign of villages and trade, at home in the earth.',
      sunShort: 'A guest of Venus, an uneasy match.',
      sunHere: 'The king is a guest in the house of Venus, one of the two ministers. Parashara lists Venus as unfriendly to the Sun, so the Sun works here on someone else\'s terms: steady, patient, and slow to show itself.',
    },
    question: 'Where does your life feel peaceful, and where does it only feel safe?',
  },
  {
    key: 'gemini', name: 'Gemini', symbol: 'The Twins',
    western: {
      element: 'Air', mode: 'Mutable',
      archetypes: ['The Witness', 'The Teacher', 'The Storyteller', 'The Journalist'],
      oneLine: 'A sign about perception: taking in the world before deciding what it means.',
      learning: 'Gemini is learning to see. Not to have the answer, but to notice everything: faces, facts, stories, the odd detail nobody else caught. Forrest calls it the witness. Being confused is fine here. It only means the world is ahead of the explanation.',
      brings: 'It comes with curiosity, a quick mind, and energy that runs on very little sleep. Gemini asks the question, and the best of it actually listens to the answer.',
      stuck: 'A quick mind can talk its way around anything, even the truth. When it never slows down, the buzz turns into nerves, busyness, and burnout.',
    },
    vedic: {
      sanskrit: 'Mithuna', lord: 'Mercury', motion: 'dual', strong: 'night', body: 'the arms',
      picture: 'Parashara pictures Gemini as a man and a woman together, one holding a mace and one a lute.',
      sunShort: 'A guest of Mercury, the prince.',
      sunHere: 'The king stays with the prince, Mercury. Parashara counts the two as neutral: no friendship and no friction. The Sun\'s light here moves through talk, learning, and trade, Mercury\'s own ground.',
    },
    question: 'What have you noticed lately that you have not had time to think about?',
  },
  {
    key: 'cancer', name: 'Cancer', symbol: 'The Crab',
    western: {
      element: 'Water', mode: 'Cardinal',
      archetypes: ['The Mother', 'The Healer', 'The Invisible One'],
      oneLine: 'A sign about feeling: staying open to life while knowing when to protect the heart.',
      learning: 'Cancer is learning to feel all of it, and to love life anyway. Forrest compares it to a deep-sea diving vessel. It needs a strong shell to survive and windows to see out. Cancer\'s work is to build both.',
      brings: 'It comes with a rich inner world, a strong imagination, and a gift for caring. People who are hurting seem to find Cancer, and they leave feeling safer.',
      stuck: 'Caring for others can turn into a hiding place. When Cancer is always the helper, its own needs disappear from view, and closeness quietly turns into loneliness.',
    },
    vedic: {
      sanskrit: 'Karka', lord: 'the Moon', motion: 'movable', strong: 'night', body: 'the heart',
      picture: 'Parashara pictures Cancer as a many-legged creature of forests and water, gentle in nature.',
      sunShort: 'A guest of the Moon, a friend.',
      sunHere: 'The king stays with the Moon, the other royal planet and a friend. In Parashara\'s picture, the Sun and Moon are the two rulers of the sky, so here light and feeling sit together.',
    },
    question: 'Who takes care of you, and do you let them?',
  },
  {
    key: 'leo', name: 'Leo', symbol: 'The Lion',
    western: {
      element: 'Fire', mode: 'Fixed',
      archetypes: ['The King or Queen', 'The Performer', 'The Child', 'The Clown'],
      oneLine: 'A sign about expression: letting the inner life show on the outside.',
      learning: 'Leo is learning to show what is inside. Joy, ideas, love, a song: whatever is in there, Leo\'s work is to let it out where people can see it. Forrest says the aim is to say yes to life, out loud.',
      brings: 'It comes with warmth, a sense of play, and a natural gift for bringing a room together. Leo knows how to be happy right now, today.',
      stuck: 'Leo needs to be seen, and can try too hard to be. Asking for love through a big performance can come across as pride, which is the opposite of what Leo means.',
    },
    vedic: {
      sanskrit: 'Simha', lord: 'the Sun', motion: 'fixed', strong: 'day', body: 'the stomach',
      picture: 'Parashara pictures Leo as a large, royal, four-footed sign of the forests.',
      sunShort: 'At home: the Sun\'s own sign.',
      sunHere: 'The king is at home. Leo is the Sun\'s own sign, and Parashara calls its first 20 degrees the Sun\'s root triangle (moolatrikona), a place of steady, natural strength.',
    },
    question: 'What part of you have you been keeping offstage?',
  },
  {
    key: 'virgo', name: 'Virgo', symbol: 'The Maiden',
    western: {
      element: 'Earth', mode: 'Mutable',
      archetypes: ['The Servant', 'The Martyr', 'The Perfectionist', 'The Analyst'],
      oneLine: 'A sign about growth: seeing clearly, then improving with kindness.',
      learning: 'Virgo is learning to grow. It holds two pictures at once: who it could be, and who it really is today. The gap between them is its engine. Forrest adds a second half: being of real use to other people.',
      brings: 'It comes with a clear eye, honest self-review, skill at careful work, and a true wish to help. Ask Virgo to help you move on a Saturday, and it shows up early.',
      stuck: 'The same clear eye can turn harsh. Virgo can pick itself apart, settle for too little, or get lost in small worries. Its growth only works when it is paired with self-kindness.',
    },
    vedic: {
      sanskrit: 'Kanya', lord: 'Mercury', motion: 'dual', strong: 'day', body: 'the hips',
      picture: 'Parashara pictures Virgo as a figure holding grain and fire, at home in the hills.',
      sunShort: 'A guest of Mercury, the prince.',
      sunHere: 'The king stays again with the prince, Mercury, a neutral match. In Mercury\'s earthy sign, the Sun\'s light turns toward detail, skill, and careful work.',
    },
    question: 'What would you say to a friend who held themselves to your standards?',
  },
  {
    key: 'libra', name: 'Libra', symbol: 'The Scales',
    western: {
      element: 'Air', mode: 'Cardinal',
      archetypes: ['The Lover', 'The Artist', 'The Peacemaker'],
      oneLine: 'A sign about balance: staying calm by seeing both sides, then still choosing.',
      learning: 'Libra is learning calm. Not the calm of not caring, but the calm of someone who feels everything and stays steady anyway. Forrest puts its aim simply: to calm down. Beauty helps. So does a deep breath before the tension builds.',
      brings: 'It comes with an eye for beauty and a gift for seeing both sides. Where others pick a team, Libra sees that each side holds part of the truth.',
      stuck: 'Seeing every side makes choosing hard. Libra can keep its options open so long that life waits, smiling on the outside, tense inside.',
    },
    vedic: {
      sanskrit: 'Tula', lord: 'Venus', motion: 'movable', strong: 'day', body: 'the lower belly',
      picture: 'Parashara pictures Libra as a two-footed sign of open land, facing west.',
      sunShort: 'Where Parashara says the Sun\'s light is lowest, and why that is never read alone.',
      sunHere: 'Libra is the sign Parashara calls the Sun\'s fall (debilitation), where its light is lowest, deepest at 10 degrees. The ruler, Venus, is unfriendly to the Sun. Santhanam\'s notes show that other placements in a full chart can cancel a fall (neechabhanga), so Vedic astrologers never read this on its own.',
    },
    question: 'What choice have you been leaving open, and what would it cost to make it?',
  },
  {
    key: 'scorpio', name: 'Scorpio', symbol: 'The Scorpion',
    western: {
      element: 'Water', mode: 'Fixed',
      archetypes: ['The Detective', 'The Sorcerer', 'The Hypnotist'],
      oneLine: 'A sign about depth: living honestly and letting nothing stay hidden.',
      learning: 'Scorpio is learning honesty with itself. Forrest\'s picture: live each minute as if it were the last. When time feels short, the small talk falls away and what matters gets very clear.',
      brings: 'It comes with a mind that cannot leave things buried. Scorpio feels what others push down, and sees past polite stories to what is really going on.',
      stuck: 'Digging too deep, too fast, can leave Scorpio stuck in dark moods. Refusing to look at all is worse. The feeling stays, only now it hides as worry.',
    },
    vedic: {
      sanskrit: 'Vrishchika', lord: 'Mars', motion: 'fixed', strong: 'day', body: 'the groin',
      picture: 'Parashara pictures Scorpio as a slender, many-legged creature that lives in hidden places, sharp and passionate.',
      sunShort: 'A guest of Mars, a friend.',
      sunHere: 'The king stays with Mars, the army chief and a friend. In Mars\'s watery sign, the Sun\'s light is focused, private, and intense.',
    },
    question: 'What do you already know that you have not said out loud?',
  },
  {
    key: 'sagittarius', name: 'Sagittarius', symbol: 'The Archer',
    western: {
      element: 'Fire', mode: 'Mutable',
      archetypes: ['The Traveler', 'The Student', 'The Philosopher'],
      oneLine: 'A sign about meaning: a lifelong search for the bigger picture.',
      learning: 'Sagittarius is learning what life means. Old astrologers gave it three roles: the traveler, the student, and the thinker. Each one widens the view a little more. Forrest points out that a trip across town to meet someone different counts too.',
      brings: 'It comes with a love of freedom, bounce-back spirit, and a deep sense that life means something. Sagittarius lives by its ideals, whatever they turn out to be.',
      stuck: 'Big trust can mean big leaps without looking. Promising too much, stretching too thin, or rushing into commitment are its usual stumbles.',
    },
    vedic: {
      sanskrit: 'Dhanu', lord: 'Jupiter', motion: 'dual', strong: 'night', body: 'the thighs',
      picture: 'Parashara pictures Sagittarius as half person and half horse, holding a bow.',
      sunShort: 'A guest of Jupiter, a friend.',
      sunHere: 'The king stays with Jupiter, a minister and a friend. Parashara\'s Jupiter is the planet of wisdom, so the Sun\'s light here leans toward teaching, faith, and the bigger picture.',
    },
    question: 'What have you learned from someone whose life looks nothing like yours?',
  },
  {
    key: 'capricorn', name: 'Capricorn', symbol: 'The Sea-Goat',
    western: {
      element: 'Earth', mode: 'Cardinal',
      archetypes: ['The Hermit', 'The Father', 'The Prime Minister'],
      oneLine: 'A sign about integrity: building a life that matches its own values.',
      learning: 'Capricorn is learning integrity: a life where the work you do and who you are become the same thing. Forrest pairs it with solitude, meaning approval that comes from inside instead of from the crowd.',
      brings: 'It comes with patience, self-discipline, and a practical mind. Capricorn can wait a long time, and keeps climbing after others stop.',
      stuck: 'Self-control turned inward can harden into coldness. Capricorn can chase status for the approval it never gives itself, and end up at the top, alone.',
    },
    vedic: {
      sanskrit: 'Makara', lord: 'Saturn', motion: 'movable', strong: 'night', body: 'the knees',
      picture: 'Parashara pictures Capricorn as a creature whose front half walks on land and whose back half swims.',
      sunShort: 'A guest of Saturn, an uneasy match.',
      sunHere: 'The king stays in the house of Saturn, the one Parashara calls the servant, and the two are unfriendly. The Sun\'s light here works slowly, through duty, effort, and time.',
    },
    question: 'If no one ever praised it, would you still choose the work you are doing?',
  },
  {
    key: 'aquarius', name: 'Aquarius', symbol: 'The Water-Bearer',
    western: {
      element: 'Air', mode: 'Fixed',
      archetypes: ['The Genius', 'The Revolutionary', 'The Truthsayer', 'The Scientist', 'The Exile'],
      oneLine: 'A sign about individuality: thinking freshly and standing by it.',
      learning: 'Aquarius is learning to be fully itself. Forrest calls it individuality: making your own choices even when the people around you would rather you did not.',
      brings: 'It comes with original thinking, the kind that looks at an old problem and sees what nobody else saw, and the stubbornness to stand by it.',
      stuck: 'Rebellion can shrink into quirks, small ways of being different that leave the big choices untouched. Underneath, Aquarius can feel like an outsider in its own life.',
    },
    vedic: {
      sanskrit: 'Kumbha', lord: 'Saturn', motion: 'fixed', strong: 'day', body: 'the ankles',
      picture: 'Parashara pictures Aquarius as a man holding a pot.',
      sunShort: 'A guest of Saturn, an uneasy match.',
      sunHere: 'The king is again in Saturn\'s house, an unfriendly match. In this airy sign, the Sun\'s light turns toward groups and patient, steady work for others.',
    },
    question: 'Where are you living by someone else\'s idea of normal?',
  },
  {
    key: 'pisces', name: 'Pisces', symbol: 'The Fishes',
    western: {
      element: 'Water', mode: 'Mutable',
      archetypes: ['The Mystic', 'The Dreamer', 'The Poet', 'The Face-Dancer'],
      oneLine: 'A sign about awareness: noticing the mind that notices everything.',
      learning: 'Pisces is learning that the mind shapes how we meet everything. Forrest points to quiet attention as its natural practice: sitting still and noticing the mind itself. Making art does the same work.',
      brings: 'It comes with imagination, gentleness, and an easy way of feeling what others feel. Pisces has a rich inner world it can always return to.',
      stuck: 'A sensitive mind can feel flooded. Pisces may drift, or reach for whatever numbs the noise, too much screen, sleep, or busyness, instead of rest that actually restores.',
    },
    vedic: {
      sanskrit: 'Meena', lord: 'Jupiter', motion: 'dual', strong: 'night', body: 'the feet',
      picture: 'Parashara pictures Pisces as a pair of fish, each with its head at the other\'s tail.',
      sunShort: 'A guest of Jupiter, a friend.',
      sunHere: 'The king stays with Jupiter, a friend, in Jupiter\'s watery sign. The Sun\'s light here turns inward, toward devotion and imagination.',
    },
    question: 'Where in your day do you get real quiet, not just escape?',
  },
];

export const SIGN_BY_KEY: Record<SignKey, SignReading> = Object.fromEntries(SIGNS.map((s) => [s.key, s])) as Record<SignKey, SignReading>;

export const MOTION_WORD = { movable: 'Movable', fixed: 'Fixed', dual: 'Dual' } as const;

/**
 * Plain meanings for the Western terms, from Forrest's chapter on elements and
 * modes. The three modes are the same split Parashara calls movable, fixed, dual.
 */
export const ELEMENT_MEANING = {
  Fire: 'action and will',
  Earth: 'patience and practical form',
  Air: 'noticing and connecting',
  Water: 'feeling and care',
} as const;

export const MODE_MEANING = {
  Cardinal: 'starts things',
  Fixed: 'holds things steady',
  Mutable: 'adapts and changes shape',
} as const;

export const MOTION_MEANING = {
  movable: 'starts things',
  fixed: 'holds things steady',
  dual: 'moves between two states',
} as const;
