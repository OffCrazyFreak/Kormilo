import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "izbjegavanje-sudara-001",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"What is the easiest way to tell that there is a risk of collision with an approaching vessel?",
		media: {
			visual: "collision-situations",
			props: { focus: "constant-bearing" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "The direction in which you see it (the bearing, azimut) does not change, and it gets closer",
				correct: true,
			},
			{ id: "b", text: "The vessel is bigger than yours", correct: false },
			{
				id: "c",
				text: "The vessel is moving quickly towards your stern",
				correct: false,
			},
			{ id: "d", text: "The vessel has its sidelights on", correct: false },
		],
		explanation:
			"If you keep seeing the vessel in the same direction while the distance shrinks, your courses lead you and it to the same point. Then there is a risk of collision.",
		ruleRef: "COLREG, rule 7",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-002",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"A vessel is on your starboard side, and the angle at which you see it relative to your bow is quickly getting smaller (it is moving towards your bow). What does that mean?",
		options: [
			{ id: "a", text: "It will pass ahead of your bow", correct: true },
			{ id: "b", text: "It will pass astern of you", correct: false },
			{ id: "c", text: "A collision is certain", correct: false },
			{ id: "d", text: "The vessel is standing still", correct: false },
		],
		explanation:
			"If the relative bearing (pramčani kut) quickly gets smaller, the other vessel is moving towards your bow and passes ahead of you. If it quickly grows, it passes astern of you. If it does not change, there is a risk of collision.",
		ruleRef: "COLREG, rule 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-003",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"A vessel avoiding a collision should make a series of small changes of course, so as not to confuse others.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"The other vessel does not notice small changes. The action must be taken in good time and be big enough to be seen at once, and a series of small changes should be avoided.",
		ruleRef: "COLREG, rule 8",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-004",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt: "What is a safe speed?",
		options: [
			{
				id: "a",
				text: "A speed at which you can avoid a collision in time and stop within a distance suited to the conditions",
				correct: true,
			},
			{ id: "b", text: "Always 5 knots at most", correct: false },
			{
				id: "c",
				text: "The highest speed the engine can give",
				correct: false,
			},
			{
				id: "d",
				text: "The speed set by the harbour master's office for the whole Adriatic",
				correct: false,
			},
		],
		explanation:
			"A safe speed (sigurna brzina) is not one number. It depends on visibility, traffic, wind, sea and your vessel, and it must leave you enough time and space to avoid a collision.",
		ruleRef: "COLREG, rule 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-005",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "multi",
		prompt: "What does a safe speed depend on? (Select all that are correct.)",
		options: [
			{ id: "a", text: "Visibility", correct: true },
			{ id: "b", text: "Traffic density", correct: true },
			{ id: "c", text: "The colour of the hull", correct: false },
			{ id: "d", text: "Wind, sea and currents", correct: true },
		],
		explanation:
			"To decide on a safe speed you look at visibility, traffic, the state of the wind, sea and currents, and how quickly your vessel can stop or turn.",
		ruleRef: "COLREG, rule 6",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-006",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "true-false",
		prompt:
			"Keeping a look-out only means looking around you; listening is not needed.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"You keep a look-out (osmatranje) by sight and by hearing, and by every other means you have (for example radar). In fog, hearing is often more important than sight.",
		ruleRef: "COLREG, rule 5",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-007",
		area: "izbjegavanje-sudara",
		lesson: "osmatranje-i-rizik-sudara",
		level: "common",
		type: "single",
		prompt:
			"You are not sure whether there is a risk of collision. What do you do?",
		options: [
			{
				id: "a",
				text: "You assume that the risk exists and act accordingly",
				correct: true,
			},
			{ id: "b", text: "You wait until it becomes clear", correct: false },
			{ id: "c", text: "You speed up to get past quickly", correct: false },
			{
				id: "d",
				text: "You leave the decision to the other vessel",
				correct: false,
			},
		],
		explanation:
			"The rules say that in case of doubt you assume the risk exists. It is better to turn early and unnecessarily than to be too late.",
		ruleRef: "COLREG, rule 7",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-008",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"Two power-driven vessels are heading towards each other, bow to bow. What do they do?",
		media: { visual: "collision-situations", props: { situation: "head-on" } },
		options: [
			{ id: "a", text: "Both alter course to starboard", correct: true },
			{ id: "b", text: "Both alter course to port", correct: false },
			{
				id: "c",
				text: "The smaller vessel turns, the bigger one holds its course",
				correct: false,
			},
			{ id: "d", text: "The slower one stops", correct: false },
		],
		explanation:
			"In a head-on situation (susret u protukursu) no vessel has priority. Both vessels turn to starboard (udesno) and pass port side to port side.",
		ruleRef: "COLREG, rule 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-009",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt:
			"At night you see a red and a green sidelight dead ahead, with a white masthead light above them. You are a power-driven vessel. What do you do?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "bow" },
		},
		options: [
			{
				id: "a",
				text: "You turn to starboard, in good time and clearly",
				correct: true,
			},
			{
				id: "b",
				text: "You hold your course because you have priority",
				correct: false,
			},
			{ id: "c", text: "You turn to port", correct: false },
			{
				id: "d",
				text: "You switch off your lights so that it can see you better",
				correct: false,
			},
		],
		explanation:
			"Both sidelights and the masthead light mean that the vessel is coming towards you. This is a head-on situation, so you turn to starboard.",
		ruleRef: "COLREG, rule 14",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-010",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "single",
		prompt: "What must a change of course to avoid a collision be like?",
		options: [
			{
				id: "a",
				text: "In good time and big enough for the other vessel to notice it at once",
				correct: true,
			},
			{
				id: "b",
				text: "As small as possible, so that you do not lose much time",
				correct: false,
			},
			{
				id: "c",
				text: "At the last moment, so that the other vessel has no time to react",
				correct: false,
			},
			{
				id: "d",
				text: "Gradual, one degree every minute",
				correct: false,
			},
		],
		explanation:
			"The other vessel must be able to see clearly what you are doing. That is why the change is early, decisive and large, not a series of tiny turns.",
		ruleRef: "COLREG, rule 8",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-011",
		area: "izbjegavanje-sudara",
		lesson: "susret-u-protukursu",
		level: "common",
		type: "true-false",
		prompt:
			"When two power-driven vessels meet head-on, you may turn to port if that is easier for you.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"If one turns to port and the other to starboard, they are again heading towards each other. That is why there is one rule: both turn to starboard.",
		ruleRef: "COLREG, rule 14",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-012",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"The courses of two power-driven vessels cross and there is a risk of collision. Which one gives way?",
		media: { visual: "collision-situations", props: { situation: "crossing" } },
		options: [
			{
				id: "a",
				text: "The one that sees the other on its starboard side",
				correct: true,
			},
			{
				id: "b",
				text: "The one that sees the other on its port side",
				correct: false,
			},
			{ id: "c", text: "The smaller vessel", correct: false },
			{ id: "d", text: "The faster one", correct: false },
		],
		explanation:
			"The vessel that has the other on its starboard side (desna strana) gives way. The vessel that has the other on its port side (lijeva strana) is the stand-on vessel and holds its course and speed.",
		ruleRef: "COLREG, rule 15",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-013",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"You are driving a motorboat. Another power-driven vessel is coming from your port side and the courses cross. What do you do?",
		media: {
			visual: "collision-situations",
			props: { situation: "crossing", own: "stand-on" },
		},
		options: [
			{
				id: "a",
				text: "You hold your course and speed and watch it carefully",
				correct: true,
			},
			{ id: "b", text: "You turn to port at once", correct: false },
			{ id: "c", text: "You stop at once", correct: false },
			{
				id: "d",
				text: "You speed up to pass ahead of it",
				correct: false,
			},
		],
		explanation:
			"You are the stand-on vessel, so you stay predictable: same course, same speed. You watch the other vessel and can react if it does not give way.",
		ruleRef: "COLREG, rule 17",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-014",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"What is the best way to give way to a vessel coming from your starboard side?",
		media: {
			visual: "collision-situations",
			props: { situation: "crossing", own: "give-way" },
		},
		options: [
			{
				id: "a",
				text: "Turn to starboard and pass astern of it",
				correct: true,
			},
			{
				id: "b",
				text: "Speed up and pass ahead of its bow",
				correct: false,
			},
			{
				id: "c",
				text: "Turn to port and the vessels run side by side",
				correct: false,
			},
			{ id: "d", text: "Give five short blasts and carry on", correct: false },
		],
		explanation:
			"The give-way vessel (plovilo koje se uklanja) should avoid passing ahead of the other vessel's bow. The clearest action is to turn to starboard and pass astern of it, or to slow down and let it pass.",
		ruleRef: "COLREG, rules 15 and 16",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-015",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"At night you see a red sidelight and a masthead light on your starboard side, and the bearing to them does not change. Your vessel and the other one are both power-driven. Which one gives way?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "port" },
		},
		options: [
			{ id: "a", text: "You", correct: true },
			{ id: "b", text: "The other vessel", correct: false },
			{
				id: "c",
				text: "Neither, both hold their course",
				correct: false,
			},
			{ id: "d", text: "Both turn to port", correct: false },
		],
		explanation:
			"You see its red, port-side light, and it is on your starboard side. So you give way. An easy rule: if you see red, you move.",
		ruleRef: "COLREG, rule 15",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-016",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "single",
		prompt:
			"You have priority, but the vessel that should give way is doing nothing and is getting closer. What do you do first?",
		options: [
			{
				id: "a",
				text: "You give at least five short sound signals",
				correct: true,
			},
			{
				id: "b",
				text: "You turn to port towards it",
				correct: false,
			},
			{
				id: "c",
				text: "You speed up to pass ahead of it",
				correct: false,
			},
			{
				id: "d",
				text: "You do nothing, you have priority",
				correct: false,
			},
		],
		explanation:
			"Five short blasts warn that you doubt its intentions. If it still does not react, you may manoeuvre too, and when the other vessel alone can no longer avoid the collision, you must.",
		ruleRef: "COLREG, rules 17 and 34",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-017",
		area: "izbjegavanje-sudara",
		lesson: "krizanje-kurseva",
		level: "common",
		type: "multi",
		prompt:
			"A stand-on vessel sees that the other one is not giving way. What is correct? (Select all that are correct.)",
		options: [
			{
				id: "a",
				text: "Give a signal of at least five short blasts",
				correct: true,
			},
			{
				id: "b",
				text: "Manoeuvre when the other vessel alone can no longer avoid the collision",
				correct: true,
			},
			{
				id: "c",
				text: "Turn to port towards a vessel that is on its port side",
				correct: false,
			},
			{
				id: "d",
				text: "Speed up and pass ahead of its bow",
				correct: false,
			},
		],
		explanation:
			"The stand-on vessel warns and, in extreme need, avoids the collision itself. It must not turn to port towards a vessel that is on its port side, because it would head straight into its path.",
		ruleRef: "COLREG, rule 17",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-018",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "When are you considered to be overtaking another vessel?",
		media: {
			visual: "collision-situations",
			props: { situation: "overtaking" },
		},
		options: [
			{
				id: "a",
				text: "When you approach it from a direction more than 22.5° abaft its beam",
				correct: true,
			},
			{
				id: "b",
				text: "When you are faster than it, from any direction",
				correct: false,
			},
			{
				id: "c",
				text: "When you approach it directly from the side",
				correct: false,
			},
			{
				id: "d",
				text: "Only when you are in a narrow channel",
				correct: false,
			},
		],
		explanation:
			"You are overtaking (pretjecanje) when you come from the sector of its sternlight (krmeno svjetlo), more than 22.5° abaft the beam (iza poprečnice). At night you then see only its sternlight.",
		ruleRef: "COLREG, rule 13",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-019",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt: "Which vessel gives way when one vessel is overtaking another?",
		options: [
			{ id: "a", text: "The overtaking vessel", correct: true },
			{ id: "b", text: "The vessel being overtaken", correct: false },
			{ id: "c", text: "The smaller vessel", correct: false },
			{ id: "d", text: "The power-driven vessel, always", correct: false },
		],
		explanation:
			"The overtaking vessel always gives way, whatever type of vessel it is. The vessel ahead holds its course and speed.",
		ruleRef: "COLREG, rule 13",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-020",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "true-false",
		prompt:
			"A sailing vessel overtaking a motorboat has priority because it is a sailing vessel.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"The overtaking rule is stronger than the priority of a sailing vessel. An overtaking sailing vessel must give way like any other vessel.",
		ruleRef: "COLREG, rules 13 and 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-021",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"At night you see only a single white sternlight ahead of you and you are slowly getting closer to it. What situation are you in?",
		media: {
			visual: "ship-lights-viewer",
			props: { vessel: "power-12-50m", view: "stern" },
		},
		options: [
			{
				id: "a",
				text: "You are overtaking it and you give way",
				correct: true,
			},
			{
				id: "b",
				text: "A head-on situation, both turn to starboard",
				correct: false,
			},
			{
				id: "c",
				text: "A crossing situation in which you have priority",
				correct: false,
			},
			{
				id: "d",
				text: "It is an anchored vessel, so no rules apply",
				correct: false,
			},
		],
		explanation:
			"A sternlight alone means you are looking at the vessel from behind. If you are closing on it, you are overtaking and you give way. Be careful: an anchored vessel shows a white all-round light, so it looks similar, which is why you keep checking whether the distance changes.",
		ruleRef: "COLREG, rule 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-022",
		area: "izbjegavanje-sudara",
		lesson: "pretjecanje",
		level: "common",
		type: "single",
		prompt:
			"On the open sea you are overtaking a slower vessel. On which side may you pass?",
		options: [
			{
				id: "a",
				text: "On either side, but you must not cross its course ahead of its bow",
				correct: true,
			},
			{ id: "b", text: "Only on its port side", correct: false },
			{ id: "c", text: "Only on its starboard side", correct: false },
			{
				id: "d",
				text: "On neither, overtaking is forbidden on the open sea",
				correct: false,
			},
		],
		explanation:
			"On the open sea you choose the side according to the traffic around you. Keep a safe distance and do not cross ahead of its bow until you are completely past it.",
		ruleRef: "COLREG, rule 13",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-023",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Two sailing vessels have the wind on different sides. Which one gives way?",
		media: {
			visual: "collision-situations",
			props: { situation: "sail-opposite-tacks" },
		},
		options: [
			{
				id: "a",
				text: "The one that has the wind on its port side",
				correct: true,
			},
			{
				id: "b",
				text: "The one that has the wind on its starboard side",
				correct: false,
			},
			{ id: "c", text: "The one that is smaller", correct: false },
			{ id: "d", text: "The one that is nearer to the shore", correct: false },
		],
		explanation:
			"When the wind is on different sides, the sailing vessel that has the wind on its port side gives way.",
		ruleRef: "COLREG, rule 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-024",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"Two sailing vessels have the wind on the same side. Which one gives way?",
		media: {
			visual: "collision-situations",
			props: { situation: "sail-same-tack" },
		},
		options: [
			{
				id: "a",
				text: "The one to windward (closer to the wind)",
				correct: true,
			},
			{ id: "b", text: "The one to leeward", correct: false },
			{ id: "c", text: "The one that is faster", correct: false },
			{ id: "d", text: "Neither, both hold their course", correct: false },
		],
		explanation:
			"The sailing vessel to windward (privjetrina) gets the wind first and manoeuvres more easily, so it gives way. The sailing vessel to leeward (zavjetrina) has priority.",
		ruleRef: "COLREG, rule 12",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-025",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"How do you work out which side of a sailing vessel is the windward side?",
		options: [
			{
				id: "a",
				text: "It is the side opposite to the one on which the mainsail is carried",
				correct: true,
			},
			{ id: "b", text: "It is always the starboard side", correct: false },
			{
				id: "c",
				text: "It is the side on which the mainsail is carried",
				correct: false,
			},
			{ id: "d", text: "It is the side facing the shore", correct: false },
		],
		explanation:
			"The wind pushes the mainsail to the opposite side from the one it blows from. That is why the windward side is opposite to the side on which the mainsail is carried.",
		ruleRef: "COLREG, rule 12",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-026",
		area: "izbjegavanje-sudara",
		lesson: "jedrilice-medusobno",
		level: "common",
		type: "single",
		prompt:
			"A motorboat and a sailing vessel under sail cross courses. Which one gives way?",
		media: {
			visual: "collision-situations",
			props: { situation: "power-vs-sail" },
		},
		options: [
			{ id: "a", text: "The motorboat", correct: true },
			{ id: "b", text: "The sailing vessel", correct: false },
			{
				id: "c",
				text: "The vessel that sees the other on its starboard side",
				correct: false,
			},
			{ id: "d", text: "The smaller vessel", correct: false },
		],
		explanation:
			"A power-driven vessel gives way to a sailing vessel under sail. The exceptions are overtaking (the overtaking vessel gives way) and a narrow channel, where a sailing vessel must not impede a big ship.",
		ruleRef: "COLREG, rule 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-027",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"A sailing vessel under sail and a fishing vessel that is fishing with a net are approaching each other. Which one gives way?",
		options: [
			{ id: "a", text: "The sailing vessel", correct: true },
			{ id: "b", text: "The fishing vessel", correct: false },
			{ id: "c", text: "Both turn to starboard", correct: false },
			{ id: "d", text: "The faster one", correct: false },
		],
		explanation:
			"A vessel engaged in fishing has trouble manoeuvring because it is tied to its nets. That is why the sailing vessel gives way to it.",
		ruleRef: "COLREG, rule 18",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-028",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"A motor yacht and a ship showing two red all-round lights. Which one gives way?",
		options: [
			{ id: "a", text: "The motor yacht", correct: true },
			{ id: "b", text: "The ship with two red lights", correct: false },
			{
				id: "c",
				text: "The vessel that is on the port side",
				correct: false,
			},
			{ id: "d", text: "Both turn to port", correct: false },
		],
		explanation:
			"Two red lights mean that the ship is not under command (nesposoban za manevar). Such a ship cannot move out of the way, so everyone gives way to it.",
		ruleRef: "COLREG, rule 18",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-029",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"A tug with a tow shows red, white, red because it cannot easily give way with the tow. A sailing vessel is approaching it. Which one gives way?",
		options: [
			{ id: "a", text: "The sailing vessel", correct: true },
			{ id: "b", text: "The tug", correct: false },
			{ id: "c", text: "Both turn to starboard", correct: false },
			{ id: "d", text: "The faster one", correct: false },
		],
		explanation:
			"A vessel restricted in her ability to manoeuvre (ograničeno u manevriranju) has priority even over a sailing vessel. A tug is restricted in her ability to manoeuvre only if the tow seriously restricts her ability to deviate from her course (rule 3(g)(vi)). Otherwise she is a power-driven vessel, and then the sailing vessel has priority.",
		ruleRef: "COLREG, rules 18 and 27",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-030",
		area: "izbjegavanje-sudara",
		lesson: "redoslijed-prednosti",
		level: "common",
		type: "single",
		prompt:
			"What is the order, from the vessel that everyone gives way to, to the one that gives way the most?",
		options: [
			{
				id: "a",
				text: "Not under command and restricted in ability to manoeuvre, fishing vessel, sailing vessel, power-driven vessel",
				correct: true,
			},
			{
				id: "b",
				text: "Power-driven vessel, sailing vessel, fishing vessel, not under command",
				correct: false,
			},
			{
				id: "c",
				text: "Sailing vessel, power-driven vessel, fishing vessel, not under command",
				correct: false,
			},
			{
				id: "d",
				text: "Fishing vessel, sailing vessel, not under command, power-driven vessel",
				correct: false,
			},
		],
		explanation:
			"The harder it is for a vessel to move, the higher it is on the list. A power-driven vessel moves most easily, so it gives way to all those above it. A vessel constrained by her draught (ograničeno gazom) must not be impeded.",
		ruleRef: "COLREG, rule 18",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-031",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt: "Which side of a narrow channel do you keep to?",
		media: {
			visual: "collision-situations",
			props: { situation: "narrow-channel" },
		},
		options: [
			{
				id: "a",
				text: "As close to the right-hand edge of the channel as is safe",
				correct: true,
			},
			{ id: "b", text: "In the middle of the channel", correct: false },
			{
				id: "c",
				text: "As close to the left-hand edge as possible",
				correct: false,
			},
			{
				id: "d",
				text: "It makes no difference, it depends on the wind",
				correct: false,
			},
		],
		explanation:
			"In a narrow channel (uski kanal) you keep to the right-hand edge as far as is safe and practicable. That way vessels coming from opposite directions each have their own side.",
		ruleRef: "COLREG, rule 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-032",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"You are driving an 8 m boat through a narrow channel. A big ship that can safely navigate only within the channel is coming towards you. What applies?",
		options: [
			{
				id: "a",
				text: "You must not impede its passage, you get out of its way in good time",
				correct: true,
			},
			{
				id: "b",
				text: "It has to get out of your way because it is bigger",
				correct: false,
			},
			{
				id: "c",
				text: "Both stop in the middle of the channel",
				correct: false,
			},
			{
				id: "d",
				text: "The one that entered the channel first has priority",
				correct: false,
			},
		],
		explanation:
			"Vessels shorter than 20 m and sailing vessels must not impede a vessel that can safely navigate only within the channel.",
		ruleRef: "COLREG, rule 9",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-033",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "B",
		type: "single",
		prompt: "You have to cross a traffic separation scheme. How do you do it?",
		options: [
			{
				id: "a",
				text: "As nearly as practicable at right angles to the direction of traffic",
				correct: true,
			},
			{
				id: "b",
				text: "At a sharp angle, so that you sail with the traffic for as long as possible",
				correct: false,
			},
			{
				id: "c",
				text: "You sail along the separation zone until you find a gap",
				correct: false,
			},
			{
				id: "d",
				text: "Crossing the scheme is forbidden",
				correct: false,
			},
		],
		explanation:
			"You cross on a heading as nearly as practicable at right angles to the direction of traffic. That way you spend the shortest time in the traffic lane and others can see clearly what you are doing.",
		ruleRef: "COLREG, rule 10",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-034",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "single",
		prompt:
			"At a harbour entrance two 8 m boats meet, one leaving and the other entering. Which one has priority?",
		options: [
			{
				id: "a",
				text: "The vessel that is leaving has priority",
				correct: true,
			},
			{
				id: "b",
				text: "The vessel that is entering has priority",
				correct: false,
			},
			{ id: "c", text: "The smaller vessel has priority", correct: false },
			{
				id: "d",
				text: "Both stop and wait for the harbour pilot",
				correct: false,
			},
		],
		explanation:
			"This rule is in the Pravilnik o sigurnosti pomorske plovidbe (Regulation on the Safety of Maritime Navigation, art. 46 para. 2), not in COLREG: a vessel that is entering must not impede one that is leaving. When one vessel is longer than 20 m and the other is up to 20 m, para. 1 applies: the smaller one gives way to the larger one in the harbour and up to 1 NM from the entrance, regardless of which one is leaving.",
		ruleRef:
			"Pravilnik o sigurnosti pomorske plovidbe (Regulation on the Safety of Maritime Navigation), art. 46 paras 1 and 2 (NN 52/25)",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-035",
		area: "izbjegavanje-sudara",
		lesson: "uski-kanali-i-luke",
		level: "common",
		type: "true-false",
		prompt: "You may anchor in a narrow channel whenever the sea is calm.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"In a narrow channel you should avoid anchoring whenever circumstances allow, because an anchored vessel blocks the way for others.",
		ruleRef: "COLREG, rule 9",
		difficulty: 1,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-036",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"In fog you see a vessel on your radar ahead and to starboard, forward of the beam, and it is getting closer. Which manoeuvre should you avoid?",
		options: [
			{ id: "a", text: "Turning to port", correct: true },
			{ id: "b", text: "Turning to starboard", correct: false },
			{ id: "c", text: "Reducing speed", correct: false },
			{ id: "d", text: "Sounding a fog signal", correct: false },
		],
		explanation:
			"When you detect a vessel by radar alone and it is forward of the beam (ispred poprečnice), you do not alter course to port (unless you are overtaking it). Turning to port could put you straight into its path.",
		ruleRef: "COLREG, rule 19",
		difficulty: 3,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-037",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "single",
		prompt:
			"In fog you hear a fog signal somewhere ahead of you, but you cannot see the vessel. What do you do?",
		options: [
			{
				id: "a",
				text: "You reduce speed to the minimum at which you can still steer, and stop if necessary",
				correct: true,
			},
			{
				id: "b",
				text: "You speed up to get through the area quickly",
				correct: false,
			},
			{ id: "c", text: "You turn sharply to port", correct: false },
			{
				id: "d",
				text: "You carry on at the same speed and sound your own signal louder",
				correct: false,
			},
		],
		explanation:
			"You do not know where it is or where it is going. So you slow down to the minimum speed at which you can steer, stop completely if necessary, and navigate with caution until the danger has passed.",
		ruleRef: "COLREG, rule 19",
		difficulty: 2,
		source: "original",
	},
	{
		id: "izbjegavanje-sudara-038",
		area: "izbjegavanje-sudara",
		lesson: "plovidba-u-smanjenoj-vidljivosti",
		level: "B",
		type: "true-false",
		prompt:
			"When vessels cannot see each other in fog, none of them has priority: each one must take action to avoid a collision by itself.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"The priority rules (crossing, head-on, overtaking, sailing vessels) apply when vessels are in sight of each other. In fog each vessel assesses the risk itself and takes action in good time.",
		ruleRef: "COLREG, rule 19",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
