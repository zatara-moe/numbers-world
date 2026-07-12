export type Plane = 'phys' | 'soul' | 'mind';

export interface PlaneChemistry {
  lifePath: number;        // 1-9, 11, 22, 33
  personalYear: number;    // 1-9
  lifePathPlane: Plane;
  yearPlane: Plane;
  relationship: 'reinforcement' | 'stretch';
  reading: string;
}

export const PLANE_CHEMISTRY: PlaneChemistry[] = [
  // Life Path 1 (Physical)
  {
    lifePath: 1,
    personalYear: 1,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so this is a reinforcement year. Life Path 1 is doing as identity, and a 1 year is doing as beginning. The pairing tends to read as a year of pure ignition, where starting comes easily and momentum feeds on itself. The shadow is scatter: so many launches that nothing gets past the first mile, and finishing starts to look like someone else's job."
  },
  {
    lifePath: 1,
    personalYear: 2,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 1 lives on the Physical plane, doing as identity, while a 2 year sits on the Soul plane, feeling as patience. The year tends to ask the initiator to wait, listen, and let things ripen with other people involved. The growth is attunement; the discomfort is idling, the sense that nothing is moving because you aren't the one moving it."
  },
  {
    lifePath: 1,
    personalYear: 3,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "A 1 Life Path acts first, Physical plane doing, while a 3 year emphasizes the Mind plane, thinking as expression. The pairing often reads as a year where the doer is pulled toward words, ideas, and audience rather than action alone. The stretch is learning to say it before building it; the friction is impatience with talk that hasn't yet turned into motion."
  },
  {
    lifePath: 1,
    personalYear: 4,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so this is a reinforcement year. Life Path 1 is doing as identity, the will to begin; a 4 year is doing as structure, the patient work of building. The pairing tends to read as a year where starting and building line up, where the drive to initiate finally has somewhere solid to land. The shadow is grind: so much doing that there's no room for feeling or reflection, and rest starts to feel like failure."
  },
  {
    lifePath: 1,
    personalYear: 5,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 1 runs on the Physical plane, will expressed through action, while a 5 year sits on the Soul plane, feeling as appetite and change. The year tends to loosen the grip, pulling the initiator into experience for its own sake rather than achievement. The growth is range; the discomfort is a restlessness that doesn't point anywhere in particular."
  },
  {
    lifePath: 1,
    personalYear: 6,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 1 Life Path is doing as identity, Physical plane, while a 6 year emphasizes the Mind plane turned toward home and care. The pairing often reads as a year where obligations to people take precedence over personal momentum. The stretch is thinking in terms of we; the friction is feeling slowed by responsibilities that can't be sprinted through."
  },
  {
    lifePath: 1,
    personalYear: 7,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so the year plays to type, though in an unusual key. Life Path 1 is doing as will, and a 7 year is doing as testing, lessons that arrive through practical experience and what gets stripped away. The pairing tends to read as a year where action continues but the easy wins thin out, and effort teaches more than it produces. The shadow is grinding against circumstances instead of reading them."
  },
  {
    lifePath: 1,
    personalYear: 8,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 1 acts from the Physical plane, while an 8 year emphasizes the Soul plane, feeling as composure and quiet strength. The year tends to shift the question from what can I start to what am I actually standing on. The growth is inner authority; the discomfort is that pushing harder, the 1's reflex, doesn't move this kind of material."
  },
  {
    lifePath: 1,
    personalYear: 9,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "A 1 Life Path begins things, Physical plane doing, while a 9 year sits on the Mind plane, thinking as completion and the long view. The pairing often reads as a year of endings for someone wired for starts. The stretch is letting the mind close chapters the hands would rather keep working; the friction is the itch to launch something new before the old thing has finished saying goodbye."
  },

  // Life Path 2 (Soul)
  {
    lifePath: 2,
    personalYear: 1,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 2 lives on the Soul plane, feeling as attunement, while a 1 year sits on the Physical plane, doing as beginning. The year tends to push the sensitive one to act alone, decide fast, and put self first for once. The growth is agency; the discomfort is how exposed initiative feels without someone alongside."
  },
  {
    lifePath: 2,
    personalYear: 2,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, so this is a reinforcement year. Life Path 2 is feeling as identity, and a 2 year is feeling as patience, the slow weave of connection. The pairing tends to read as a year of deepened bonds, where sensitivity is exactly the right instrument. The shadow is absorption: so much attunement to others that your own signal fades into the background."
  },
  {
    lifePath: 2,
    personalYear: 3,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 2 Life Path feels its way, Soul plane, while a 3 year emphasizes the Mind plane, thinking as expression. The year tends to ask the quiet one to speak, to give shape and audience to what usually stays interior. The growth is voice; the discomfort is visibility, the sense of being more legible than feels safe."
  },
  {
    lifePath: 2,
    personalYear: 4,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 2 runs on feeling, Soul plane, while a 4 year sits on the Physical plane, doing as structure. The pairing often reads as a year where emotional intelligence gets asked to build something concrete: routines, systems, the unglamorous scaffolding. The stretch is steadiness over sensitivity; the friction is work that doesn't care how you feel about it."
  },
  {
    lifePath: 2,
    personalYear: 5,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both on the Soul plane, this year plays to type. Life Path 2 is feeling as attunement, and a 5 year is feeling as appetite and change. The pairing tends to read as a year where emotional life gets louder and more varied: new people, new textures, quicker currents. The shadow is overwhelm, a sensitive instrument in a storm of input, mistaking stimulation for connection."
  },
  {
    lifePath: 2,
    personalYear: 6,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 2 Life Path feels first, while a 6 year emphasizes the Mind plane turned toward home and duty. The year tends to convert care from an emotion into a task list, feeling translated into responsibility. The growth is care with structure; the discomfort is that obligation can crowd out the tenderness it was meant to serve."
  },
  {
    lifePath: 2,
    personalYear: 7,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 2 lives in feeling, Soul plane, while a 7 year sits on the Physical plane, doing as testing and stripping back. The pairing often reads as a year where circumstances teach through the practical, and comfort thins. The stretch is resilience, learning what holds when softness isn't enough; the friction is a year that feels less kind than the 2 expects the world to be."
  },
  {
    lifePath: 2,
    personalYear: 8,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, a reinforcement year. Life Path 2 is feeling as connection, and an 8 year is feeling as composure and quiet strength. The pairing tends to read as a year where sensitivity matures into steadiness, and the 2 discovers it can hold weight without hardening. The shadow is containment: so much composure that no one can tell what you feel, including you."
  },
  {
    lifePath: 2,
    personalYear: 9,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 2 Life Path attunes, Soul plane, while a 9 year emphasizes the Mind plane, thinking as completion and the wide lens. The year tends to pull the personal into the universal, closing chapters and thinking past individual bonds. The growth is perspective; the discomfort is the grief of endings a feeling-first person takes personally."
  },

  // Life Path 3 (Mind)
  {
    lifePath: 3,
    personalYear: 1,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 3 lives on the Mind plane, thinking as expression, while a 1 year sits on the Physical plane, doing as beginning. The year tends to demand that ideas leave the notebook and become acts. The growth is follow-through; the discomfort is how much slower building is than imagining."
  },
  {
    lifePath: 3,
    personalYear: 2,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 3 Life Path thinks out loud, Mind plane, while a 2 year emphasizes the Soul plane, feeling as patience and partnership. The pairing often reads as a year where listening matters more than performing. The stretch is receiving instead of broadcasting; the friction is silence that the 3 keeps wanting to fill."
  },
  {
    lifePath: 3,
    personalYear: 3,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, so this is a reinforcement year. Life Path 3 is thinking as expression, and a 3 year is thinking as output and social voice. The pairing tends to read as a year of creative flow, words and ideas arriving faster than usual and finding an audience. The shadow is noise: expression without editing, charm doing the work that depth should."
  },
  {
    lifePath: 3,
    personalYear: 4,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 3 runs on ideas, Mind plane, while a 4 year sits on the Physical plane, doing as structure. The year tends to ask the expressive one to submit to routine, craft, and the discipline of finishing. The growth is a body of work instead of a pile of starts; the discomfort is the fear that structure will flatten the spark."
  },
  {
    lifePath: 3,
    personalYear: 5,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 3 Life Path expresses, Mind plane thinking, while a 5 year emphasizes the Soul plane, feeling as appetite and movement. The pairing often reads as a year of experience over articulation, living the material rather than narrating it. The stretch is letting sensation lead; the friction is a restlessness that scatters the very attention expression depends on."
  },
  {
    lifePath: 3,
    personalYear: 6,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both on the Mind plane, this year plays to type. Life Path 3 is thinking as expression, and a 6 year is thinking turned toward home and care. The pairing tends to read as a year where creativity finds domestic and relational channels, making things for people rather than at them. The shadow is over-commitment: saying yes with the mouth faster than the calendar can honor."
  },
  {
    lifePath: 3,
    personalYear: 7,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 3 lives in ideas, while a 7 year sits on the Physical plane, doing as testing and stripping back. The year tends to quiet the audience and teach through practical experience instead of applause. The growth is substance; the discomfort is a stage that has gone dark for reasons that turn out to be useful."
  },
  {
    lifePath: 3,
    personalYear: 8,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 3 Life Path performs its thinking, Mind plane, while an 8 year emphasizes the Soul plane, feeling as composure and worth. The pairing often reads as a year that weighs what the expression is for, and what it costs. The stretch is gravity, saying less and meaning more; the friction is that lightness, the 3's native register, stops being enough on its own."
  },
  {
    lifePath: 3,
    personalYear: 9,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, a reinforcement year. Life Path 3 is thinking as expression, and a 9 year is thinking as completion and the wide lens. The pairing tends to read as a year where the voice matures, personal stories opening into themes that belong to everyone. The shadow is diffusion: so many big ideas in the air that no single piece of work gets landed."
  },

  // Life Path 4 (Physical)
  {
    lifePath: 4,
    personalYear: 1,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so this is a reinforcement year. Life Path 4 is doing as structure, and a 1 year is doing as beginning. The pairing tends to read as a year where the builder gets a fresh foundation to pour, initiative arriving with a blueprint already in hand. The shadow is rigidity: planning the new thing so thoroughly that it never gets the mess a beginning needs."
  },
  {
    lifePath: 4,
    personalYear: 2,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 4 lives on the Physical plane, doing as structure, while a 2 year sits on the Soul plane, feeling as patience and partnership. The year tends to slow the work and foreground the people in it. The growth is learning that relationships are load-bearing too; the discomfort is progress you can't measure in anything finished."
  },
  {
    lifePath: 4,
    personalYear: 3,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 4 Life Path builds, while a 3 year emphasizes the Mind plane, thinking as expression and play. The pairing often reads as a year that loosens the mortar, inviting lightness, sociability, and ideas that don't have to be useful. The stretch is letting some things stay unfinished and fun; the friction is guilt about joy that doesn't produce."
  },
  {
    lifePath: 4,
    personalYear: 4,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both on the Physical plane, and both about structure, this is reinforcement at its most concentrated. Life Path 4 is doing as order, and a 4 year is doing as foundation work. The pairing tends to read as a year of real construction, effort compounding into something that will still be standing later. The shadow is tunnel: all load-bearing walls and no windows, work as the only language spoken."
  },
  {
    lifePath: 4,
    personalYear: 5,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 4 runs on the Physical plane, patient building, while a 5 year sits on the Soul plane, feeling as change and appetite. The year tends to shake the scaffolding, rerouting plans and introducing variables the 4 didn't order. The growth is flexibility; the discomfort is watching a careful schedule meet a year that refuses to keep one."
  },
  {
    lifePath: 4,
    personalYear: 6,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 4 Life Path does, Physical plane, while a 6 year emphasizes the Mind plane turned toward home and care. The pairing often reads as a year where the building instinct gets redirected toward people, household, and repair of a less material kind. The stretch is tending instead of constructing; the friction is that care doesn't stay fixed the way a well-built thing does."
  },
  {
    lifePath: 4,
    personalYear: 7,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so the year plays to type, but at a stranger angle. Life Path 4 is doing as structure, and a 7 year is doing as testing, where the practical world becomes the teacher. The pairing tends to read as a year that stress-tests what the 4 has built, showing which beams are real. The shadow is taking every failure of material as a failure of self."
  },
  {
    lifePath: 4,
    personalYear: 8,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 4 works from the Physical plane, while an 8 year emphasizes the Soul plane, feeling as composure and inner strength. The year tends to ask what all the building is in service of, worth measured from the inside. The growth is a steadier center under the work; the discomfort is that effort alone, the 4's usual answer, doesn't settle questions of meaning."
  },
  {
    lifePath: 4,
    personalYear: 9,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 4 Life Path builds to last, while a 9 year sits on the Mind plane, thinking as completion and release. The pairing often reads as a year of clearing: finishing, archiving, letting structures that served their time come down. The stretch is demolition as progress; the friction is a builder's reluctance to see anything removed."
  },

  // Life Path 5 (Soul)
  {
    lifePath: 5,
    personalYear: 1,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 5 lives on the Soul plane, feeling as appetite and movement, while a 1 year sits on the Physical plane, doing as beginning. The year tends to ask the wanderer to commit to one direction and act on it. The growth is a start with your name on it; the discomfort is that choosing one door means hearing the others close."
  },
  {
    lifePath: 5,
    personalYear: 2,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, so this is a reinforcement year. Life Path 5 is feeling as appetite, and a 2 year is feeling as patience and connection. The pairing tends to read as a year where the emotional current slows and deepens, intimacy replacing intensity. The shadow is restlessness misread as a problem with the other person rather than with the pace."
  },
  {
    lifePath: 5,
    personalYear: 3,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 5 Life Path feels its way through experience, while a 3 year emphasizes the Mind plane, thinking as expression. The year tends to ask for articulation, turning lived material into words, stories, and shape. The stretch is reflection on the move; the friction is sitting still long enough to say what it all was."
  },
  {
    lifePath: 5,
    personalYear: 4,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 5 runs on the Soul plane, change as nourishment, while a 4 year sits on the Physical plane, doing as structure. The pairing often reads as a year of walls and schedules for someone allergic to both. The growth is discovering that routine can hold freedom rather than cancel it; the discomfort is every fence looking like a cage at first."
  },
  {
    lifePath: 5,
    personalYear: 5,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both on the Soul plane, and both about appetite, this is reinforcement turned up. Life Path 5 is feeling as movement, and a 5 year is feeling as change itself. The pairing tends to read as a year of full current: travel, variety, sensation, the world offering more than can be tasted. The shadow is consumption without digestion, experience piling up faster than it can mean anything."
  },
  {
    lifePath: 5,
    personalYear: 6,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 5 Life Path moves, Soul plane feeling, while a 6 year emphasizes the Mind plane turned toward home and responsibility. The year tends to ask the free agent to stay, tend, and be counted on. The stretch is learning that presence is its own kind of adventure; the friction is duty's flat refusal to be exciting."
  },
  {
    lifePath: 5,
    personalYear: 7,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 5 lives in sensation, while a 7 year sits on the Physical plane, doing as testing and stripping back. The pairing often reads as a year where the volume drops and the practical world sets the lessons. The growth is depth, one thing understood instead of ten things sampled; the discomfort is quiet that the 5 keeps mistaking for deprivation."
  },
  {
    lifePath: 5,
    personalYear: 8,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, a reinforcement year. Life Path 5 is feeling as appetite, and an 8 year is feeling as composure and worth. The pairing tends to read as a year where wanting matures into knowing what's worth wanting. The shadow is appetite wearing authority's clothes, indulgence with better justifications."
  },
  {
    lifePath: 5,
    personalYear: 9,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 5 Life Path chases the new, while a 9 year emphasizes the Mind plane, thinking as completion and the wide lens. The year tends to close circuits, asking what the accumulated experience adds up to. The stretch is synthesis; the friction is nostalgia arriving in a life built on never looking back."
  },

  // Life Path 6 (Mind)
  {
    lifePath: 6,
    personalYear: 1,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 6 lives on the Mind plane, thinking turned toward home and care, while a 1 year sits on the Physical plane, doing as beginning. The year tends to ask the caretaker to start something that's theirs alone. The growth is a self that isn't defined by who needs it; the discomfort is guilt every time the answer is me first."
  },
  {
    lifePath: 6,
    personalYear: 2,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 6 Life Path thinks in terms of duty, while a 2 year emphasizes the Soul plane, feeling as attunement. The pairing often reads as a year where care is asked to become feeling again, not management. The stretch is receiving support instead of dispensing it; the friction is how unfamiliar the receiving end is."
  },
  {
    lifePath: 6,
    personalYear: 3,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, so this is a reinforcement year. Life Path 6 is thinking as care, and a 3 year is thinking as expression and play. The pairing tends to read as a year where the responsible one gets creative channels, beauty and voice woven into the tending. The shadow is performance of care, the appearance of a well-run life crowding out the life itself."
  },
  {
    lifePath: 6,
    personalYear: 4,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 6 runs on the Mind plane, care as an organizing idea, while a 4 year sits on the Physical plane, doing as structure. The year tends to demand that concern become concrete: repairs made, systems set, promises turned into schedules. The growth is care with a foundation; the discomfort is drudgery where devotion used to be."
  },
  {
    lifePath: 6,
    personalYear: 5,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 6 Life Path holds the home line, while a 5 year emphasizes the Soul plane, feeling as change and appetite. The pairing often reads as a year that disrupts the household rhythm and tempts the caretaker toward their own hungers. The stretch is letting things wobble without rushing to steady them; the friction is the suspicion that wanting something for yourself is abandonment."
  },
  {
    lifePath: 6,
    personalYear: 6,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both on the Mind plane, and both about care, this is reinforcement at full strength. Life Path 6 is thinking as responsibility, and a 6 year is thinking as home and duty. The pairing tends to read as a year where family, household, and obligation take the center, and the 6 is genuinely good at all of it. The shadow is martyrdom: care given until resentment does the accounting."
  },
  {
    lifePath: 6,
    personalYear: 7,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 6 lives in the idea of care, while a 7 year sits on the Physical plane, doing as testing and stripping back. The year tends to teach through what can't be fixed by tending. The growth is knowing where responsibility actually ends; the discomfort is watching someone struggle and learning that helping isn't always the help."
  },
  {
    lifePath: 6,
    personalYear: 8,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 6 Life Path organizes care from the Mind plane, while an 8 year emphasizes the Soul plane, feeling as composure and worth. The pairing often reads as a year that asks what the caretaker's own strength looks like when no one is leaning on it. The stretch is standing claimed rather than earned through service; the friction is care's habit of hiding behind usefulness."
  },
  {
    lifePath: 6,
    personalYear: 9,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, a reinforcement year. Life Path 6 is thinking as care, and a 9 year is thinking as completion and the wide lens. The pairing tends to read as a year where the circle of concern widens, from household to something closer to humanity, and some duties reach their natural end. The shadow is grief disguised as busyness, tending everyone through an ending no one names."
  },

  // Life Path 7 (Physical)
  {
    lifePath: 7,
    personalYear: 1,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so this is a reinforcement year. Life Path 7 is doing as testing, learning through hands-on experience, and a 1 year is doing as beginning. The pairing tends to read as a year where the lessons start fresh, a new practical chapter for someone who metabolizes life through what they've worked through. The shadow is going it alone on principle when the beginning actually wants witnesses."
  },
  {
    lifePath: 7,
    personalYear: 2,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 7 lives on the Physical plane, wisdom earned through experience, while a 2 year sits on the Soul plane, feeling as attunement and partnership. The year tends to soften the solitary streak and put other people inside the lesson. The growth is intimacy as a teacher; the discomfort is being read by someone before you've finished reading yourself."
  },
  {
    lifePath: 7,
    personalYear: 3,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 7 Life Path works things out in private, Physical plane, while a 3 year emphasizes the Mind plane, thinking as expression. The pairing often reads as a year that asks the quiet learner to share the findings out loud. The stretch is translation, hard-won understanding made social; the friction is how thin a truth can sound the first time it's spoken."
  },
  {
    lifePath: 7,
    personalYear: 4,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both on the Physical plane, this year plays to type. Life Path 7 is doing as testing, and a 4 year is doing as structure and steady work. The pairing tends to read as a year where discipline and depth cooperate, practice turning into something like mastery. The shadow is severity: a regimen so strict that the learning stops breathing."
  },
  {
    lifePath: 7,
    personalYear: 5,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 7 runs on the Physical plane, depth through repetition, while a 5 year sits on the Soul plane, feeling as change and appetite. The year tends to interrupt the practice with life, sensation, and other people's chaos. The growth is discovering material in the disorder; the discomfort is a curriculum you didn't design."
  },
  {
    lifePath: 7,
    personalYear: 6,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 7 Life Path learns alone, while a 6 year emphasizes the Mind plane turned toward home and care. The pairing often reads as a year where responsibility to others cuts into the solitude that fuels the 7. The stretch is finding depth inside the domestic rather than away from it; the friction is a door that people keep knocking on."
  },
  {
    lifePath: 7,
    personalYear: 7,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, and both carry the testing quality, so this is reinforcement in a stark key. Life Path 7 is doing as lesson, and a 7 year is doing as stripping back, the practical world deciding what stays. The pairing tends to read as a year of unusual depth, where less arrives and means more. The shadow is isolation dressed as wisdom, retreat that has quietly become hiding."
  },
  {
    lifePath: 7,
    personalYear: 8,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 7 earns understanding through the Physical plane, while an 8 year emphasizes the Soul plane, feeling as composure and worth. The year tends to ask what the accumulated lessons are worth when measured from the inside. The growth is quiet authority, knowledge become bearing; the discomfort is standing behind conclusions instead of testing them one more time."
  },
  {
    lifePath: 7,
    personalYear: 9,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 7 Life Path keeps working the problem, while a 9 year sits on the Mind plane, thinking as completion and the wide lens. The pairing often reads as a year of conclusions, long inquiries finally closing. The stretch is letting an answer be finished; the friction is a mind that trusts the search more than the finding."
  },

  // Life Path 8 (Soul)
  {
    lifePath: 8,
    personalYear: 1,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 8 lives on the Soul plane, feeling as composure and quiet strength, while a 1 year sits on the Physical plane, doing as beginning. The year tends to ask the steady one to move first and visibly. The growth is initiative that matches the inner authority; the discomfort is exposure, acting before the composure has fully signed off."
  },
  {
    lifePath: 8,
    personalYear: 2,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, so this is a reinforcement year. Life Path 8 is feeling as strength held quietly, and a 2 year is feeling as attunement and partnership. The pairing tends to read as a year where the strong one lets someone close enough to matter. The shadow is control wearing tenderness, care offered only on the 8's terms."
  },
  {
    lifePath: 8,
    personalYear: 3,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 8 Life Path holds its feeling with composure, while a 3 year emphasizes the Mind plane, thinking as expression. The year tends to ask for lightness, play, and saying things before they're fully weighed. The stretch is ease; the friction is how frivolous ease feels to someone who equates seriousness with worth."
  },
  {
    lifePath: 8,
    personalYear: 4,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 8 runs on the Soul plane, inner strength, while a 4 year sits on the Physical plane, doing as structure. The pairing often reads as a year where composure has to become construction, the steady interior asked to produce something inspectable. The growth is strength with receipts; the discomfort is labor that feels beneath the self-image doing it."
  },
  {
    lifePath: 8,
    personalYear: 5,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both on the Soul plane, this year plays to type in a volatile register. Life Path 8 is feeling as composure, and a 5 year is feeling as change and appetite. The pairing tends to read as a year that tests the steadiness with movement, new hungers arriving inside a settled temperament. The shadow is white-knuckling: composure maintained by clamping down on everything alive."
  },
  {
    lifePath: 8,
    personalYear: 6,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 8 Life Path feels from strength, while a 6 year emphasizes the Mind plane turned toward home and care. The year tends to route the strength into tending, obligations that ask for softness alongside spine. The stretch is care that isn't command; the friction is how much easier providing is than being present."
  },
  {
    lifePath: 8,
    personalYear: 7,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 8 lives on the Soul plane, worth held inwardly, while a 7 year sits on the Physical plane, doing as testing and stripping back. The pairing often reads as a year where the practical world takes something and watches how the composure holds. The growth is strength verified rather than assumed; the discomfort is a loss that no amount of bearing can negotiate with."
  },
  {
    lifePath: 8,
    personalYear: 8,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, and both carry the quality of strength, so this is reinforcement at full depth. Life Path 8 is feeling as composure, and an 8 year is feeling as worth and quiet power. The pairing tends to read as a year of standing in one's full weight, inner authority and outer standing lining up. The shadow is armor: so much strength that nothing gets in, including what's wanted."
  },
  {
    lifePath: 8,
    personalYear: 9,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 8 Life Path holds steady, Soul plane, while a 9 year emphasizes the Mind plane, thinking as completion and release. The year tends to ask the strong one to let go of positions held at real cost. The stretch is release as a form of power; the friction is that surrender and defeat feel identical from the inside at first."
  },

  // Life Path 9 (Mind)
  {
    lifePath: 9,
    personalYear: 1,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 9 lives on the Mind plane, thinking as idealism and the wide lens, while a 1 year sits on the Physical plane, doing as beginning. The year tends to ask the big-picture mind to pick one concrete thing and start it. The growth is an ideal with a street address; the discomfort is how small any single act looks next to the vision."
  },
  {
    lifePath: 9,
    personalYear: 2,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 9 Life Path thinks in humanity-sized terms, while a 2 year emphasizes the Soul plane, feeling as attunement to one person at a time. The pairing often reads as a year where the universal narrows to the particular: this friend, this bond, this room. The stretch is intimacy at close range; the friction is that loving everyone was always easier than being known by someone."
  },
  {
    lifePath: 9,
    personalYear: 3,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, so this is a reinforcement year. Life Path 9 is thinking as idealism, and a 3 year is thinking as expression. The pairing tends to read as a year where the vision finds language, causes and convictions becoming communicable. The shadow is preaching: expression that stopped listening somewhere along the way."
  },
  {
    lifePath: 9,
    personalYear: 4,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 9 runs on the Mind plane, the long view, while a 4 year sits on the Physical plane, doing as structure. The year tends to ask the idealist to build the boring parts, systems and schedules the vision needs to survive contact with reality. The growth is infrastructure for the ideal; the discomfort is patience with brick when the mind lives in skyline."
  },
  {
    lifePath: 9,
    personalYear: 5,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 9 Life Path surveys from altitude, while a 5 year emphasizes the Soul plane, feeling as appetite and immediacy. The pairing often reads as a year that pulls the observer into the current, sensation over survey. The stretch is being in the world instead of above it; the friction is losing the overview the 9 uses to feel oriented."
  },
  {
    lifePath: 9,
    personalYear: 6,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both on the Mind plane, this year plays to type. Life Path 9 is thinking as the wide lens, and a 6 year is thinking turned toward home and care. The pairing tends to read as a year where the humanitarian instinct comes home, the near circle asking for what usually goes to the far one. The shadow is a hierarchy of concern, the world's needs used as cover for avoiding the family's."
  },
  {
    lifePath: 9,
    personalYear: 7,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 9 lives in the big picture, while a 7 year sits on the Physical plane, doing as testing and stripping back. The year tends to teach through the concrete, ideals meeting the specific gravity of real situations. The growth is a philosophy that has been outside; the discomfort is watching a clean principle come back scuffed."
  },
  {
    lifePath: 9,
    personalYear: 8,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "The 9 Life Path thinks past itself, while an 8 year emphasizes the Soul plane, feeling as composure and worth. The pairing often reads as a year that asks the selfless lens to turn inward: what is this life worth to the one living it. The stretch is self-regard without apology; the friction is a generosity that has quietly been a way of not looking."
  },
  {
    lifePath: 9,
    personalYear: 9,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, and both carry the completion quality, so this is reinforcement at its most valedictory. Life Path 9 is thinking as the wide lens, and a 9 year is thinking as endings and release. The pairing tends to read as a year of significant closure, whole eras resolving with unusual clarity about what they meant. The shadow is premature farewell, releasing things that only needed rest, not burial."
  },

  // Life Path 11 (Soul, via root 2)
  {
    lifePath: 11,
    personalYear: 1,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 11 sits on the Soul plane through its root of 2, feeling as attunement, but at a higher voltage, intuition running close to the surface. A 1 year is Physical plane, doing as beginning. The year tends to ask the receiver to become an initiator, acting on the signal instead of only registering it. The growth is intuition with hands; the discomfort is how loud action feels to a finely tuned instrument."
  },
  {
    lifePath: 11,
    personalYear: 2,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, so this is a reinforcement year, and for an 11 the plane is already running hot. Life Path 11 is feeling as heightened attunement, and a 2 year is feeling as patience and connection. The pairing tends to read as a year of remarkable emotional and intuitive depth, perceiving more than most rooms admit is there. The shadow is saturation: too much signal, no off switch, other people's weather mistaken for your own."
  },
  {
    lifePath: 11,
    personalYear: 3,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "Life Path 11 runs on the Soul plane with extra intensity, feeling as perception, while a 3 year emphasizes the Mind plane, thinking as expression. The year tends to ask the sensitive one to give the perceptions form, words for what usually arrives wordless. The stretch is translation without dilution; the friction is how much gets lost between the knowing and the saying."
  },
  {
    lifePath: 11,
    personalYear: 4,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "The 11 Life Path perceives at high voltage, Soul plane, while a 4 year sits on the Physical plane, doing as structure. The pairing often reads as a year of grounding, routines and practical work asked to hold a current that resists containers. The growth is a life that can actually carry the sensitivity; the discomfort is structure feeling like a dimmer switch."
  },
  {
    lifePath: 11,
    personalYear: 5,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both on the Soul plane, this year plays to type, and the 11 brings extra charge to it. Life Path 11 is feeling as heightened perception, and a 5 year is feeling as change and appetite. The pairing tends to read as a year of intense currents, experience arriving fast and vivid. The shadow is overload: an instrument built for nuance thrown into volume, fraying instead of feeling."
  },
  {
    lifePath: 11,
    personalYear: 6,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "Life Path 11 feels with unusual intensity, Soul plane, while a 6 year emphasizes the Mind plane turned toward home and care. The year tends to route the sensitivity into responsibility, tending as the visible form of perceiving. The stretch is care with boundaries; the friction is an empath's difficulty telling where helping ends and absorbing begins."
  },
  {
    lifePath: 11,
    personalYear: 7,
    lifePathPlane: 'soul',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "The 11 Life Path runs hot on the Soul plane, while a 7 year sits on the Physical plane, doing as testing and stripping back. The pairing often reads as a year where the practical world quiets the noise and asks what the perception is actually for. The growth is discernment, signal separated from static; the discomfort is a stillness that first feels like the gift has gone."
  },
  {
    lifePath: 11,
    personalYear: 8,
    lifePathPlane: 'soul',
    yearPlane: 'soul',
    relationship: 'reinforcement',
    reading: "Both sit on the Soul plane, a reinforcement year with the 11's added intensity. Life Path 11 is feeling as heightened attunement, and an 8 year is feeling as composure and worth. The pairing tends to read as a year where sensitivity gains a spine, perception carried with steadiness instead of apology. The shadow is suppression dressed as strength, the feed turned down so far that nothing gets through."
  },
  {
    lifePath: 11,
    personalYear: 9,
    lifePathPlane: 'soul',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "Life Path 11 perceives at close range and high voltage, while a 9 year emphasizes the Mind plane, thinking as completion and the wide lens. The year tends to lift the sensitivity into perspective, endings understood rather than only felt. The stretch is meaning-making; the friction is grief that arrives through an instrument that feels everything twice."
  },

  // Life Path 22 (Physical, via root 4)
  {
    lifePath: 22,
    personalYear: 1,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so this is a reinforcement year, and the 22 carries the plane at scale. Life Path 22 is doing as large construction, the 4's building instinct with a longer horizon, and a 1 year is doing as beginning. The pairing tends to read as a year of foundation-laying for something genuinely big. The shadow is grandiosity at the start line, a vision so large that no first brick seems worthy of it."
  },
  {
    lifePath: 22,
    personalYear: 2,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 22 sits on the Physical plane through its root of 4, doing as building at scale, while a 2 year emphasizes the Soul plane, feeling as attunement and partnership. The year tends to remind the master builder that large things are built by relationships, not just plans. The growth is alliance; the discomfort is a pace set by other people's trust rather than your own schedule."
  },
  {
    lifePath: 22,
    personalYear: 3,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 22 Life Path builds big, Physical plane with extra intensity, while a 3 year emphasizes the Mind plane, thinking as expression. The pairing often reads as a year that asks the builder to communicate the vision, making it legible before it's finished. The stretch is storytelling as construction material; the friction is talk feeling like time stolen from the work."
  },
  {
    lifePath: 22,
    personalYear: 4,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both on the Physical plane, and both about structure, this is reinforcement in the 22's home key. Life Path 22 is doing as building at scale, and a 4 year is doing as foundation and steady labor. The pairing tends to read as a year of serious, compounding work, the kind the 22 was built for. The shadow is disappearance into the project, the builder becoming the least maintained structure on site."
  },
  {
    lifePath: 22,
    personalYear: 5,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 22 works the long build, Physical plane, while a 5 year sits on the Soul plane, feeling as change and appetite. The year tends to introduce variables, detours, and human unpredictability into the master plan. The growth is a design that can flex; the discomfort is watching contingency eat the schedule."
  },
  {
    lifePath: 22,
    personalYear: 6,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 22 Life Path constructs at scale, while a 6 year emphasizes the Mind plane turned toward home and care. The pairing often reads as a year where the near circle asks for the attention the big work usually gets. The stretch is building the household with the same seriousness as the legacy; the friction is that care doesn't show up on any progress chart."
  },
  {
    lifePath: 22,
    personalYear: 7,
    lifePathPlane: 'phys',
    yearPlane: 'phys',
    relationship: 'reinforcement',
    reading: "Both sit on the Physical plane, so the year plays to type, though the 7 year brings its testing quality. Life Path 22 is doing as large construction, and a 7 year is doing as stripping back, the practical world auditing the work. The pairing tends to read as a year where the big project meets real resistance and gets more honest. The shadow is reading every setback as a verdict on the whole vision."
  },
  {
    lifePath: 22,
    personalYear: 8,
    lifePathPlane: 'phys',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 22 builds from the Physical plane at high intensity, while an 8 year emphasizes the Soul plane, feeling as composure and worth. The year tends to ask what the builder is worth apart from the built. The growth is an identity that doesn't require the monument; the discomfort is how quiet it gets when the tools are down."
  },
  {
    lifePath: 22,
    personalYear: 9,
    lifePathPlane: 'phys',
    yearPlane: 'mind',
    relationship: 'stretch',
    reading: "The 22 Life Path thinks in decades of construction, while a 9 year sits on the Mind plane, thinking as completion and release. The pairing often reads as a year of finishing phases and letting some blueprints go. The stretch is treating an ending as part of the architecture; the friction is a builder's instinct that nothing should ever be declared done."
  },

  // Life Path 33 (Mind, via root 6)
  {
    lifePath: 33,
    personalYear: 1,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "Life Path 33 sits on the Mind plane through its root of 6, thinking as care, but raised to the pitch of a calling. A 1 year is Physical plane, doing as beginning. The year tends to ask the devoted one to start something for themselves, apart from anyone's need. The growth is a self with its own agenda; the discomfort is how selfish self-direction feels to someone organized around service."
  },
  {
    lifePath: 33,
    personalYear: 2,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 33 carries care at high intensity on the Mind plane, while a 2 year emphasizes the Soul plane, feeling as attunement. The pairing often reads as a year where service is asked to become simple presence, feeling with rather than doing for. The stretch is receiving care without converting it into debt; the friction is how exposed it is to be the one held."
  },
  {
    lifePath: 33,
    personalYear: 3,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, so this is a reinforcement year, and the 33 brings unusual intensity to it. Life Path 33 is thinking as devoted care, and a 3 year is thinking as expression and play. The pairing tends to read as a year where the calling finds voice: teaching, creating, care made articulate. The shadow is the pedestal, expression that performs devotion instead of practicing it."
  },
  {
    lifePath: 33,
    personalYear: 4,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "The 33 Life Path holds care as a calling, Mind plane, while a 4 year sits on the Physical plane, doing as structure. The year tends to demand that devotion take sustainable form: limits, systems, a schedule the body can survive. The growth is service with a foundation; the discomfort is that boundaries feel like betrayal to a heart this committed."
  },
  {
    lifePath: 33,
    personalYear: 5,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 33 runs care at full pitch, while a 5 year emphasizes the Soul plane, feeling as change and appetite. The pairing often reads as a year that disrupts the mission with the caretaker's own unlived wants. The stretch is admitting the appetite exists; the friction is a calling that has been used as a reason never to ask what you want."
  },
  {
    lifePath: 33,
    personalYear: 6,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both on the Mind plane, and both about care, this is reinforcement at the 33's native frequency. Life Path 33 is thinking as devotion, and a 6 year is thinking as home and duty. The pairing tends to read as a year of deep, meaningful tending, the calling and the calendar finally aligned. The shadow is total depletion: a giver amplified by a giving year, with no one assigned to the giver."
  },
  {
    lifePath: 33,
    personalYear: 7,
    lifePathPlane: 'mind',
    yearPlane: 'phys',
    relationship: 'stretch',
    reading: "The 33 Life Path serves from the Mind plane at high intensity, while a 7 year sits on the Physical plane, doing as testing and stripping back. The year tends to teach through what devotion cannot fix. The growth is humility inside the calling, care that respects other people's paths; the discomfort is standing still beside a struggle you were built to relieve."
  },
  {
    lifePath: 33,
    personalYear: 8,
    lifePathPlane: 'mind',
    yearPlane: 'soul',
    relationship: 'stretch',
    reading: "Life Path 33 organizes itself around care, while an 8 year emphasizes the Soul plane, feeling as composure and worth. The pairing often reads as a year that asks the devoted one to claim standing, worth that isn't earned through service. The stretch is receiving recognition without deflecting it; the friction is a strength that has always hidden inside helpfulness."
  },
  {
    lifePath: 33,
    personalYear: 9,
    lifePathPlane: 'mind',
    yearPlane: 'mind',
    relationship: 'reinforcement',
    reading: "Both sit on the Mind plane, a reinforcement year with the 33's added depth. Life Path 33 is thinking as devoted care, and a 9 year is thinking as completion and the wide lens. The pairing tends to read as a year where the calling widens and some long stewardships reach their natural end. The shadow is holding on past the handoff, care that has quietly become possession."
  },
];

/**
 * Look up the plane chemistry for a Life Path and Personal Year.
 * NOTE: lifePathPlane / yearPlane are stored here but must stay in sync with
 * PLANE_OF in ../lib/numerology/planes.ts. If a plane assignment ever changes
 * there, regenerate this file rather than editing entries by hand.
 */
export function planeChemistry(
  lifePath: number,
  personalYear: number
): PlaneChemistry | undefined {
  return PLANE_CHEMISTRY.find(
    (e) => e.lifePath === lifePath && e.personalYear === personalYear
  );
}
