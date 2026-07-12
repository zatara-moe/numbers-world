/**
 * angel-numbers.ts — the sequence readings.
 *
 * Register: the numerology-teacher voice. Answer-first (a short title that lands
 * in a few words), a structural read grounded in the digit AND its reduced root,
 * then the mirror question. Moment-readings ("what season am I in"), not
 * birth-number personality readings.
 *
 * The reduced-root slot is STANDARD on every page for consistency, but its
 * content adapts: a tension when the root opens a new layer (1111 -> 4), a
 * naming of saturation when the root just echoes the surface (999 -> 9).
 *
 * Sources: the single-digit meanings are the site's Pythagorean base (Phillips)
 * blended with the guidance-card life-season framing (Buchanan, themes only,
 * fully reworded). No fatalism, no prophecy. Descriptive, mirror-not-oracle.
 *
 * Voice: humanised, no em dashes, short sentences, contractions where natural.
 */

export interface AngelNumber {
  /** The sequence as a string, e.g. "1111". */
  seq: string;
  /** The surface digit that repeats (0 for 000, omitted for mixed sequences). */
  digit?: number;
  /** The reduced root, or null for 000 (nothing to reduce). */
  root: number | null;
  /** The reduction shown as a trace, e.g. "1+1+1+1 = 4". Empty for 000. */
  rootTrace: string;
  /** The 2-4 word answer-first title, e.g. "The threshold number". */
  title: string;
  /** SEO. */
  seoTitle: string;
  seoDescription: string;
  /** The direct answer, one line. */
  answer: string;
  /** The structural read: the digit, then the root layer (tension or saturation). */
  structure: string;
  /** The season this sequence tends to mark. */
  season: string;
  /** The mirror question, direct but never predictive. */
  question: string;
  /** Optional life-area reads. Present on deepened pages; absent ones simply
   *  don't render the section. Lets pages be enriched incrementally. */
  inLove?: string;
  inWork?: string;
  inMoney?: string;
}

export const ANGEL_NUMBERS: Record<string, AngelNumber> = {
  '000': {
    seq: '000',
    digit: 0,
    root: null,
    rootTrace: '',
    title: 'The open circle',
    seoTitle: '000 Meaning: The Open Circle',
    seoDescription:
      'What 000 means: potential before form, the space just before a beginning. Read as a reflective pattern, with the numerology explained and sourced.',
    answer: '000 is about potential that has not taken shape yet.',
    structure:
      'Zero is the only symbol in numerology that is not really a number. It is the circle, wholeness, and the empty space that holds everything before anything specific begins. Three of them is that openness at its fullest: a page not just blank but waiting.',
    season:
      'People tend to notice 000 in the pause between chapters. Something has ended, or cleared, and the next thing has not arrived. It can feel like drifting. Read differently, it is the rare moment when nothing is fixed and everything is still possible.',
    question:
      'If 000 keeps finding you: what would you begin if you truly believed the slate was clean? The emptiness is not a lack. It is room.',
  },
  '111': {
    seq: '111',
    digit: 1,
    root: 3,
    rootTrace: '1+1+1 = 3',
    title: 'The spark',
    seoTitle: '111 Meaning: The Spark',
    seoDescription:
      'What 111 means: a new idea catching, the first flicker of a beginning. Read as a reflective pattern, with the numerology explained and sourced.',
    answer: '111 is about an idea or a beginning catching light.',
    structure:
      'The 1 is pure beginning, the will to start. Three of them is that impulse gathering. And 111 reduces to 3, the number of expression and creativity, so the beginning here is not just a plan. It wants to be made, spoken, put into the world. A spark looking for a form.',
    season:
      'This sequence tends to show up when a new thought has taken hold and will not let go. Not the whole road yet, just the first clear flicker of one. The tradition reads it as a prompt to pay attention to what you have been thinking about, because thought is where this kind of beginning starts.',
    question:
      'If 111 keeps finding you: what idea have you been circling that is asking to be acted on rather than just held?',
  },
  '222': {
    seq: '222',
    digit: 2,
    root: 6,
    rootTrace: '2+2+2 = 6',
    title: 'The quiet alignment',
    seoTitle: '222 Meaning: The Quiet Alignment',
    seoDescription:
      'What 222 means: patience, partnership, and things quietly coming into balance. Read as a reflective pattern, with the numerology explained and sourced.',
    answer: '222 is about things quietly coming into balance.',
    structure:
      'The 2 is connection, sensitivity, and the patience to let things settle. Three of them is that steadiness deepened. And 222 reduces to 6, the number of love, home, and care, so the small daily act of relating is building toward something warmer. Balance that is becoming devotion.',
    season:
      'People often notice 222 in the middle of something, not the start. A relationship, a project, a plan that is still finding its footing. The tradition reads it as reassurance to keep tending it patiently rather than forcing it, because the pieces are aligning at their own pace.',
    question:
      'If 222 keeps finding you: where are you being asked to trust the process and let something settle instead of pushing it?',
  },
  '333': {
    seq: '333',
    digit: 3,
    root: 9,
    rootTrace: '3+3+3 = 9',
    title: 'The full voice',
    seoTitle: '333 Meaning: The Full Voice',
    seoDescription:
      'What 333 means: creativity, expression, and a sense of it reaching toward something larger. Read as a reflective pattern, sourced and explained.',
    answer: '333 is about creativity reaching for meaning.',
    structure:
      'The 3 is expression, imagination, the joy of making. Three of them is that at full voice. And 333 reduces to 9, the number of completion and the wider world, so the creativity here is not just for its own sake. It is maturing into something you give away, something that means more than fun.',
    season:
      'This sequence tends to arrive in creative, expressive, or communicative stretches, when there is a lot to say or make. The tradition reads it as encouragement to use the voice, but the reduction adds a note: the expression is looking for purpose, not just an audience.',
    question:
      'If 333 keeps finding you: what do you have to express right now, and who is it really for?',
  },
  '444': {
    seq: '444',
    digit: 4,
    root: 3,
    rootTrace: '4+4+4 = 12, 1+2 = 3',
    title: 'The steady ground',
    seoTitle: '444 Meaning: The Steady Ground',
    seoDescription:
      'What 444 means: foundation, stability, and hard work quietly serving something creative. Read as a reflective pattern, sourced and explained.',
    answer: '444 is about foundation and steady, patient work.',
    structure:
      'The 4 is structure, discipline, the work of building something that lasts. Three of them is that solidity at its strongest. And 444 reduces through 12 to 3, expression, which is the surprise: all this foundation is quietly in service of something creative. The ground is being laid for something you will eventually make on it.',
    season:
      'People notice 444 in demanding, effortful stretches, the kind that feel more like labour than magic. The tradition reads it as reassurance that the effort is not wasted and the ground is holding. The reduction adds the why: you are building a base for something expressive, not just building for its own sake.',
    question:
      'If 444 keeps finding you: what are you working so hard to build, and do you still remember what you meant to make on it?',
  },
  '555': {
    seq: '555',
    digit: 5,
    root: 6,
    rootTrace: '5+5+5 = 15, 1+5 = 6',
    title: 'The turning',
    seoTitle: '555 Meaning: The Turning',
    seoDescription:
      'What 555 means: change, movement, and restlessness that is seeking a place to land. Read as a reflective pattern, sourced and explained.',
    answer: '555 is about change and movement.',
    structure:
      'The 5 is freedom, change, the pull toward something new. Three of them is that restlessness at full pitch. And 555 reduces through 15 to 6, the number of home and belonging, which reframes the whole thing: the change is not aimless. Underneath the movement is a search for where you actually belong.',
    season:
      'This sequence tends to show up when things are shifting, expected or not. The tradition reads it as a nudge to embrace the change rather than fear it. The reduction adds depth: the freedom you are reaching for is really looking for a place to settle, not just an exit.',
    question:
      'If 555 keeps finding you: what are you moving toward, and is it freedom you want or a truer place to land?',
    inLove:
      'In relationships, 555 tends to surface when something wants to move. That can be a relationship deepening into a new phase, or the honest recognition that you have outgrown where you are. The reduction to 6, the number of home and belonging, is the useful part: the restlessness is not really about escape. It is about wanting a connection that feels like somewhere you belong rather than somewhere you are passing through. The question is less "should I go" and more "what would make this feel like home."',
    inWork:
      'At work, 555 often shows up around a change you can feel coming before it arrives: a role you have grown past, a direction that has stopped fitting, an itch to try something new. Read honestly, it is not a sign to quit on impulse. It is a prompt to notice that your sense of freedom and your sense of belonging are both asking to be met by what you do. The steadiest version of this change is one that moves toward a place you actually want to be, not just away from where you are.',
    inMoney:
      'With money, 555 tends to mark a moment of flux: income shifting, a financial decision in motion, the pull to spend your way toward a different life. The 5 loves movement and the 6 wants security, and the honest read holds both. Change here is not the enemy, but change made only to feel free tends to unsettle the belonging the 6 is really after. The question underneath is whether a money decision is buying you freedom or buying you a place to stand.',
  },
  '666': {
    seq: '666',
    digit: 6,
    root: 9,
    rootTrace: '6+6+6 = 18, 1+8 = 9',
    title: 'The wider care',
    seoTitle: '666 Meaning: The Wider Care (and why it is not what you think)',
    seoDescription:
      'What 666 really means in numerology: care, responsibility, and love widening outward. The honest reading, free of the fear, sourced and explained.',
    answer: '666 is about care and responsibility, not fear.',
    structure:
      'Set the superstition aside, because numerology does not read 666 as evil. The 6 is love, home, and responsibility. Three of them is care at its fullest. And 666 reduces through 18 to 9, the number of completion and the wider world, so the care here is widening: from the household outward, from the people nearest you toward something larger.',
    season:
      'People often notice 666 when the weight of responsibility is heavy, when they are carrying a lot for others. The tradition, read honestly, treats it not as a warning but as a check: care is a strength, and it depletes if it never widens or rests. The reduction points the care outward and asks it to include the carer.',
    question:
      'If 666 keeps finding you: where is your care needed most right now, and are you included in the circle you are tending?',
  },
  '777': {
    seq: '777',
    digit: 7,
    root: 3,
    rootTrace: '7+7+7 = 21, 2+1 = 3',
    title: 'The inward turn',
    seoTitle: '777 Meaning: The Inward Turn',
    seoDescription:
      'What 777 means: reflection, inner work, and a private search that wants to be shared. Read as a reflective pattern, sourced and explained.',
    answer: '777 is about reflection and inner work.',
    structure:
      'The 7 is the seeker, the one who learns by going inward and by living things directly. Three of them is that depth at its most concentrated. And 777 reduces through 21 to 3, expression, which is the turn: the private search is not meant to stay private. What you find in the quiet is asking, eventually, to be shared.',
    season:
      'This sequence tends to arrive in reflective, searching stretches, when the pull is toward solitude and questions rather than action. The tradition reads it as permission to go inward and trust that. The reduction adds the arc: the inner work is gathering something you will one day give voice to.',
    question:
      'If 777 keeps finding you: what are you working out on the inside, and what would it mean to eventually say it out loud?',
  },
  '888': {
    seq: '888',
    digit: 8,
    root: 6,
    rootTrace: '8+8+8 = 24, 2+4 = 6',
    title: 'The grounded power',
    seoTitle: '888 Meaning: The Grounded Power',
    seoDescription:
      'What 888 means: capability, momentum, and worldly effort in service of the people you love. Read as a reflective pattern, sourced and explained.',
    answer: '888 is about capability and momentum.',
    structure:
      'The 8 is power, drive, and mastery of the material world. Three of them is that force at full strength. And 888 reduces through 24 to 6, the number of love and home, which grounds it: the achievement is not the point on its own. It is in service of the people and the life you are building it for.',
    season:
      'People notice 888 in stretches of drive and capability, when things are moving and effort is paying off. The tradition reads it as affirmation of that momentum. The reduction keeps it honest: power that forgets what it is for goes hollow, and this sequence points it back toward the people who make it matter.',
    question:
      'If 888 keeps finding you: what are you building all this momentum for, and does the life it serves still have room for you in it?',
  },
  '999': {
    seq: '999',
    digit: 9,
    root: 9,
    rootTrace: '9+9+9 = 27, 2+7 = 9',
    title: 'The closing chapter',
    seoTitle: '999 Meaning: The Closing Chapter',
    seoDescription:
      'What 999 means: completion, endings, and the clearing that comes before what is next. Read as a reflective pattern, sourced and explained.',
    answer: '999 is about completion and endings.',
    structure:
      'The 9 is the last single digit, the number of completion, wisdom, and letting go. Three of them is completion at its most saturated. And here the reduction folds back on itself: 999 reduces through 27 to 9 again. There is no second energy underneath this one. It is 9 all the way down, an ending that is fully an ending, asking to be honoured rather than rushed past.',
    season:
      'This sequence tends to show up as something genuinely closes, a chapter, a role, a version of yourself you have outgrown. The tradition reads it not as loss but as clearing, the necessary ending that makes room. The saturation is the point: this is not a partial goodbye.',
    question:
      'If 999 keeps finding you: what has actually run its course, and what would it take to let it end cleanly rather than holding on?',
  },
  '1111': {
    seq: '1111',
    digit: 1,
    root: 4,
    rootTrace: '1+1+1+1 = 4',
    title: 'The threshold',
    seoTitle: '1111 Meaning: The Threshold',
    seoDescription:
      'What 1111 means: a strong new beginning that already wants to become something solid. Read as a reflective pattern, sourced and explained.',
    answer: '1111 is about a beginning strong enough to build on.',
    structure:
      'The 1 is pure beginning, the will to start, and four of them is that force at full volume. But add them up and they become 4, the number of foundation and patient work. That is the real signature of 1111: a beginning that already wants to become something solid. Not just a fresh start, but a fresh start asking what you will build with it.',
    season:
      'People tend to notice 1111 when they are standing at a threshold, a decision half made, a change they can feel coming but have not stepped into. The tradition reads it as a wake-up call toward that beginning. The reduction adds the weight: this is not a whim, it is a start that means to last.',
    question:
      'If 1111 keeps finding you: what beginning do you already know is yours to make, and what is keeping you on this side of the door?',
  },

  // --- Mixed sequences (offline-authored, verified) ---
  '1010': {
    seq: '1010',
    root: 2,
    rootTrace: '1+0+1+0 = 2',
    title: 'The start and the space',
    seoTitle: '1010 Meaning: The Start and the Space',
    seoDescription: 'What 1010 means: a beginning alternating with open space, and the patience underneath it, read as a reflective pattern.',
    answer: '1010 is about a beginning that keeps opening onto empty space, and what you do with the pause.',
    structure: '1010 alternates a digit with zero: impulse, then open air, impulse, then open air. The 1 is the will to start, and the 0 is potential before form, the space where nothing has been decided yet. It reduces to 2, the number of patience and connection, which is the quiet layer under all that starting. The pattern suggests the beginning isn\'t only yours to force; something or someone else has a part in the timing.',
    season: 'The old numerologists read the zero as a threshold, and people tend to notice 1010 in seasons that feel half-begun: the idea is real but the ground hasn\'t formed under it. It often reads as the stretch where you\'ve committed inwardly and the outer shape hasn\'t caught up. The root 2 hints that this phase is less about pushing and more about listening.',
    question: 'If 1010 keeps finding you: what have you already started on the inside, and what would it look like to let the space around it stay open a little longer instead of rushing to fill it?',
  },
  '1212': {
    seq: '1212',
    root: 6,
    rootTrace: '1+2+1+2 = 6',
    title: 'The two-step',
    seoTitle: '1212 Meaning: The Two-Step',
    seoDescription: 'What 1212 means: the pull between striking out alone and staying close to someone, read as a reflective pattern.',
    answer: '1212 is about the pull between going it alone and staying close to someone.',
    structure: '1212 alternates between the 1 and the 2, and it never settles: self, other, self, other. The 1 is the will to stand apart, the 2 is the bond that pulls you back. It reduces to 6, the number of love and home, which is what the oscillation is really circling. The back-and-forth is not indecision. It is the live question of how to be yourself inside a bond.',
    season: 'The tradition reads 1212 as a relationship number, and people tend to notice it when a bond is asking something of them. Not whether to be in it, but how much of themselves to keep while they are. It tends to show up mid-relationship, not at the start.',
    question: 'If 1212 keeps finding you: where are you being asked to stay yourself and stay close at the same time, and which one feels at risk right now?',
  },
  '1234': {
    seq: '1234',
    root: 1,
    rootTrace: '1+2+3+4 = 10, then 1',
    title: 'The staircase',
    seoTitle: '1234 Meaning: The Staircase',
    seoDescription: 'What 1234 means: steps building in order, from a start to a structure, and why it all reduces back to the beginning.',
    answer: '1234 is about things falling into order, one step preparing the next.',
    structure: '1234 is an ascending run, the only sequence here that climbs. It walks the numerology in order: the start (1), the joining (2), the expression (3), the foundation (4). Each digit sets up the one after it. Then the whole run reduces to 1, which folds the staircase back to its first step. The root doesn\'t add a new theme so much as point back: however far the sequence climbs, it is still the story of one beginning working itself out.',
    season: 'People tend to notice 1234 in seasons where life has a rare feeling of sequence, where effort is actually stacking instead of scattering. The tradition reads it as an ordering pattern, the sense that a process has found its rails. The root 1 keeps the attention on the origin: the momentum belongs to a specific start you made, and it helps to remember which one.',
    question: 'If 1234 keeps finding you: which beginning in your life is quietly turning into a sequence, and are you tending it in order or trying to skip a step?',
  },
  '1221': {
    seq: '1221',
    root: 6,
    rootTrace: '1+2+2+1 = 6',
    title: 'The mirror',
    seoTitle: '1221 Meaning: The Mirror',
    seoDescription: 'What 1221 means: a palindrome that goes out from the self into connection and comes back, with home at the root.',
    answer: '1221 is about going out toward someone and coming back changed, or not changed, and noticing which.',
    structure: '1221 is a palindrome: it reads the same both ways. The shape is a journey out and a return. You leave as a 1, a self, meet the doubled 2 at the center, the deepest point of connection, and come back to the 1 again. It reduces to 6, love and home, which names what the round trip is for. The mirror shape asks whether the self that returns is the same one that left.',
    season: 'The tradition tends to read palindromes as reflective seasons, and 1221 often marks a phase where a relationship has become a mirror: you are seeing yourself in how you connect. It reads as a mid-passage number, after the going-out and before the settling. The 6 at the root suggests the question underneath is what home means now.',
    question: 'If 1221 keeps finding you: what has closeness with someone shown you about yourself lately, and have you let yourself come all the way back with what you saw?',
  },
  '1122': {
    seq: '1122',
    root: 6,
    rootTrace: '1+1+2+2 = 6',
    title: 'The handoff',
    seoTitle: '1122 Meaning: The Handoff',
    seoDescription: 'What 1122 means: a doubled phase of self giving way to a doubled phase of connection, with care at the root.',
    answer: '1122 is about a solo chapter handing off to a shared one.',
    structure: '1122 is two paired doubles in sequence: 11, then 22. Unlike an alternating pattern, nothing oscillates here. The 1 energy has its full say first, the self and its initiative doubled, and then it yields entirely to the 2, connection and partnership doubled. It reduces to 6, love and home, which is where a handoff like that tends to land. The shape is a transition, not a tension: one mode finishing, another beginning.',
    season: 'People tend to notice 1122 at genuine turnings, when a stretch of building something alone starts to become a stretch of building it with someone. The old numerologists read doubled digits as emphasis, so this is not a light shift; both phases are underlined. The root 6 suggests the shared chapter is asking to be taken seriously as home, not as a side arrangement.',
    question: 'If 1122 keeps finding you: what part of your life is moving from mine to ours right now, and have you actually made the handoff or are you still holding both?',
  },
  '1313': {
    seq: '1313',
    root: 8,
    rootTrace: '1+3+1+3 = 8',
    title: 'The spark loop',
    seoTitle: '1313 Meaning: The Spark Loop',
    seoDescription: 'What 1313 means: a loop of starting and expressing that is quietly building real capability underneath.',
    answer: '1313 is about the loop of starting things and voicing them, and the strength that loop is quietly building.',
    structure: '1313 alternates the 1 and the 3: begin, express, begin, express. The 1 is initiative, the 3 is creativity and communication, and together they make a loop of sparks, ideas started and immediately given voice. It reduces to 8, power and capability, which is the surprise in this one. Underneath the light, playful surface, the reduction says the loop is compounding into actual strength.',
    season: 'The tradition reads 1313 as a maker\'s number, and people tend to notice it in prolific seasons: lots of starts, lots of output, energy that feels scattered but isn\'t. The root 8 reframes the scatter. What looks like restless creating often reads, from a little distance, as capability under construction. The season tends to feel lighter than it is.',
    question: 'If 1313 keeps finding you: what have all your recent starts and experiments actually taught you to do, and are you ready to own that as skill rather than calling it play?',
  },
  '1441': {
    seq: '1441',
    root: 1,
    rootTrace: '1+4+4+1 = 10, then 1',
    title: 'The framed build',
    seoTitle: '1441 Meaning: The Framed Build',
    seoDescription: 'What 1441 means: doubled foundation work held between two beginnings, and the self the structure is for.',
    answer: '1441 is about hard structural work held inside a frame of self, the building and the person it\'s for.',
    structure: '1441 is a mirror with doubled 4s at the center, wrapped by 1s. The 4 is foundation, discipline, the patient work, and doubling it puts that work at the heart of the shape. The 1s stand at both ends like a frame. It reduces to 1, and here the root mostly echoes the frame rather than opening a new layer: the sequence begins, ends, and resolves on the self. The honest reading is saturation, a structure that exists entirely in service of one person\'s beginning.',
    season: 'People tend to notice 1441 in heads-down seasons, the long middle of building something: routines, savings, a body of work, a repaired life. The tradition reads the wrapping 1s as a reminder that the grind has an author. The root repeating that theme suggests the risk of this season is forgetting whose project it is, and letting the structure become the point.',
    question: 'If 1441 keeps finding you: the thing you\'re patiently building, can you still say plainly who it\'s for and what it\'s supposed to make possible for you?',
  },
  '1717': {
    seq: '1717',
    root: 7,
    rootTrace: '1+7+1+7 = 16, then 7',
    title: 'The seeker\'s beat',
    seoTitle: '1717 Meaning: The Seeker\'s Beat',
    seoDescription: 'What 1717 means: action alternating with reflection, in a pattern whose root lands back on the inner work.',
    answer: '1717 is about the rhythm of acting and then going inward, and where the real weight of that rhythm sits.',
    structure: '1717 alternates the 1 and the 7: do, reflect, do, reflect. The 1 is initiative in the world, the 7 is the seeker\'s turn inward, depth and inner work. It reduces to 7, and this is a saturated pattern: the root repeats the surface rather than complicating it. Read honestly, that repetition is the message. The doing is real, but the reduction keeps landing on the reflection, which is where this sequence puts its weight.',
    season: 'The tradition treats 7 as the seeker\'s number, and 1717 tends to mark seasons where outward life and inner questioning are running in parallel. Things are getting done, and at the same time something underneath is being examined. The saturation suggests the examining is the primary event of the season, with the activity as its cover.',
    question: 'If 1717 keeps finding you: what question are you working on underneath your visible busyness, and what would change if you gave it the standing it apparently already has?',
  },
  '1818': {
    seq: '1818',
    root: 9,
    rootTrace: '1+8+1+8 = 18, then 9',
    title: 'The strong finish',
    seoTitle: '1818 Meaning: The Strong Finish',
    seoDescription: 'What 1818 means: initiative alternating with power, over a root of completion. Strength in service of an ending.',
    answer: '1818 is about strength and initiative that are quietly working toward a completion, not a conquest.',
    structure: '1818 alternates the 1 and the 8: the will to start and the power to carry through, beat after beat. On the surface it is the most forceful pattern here, all drive and capability. But it reduces to 9, the number of completion and the wider world, and that is a genuine tension. The reduction says the force isn\'t building an empire; it is closing a chapter well. Power in service of an ending reads very differently from power in service of more.',
    season: 'People tend to notice 1818 in seasons of real capability, when they finally have the strength or standing to act decisively. The tradition\'s root reading adds the twist: this strength often arrives near the end of a cycle, not the beginning. It tends to mark the phase where you\'re strong enough to finish something properly, and the temptation is to start something new with that strength instead.',
    question: 'If 1818 keeps finding you: what could you bring to a proper close right now, using the strength you have, and what makes starting something new feel safer than finishing?',
  },
  '1112': {
    seq: '1112',
    root: 5,
    rootTrace: '1+1+1+2 = 5',
    title: 'The turn',
    seoTitle: '1112 Meaning: The Turn',
    seoDescription: 'What 1112 means: a near-repeat that breaks, three beats of self and then a turn toward another, with change at the root.',
    answer: '1112 is about a pattern of going it alone that breaks, and the change that break lets in.',
    structure: '1112 is a near-repeat: three 1s, then a 2. The shape is insistence and interruption. The self asserts, asserts, asserts, and on the fourth beat something else answers: connection, another person, a yes to being met. It reduces to 5, the number of change, which names what the broken pattern actually is. The 2 isn\'t a small variation at the end. It is the hinge the whole sequence turns on.',
    season: 'The tradition reads near-repeats as patterns on the verge, and 1112 tends to mark the moment a long solo streak develops a crack. Often it is small at first: an offer of help accepted, a plan adjusted for someone else. The root 5 suggests the season is less about the other person and more about the change in you that letting them in requires.',
    question: 'If 1112 keeps finding you: where has your independence become a repeat rather than a choice, and what small opening toward someone else is already trying to happen?',
  },
};

/** Ordered list for the hub, in the order people search them. */
export const ANGEL_ORDER = ['111', '222', '333', '444', '555', '666', '777', '888', '999', '000', '1111', '1010', '1212', '1234', '1221', '1122', '1313', '1441', '1717', '1818', '1112'];

export function angelNumber(seq: string): AngelNumber | undefined {
  return ANGEL_NUMBERS[seq];
}
