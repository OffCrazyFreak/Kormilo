import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "pomorstvo-manevriranje-001",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "What is the easiest way to recognise a pasara?",
		options: [
			{ id: "a", text: "It has a flat-cut stern (transom)", correct: true },
			{
				id: "b",
				text: "It has a flat bottom and a flat stern",
				correct: false,
			},
			{ id: "c", text: "It has two hulls", correct: false },
			{
				id: "d",
				text: "It has a pointed stern, just like its bow",
				correct: false,
			},
		],
		explanation:
			"A pasara has a pointed bow (pramac) and a flat-cut stern (krma), the transom (zrcalo). A pointed stern is found on the gajeta and the leut, and a flat bottom on the batana.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-002",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Which traditional boat has a flat bottom and a flat stern?",
		options: [
			{ id: "a", text: "Gajeta", correct: false },
			{ id: "b", text: "Batana", correct: true },
			{ id: "c", text: "Leut", correct: false },
			{ id: "d", text: "Guc", correct: false },
		],
		explanation:
			"The batana is a small fishing boat with a flat bottom and a flat stern (krma). The gajeta, the guc and the leut have a pointed bow (pramac) and stern.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-003",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "How does a guc differ from a gajeta?",
		options: [
			{ id: "a", text: "It is narrower", correct: true },
			{ id: "b", text: "It has a transom at the stern", correct: false },
			{ id: "c", text: "It has a flat bottom", correct: false },
			{ id: "d", text: "It is always made of fibreglass", correct: false },
		],
		explanation:
			"The guc is very similar in shape to the gajeta, with a pointed bow (pramac) and stern (krma), but it is narrower.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-004",
		area: "pomorstvo-manevriranje",
		lesson: "tipovi-brodica",
		level: "B",
		type: "single",
		prompt: "Which materials are boats most commonly built from today?",
		options: [
			{ id: "a", text: "Fibreglass and wood", correct: true },
			{ id: "b", text: "Steel and concrete", correct: false },
			{ id: "c", text: "Only aluminium", correct: false },
			{ id: "d", text: "Only rubber", correct: false },
		],
		explanation:
			"Fibreglass and wood are the most common. Smaller boats are also built from rubber, and some are made of aluminium, steel and plywood.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-005",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "What is the draught of a boat?",
		options: [
			{
				id: "a",
				text: "The vertical distance from the keel to the waterline",
				correct: true,
			},
			{
				id: "b",
				text: "The distance from the deck to the waterline",
				correct: false,
			},
			{ id: "c", text: "The greatest breadth of the boat", correct: false },
			{ id: "d", text: "The weight of the boat with its load", correct: false },
		],
		explanation:
			"Draught (gaz) shows how deep the boat sits in the water: it is measured from the keel to the waterline. It decides how shallow the water is that you may enter.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-006",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "How is the hull length of a boat measured?",
		options: [
			{
				id: "a",
				text: "From the foremost to the aftmost point of the hull, without the rudder and the bowsprit",
				correct: true,
			},
			{ id: "b", text: "Along the waterline", correct: false },
			{ id: "c", text: "From the keel to the deck", correct: false },
		],
		explanation:
			"Hull length is the distance between the foremost point and the aftmost point of the hull itself. The rudder (kormilo), the bowsprit (kosnik) and stern platforms are not counted (Pravilnik NN 13/20).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-007",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt: "How should you distribute the load on a boat?",
		options: [
			{
				id: "a",
				text: "Heavier items low down and evenly spread, secured",
				correct: true,
			},
			{
				id: "b",
				text: "Heavier items high up so they are easier to reach",
				correct: false,
			},
			{
				id: "c",
				text: "Everything in the bow so the boat planes faster",
				correct: false,
			},
			{
				id: "d",
				text: "On one side, with the crew sitting on the other",
				correct: false,
			},
		],
		explanation:
			"The centre of gravity should be low and in the middle. So the heavier load goes low down, evenly spread along the length and breadth, and is secured so that it does not slide.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-008",
		area: "pomorstvo-manevriranje",
		lesson: "dimenzije-i-stabilnost",
		level: "B",
		type: "single",
		prompt:
			"On a small boat for sport and recreation, what is the most common danger to stability?",
		options: [
			{
				id: "a",
				text: "People badly positioned on the boat",
				correct: true,
			},
			{ id: "b", text: "Too much fuel in the tank", correct: false },
			{ id: "c", text: "Sailing at low speed", correct: false },
			{ id: "d", text: "The colour of the hull", correct: false },
		],
		explanation:
			"On small boats, people are the biggest and most mobile load. When everyone moves to one side or stands up, the boat easily heels over or capsizes.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-009",
		area: "pomorstvo-manevriranje",
		lesson: "konopi",
		level: "common",
		type: "true-false",
		prompt: "A rope with broken strands should be replaced.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"Broken strands mean the rope is weakened and may part just when you need it most. Replace such a rope.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-010",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"Which knot makes a loop at the end of a rope that does not tighten under load?",
		media: {
			visual: "knot-steps",
			props: { knot: "pasnjak" },
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "Bowline (pašnjak)", correct: true },
			{ id: "b", text: "Reef knot (muški uzao)", correct: false },
			{ id: "c", text: "Figure-of-eight knot (osmica)", correct: false },
			{ id: "d", text: "Clove hitch (vrzni uzao)", correct: false },
		],
		explanation:
			"The bowline (pašnjak) gives a firm loop that does not slip or tighten, and it is easy to untie. It is used to make fast to a bollard and to pull a person out of the sea.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-011",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Which knot do you use to join two ropes of the same thickness?",
		media: { visual: "knot-steps", props: { knot: "muski" }, revealOnly: true },
		options: [
			{ id: "a", text: "A reef knot (muški uzao)", correct: true },
			{ id: "b", text: "A clove hitch (vrzni uzao)", correct: false },
			{ id: "c", text: "An anchor bend (sidreni uzao)", correct: false },
			{ id: "d", text: "A figure-of-eight knot (osmica)", correct: false },
		],
		explanation:
			"The reef knot (muški uzao) joins two ropes of equal thickness. For ropes of different thickness a sheet bend (zastavni uzao) is better.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-012",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt:
			"You need to join a thin rope to a much thicker one. Which knot do you choose?",
		options: [
			{ id: "a", text: "Sheet bend (zastavni uzao)", correct: true },
			{ id: "b", text: "Reef knot (muški uzao)", correct: false },
			{ id: "c", text: "Clove hitch (vrzni uzao)", correct: false },
			{ id: "d", text: "Figure-of-eight knot (osmica)", correct: false },
		],
		explanation:
			"The sheet bend (zastavni uzao) holds even when the ropes differ in thickness. A reef knot easily gives way in that case.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-013",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "Which knot do you use to quickly hang a fender on a rail?",
		media: { visual: "knot-steps", props: { knot: "vrzni" }, revealOnly: true },
		options: [
			{ id: "a", text: "A clove hitch (vrzni uzao)", correct: true },
			{ id: "b", text: "A sheet bend (zastavni uzao)", correct: false },
			{ id: "c", text: "A reef knot (muški uzao)", correct: false },
			{ id: "d", text: "An anchor bend (sidreni uzao)", correct: false },
		],
		explanation:
			"The clove hitch (vrzni uzao) is tied quickly round a post, a rail or a bollard and is easy to adjust, so it is handy for fenders.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-014",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "What is the figure-of-eight knot (osmica) for?",
		options: [
			{
				id: "a",
				text: "It thickens the end of a rope so that it does not slip through a hole or a block",
				correct: true,
			},
			{ id: "b", text: "It joins two ropes", correct: false },
			{ id: "c", text: "It ties a rope to an anchor", correct: false },
			{
				id: "d",
				text: "It shortens a rope without cutting it",
				correct: false,
			},
		],
		explanation:
			"The figure-of-eight knot (osmica) is tied at the very end of a rope. It stops the end from passing through a hole, a block or an eyelet.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-015",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"A boat with a single right-handed propeller is going astern. Which way does the stern swing?",
		options: [
			{ id: "a", text: "To port", correct: true },
			{ id: "b", text: "To starboard", correct: false },
			{ id: "c", text: "Nowhere, it goes straight astern", correct: false },
		],
		explanation:
			"When going astern, a right-handed propeller pushes the stern (krma) to port (lijevi bok). A left-handed one pushes it to starboard (desni bok).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-016",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"Which side is it easier to come alongside with, on a boat with a right-handed propeller?",
		options: [
			{ id: "a", text: "The port side", correct: true },
			{ id: "b", text: "The starboard side", correct: false },
			{ id: "c", text: "It makes no difference", correct: false },
		],
		explanation:
			"At the end of berthing you go astern briefly. A right-handed propeller then pulls the stern (krma) to port (lijevi bok), towards the quay, so it is easier to come alongside with the port side.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-017",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "multi",
		prompt: "Which forces do we count as external forces acting on a boat?",
		options: [
			{ id: "a", text: "Wind", correct: true },
			{ id: "b", text: "Sea current", correct: true },
			{ id: "c", text: "Propeller", correct: false },
			{ id: "d", text: "Waves", correct: true },
		],
		explanation:
			"External forces are wind, current, waves and shallow water. The propeller, rudder (kormilo), anchor (sidro) and ropes are internal forces, controlled by the skipper.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-018",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "Which lines are normally used to moor a boat alongside the quay?",
		options: [
			{
				id: "a",
				text: "A bow line, a stern line and a spring line",
				correct: true,
			},
			{ id: "b", text: "Only a single bow line", correct: false },
			{ id: "c", text: "An anchor rope and a tow", correct: false },
			{ id: "d", text: "Two stern lines", correct: false },
		],
		explanation:
			"The bow line (pramčani konop) and the stern line (krmeni konop) hold the boat to the quay, and the spring line (špring) stops it from moving ahead or astern.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-019",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt: "What is a stern-to mooring (četverovez)?",
		options: [
			{
				id: "a",
				text: "Stern tied to the quay, bow on the anchor or a mooring buoy",
				correct: true,
			},
			{
				id: "b",
				text: "A berth with four lines, alongside the quay",
				correct: false,
			},
			{
				id: "c",
				text: "A berth for four boats, one alongside another",
				correct: false,
			},
			{ id: "d", text: "Anchoring with four anchors", correct: false },
		],
		explanation:
			"In a stern-to mooring (četverovez) the stern (krma) is tied to the quay, and the bow (pramac) is held by an anchor or a mooring buoy (plutača, mooring). That way more vessels fit along the same quay.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-020",
		area: "pomorstvo-manevriranje",
		lesson: "pristajanje-i-vez",
		level: "B",
		type: "single",
		prompt:
			"What is the best way to approach the quay when the wind is blowing?",
		options: [
			{
				id: "a",
				text: "Slowly, if possible with the bow into the wind",
				correct: true,
			},
			{
				id: "b",
				text: "Quickly, so the wind has no time to push the boat off",
				correct: false,
			},
			{
				id: "c",
				text: "With the wind astern and at full throttle",
				correct: false,
			},
			{ id: "d", text: "With the side turned to the wind", correct: false },
		],
		explanation:
			"With the bow (pramac) into the wind the boat sits steadier and you control it better. If you approach slowly, you can always correct a mistake.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-021",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "Which seabed is best for anchoring?",
		options: [
			{ id: "a", text: "Mud and sand", correct: true },
			{ id: "b", text: "Rock", correct: false },
			{ id: "c", text: "Gravel", correct: false },
			{ id: "d", text: "Reef", correct: false },
		],
		explanation:
			"In a soft bottom, mud and sand, the anchor (sidro) digs in well and holds. Rock is the worst, and gravel holds only in calm weather.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-022",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"You are anchoring in calm conditions in 5 m of water. The chain leaves the bow 1 m above the water. About how much chain do you let out?",
		options: [
			{ id: "a", text: "6 m", correct: false },
			{ id: "b", text: "18 to 24 m", correct: true },
			{ id: "c", text: "About 60 m", correct: false },
			{ id: "d", text: "Exactly 10 m", correct: false },
		],
		explanation:
			"Add 5 m of water depth and 1 m of bow height. In calm conditions, 3 to 4 times 6 m gives 18 to 24 m. Allow for more in wind.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-023",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt: "How do you correctly approach an anchoring spot?",
		options: [
			{
				id: "a",
				text: "Slowly, bow towards the wind or current, and after lowering the anchor you go astern",
				correct: true,
			},
			{
				id: "b",
				text: "At full speed, and the anchor is thrown while under way",
				correct: false,
			},
			{
				id: "c",
				text: "With the wind astern, so the wind pushes you in",
				correct: false,
			},
		],
		explanation:
			"You approach into the wind or current, stop the boat and lower the anchor (sidro). Then the wind, or gentle going astern, moves you back and the anchor digs in.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-024",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "single",
		prompt:
			"What is equal to the radius of the circle in which an anchored boat swings?",
		options: [
			{
				id: "a",
				text: "The distance from the anchor to the stern of the boat",
				correct: true,
			},
			{ id: "b", text: "The depth of the sea", correct: false },
			{ id: "c", text: "The length of the boat", correct: false },
			{ id: "d", text: "Half the length of the chain", correct: false },
		],
		explanation:
			"A boat can swing a full circle round its anchor (sidro), and the radius runs from the anchor to the stern (krma). No other vessels or shoals may be inside that circle.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-025",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt: "You may anchor above a submarine cable if the sea is calm.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Anchoring above submarine cables and pipelines is always forbidden, because the anchor (sidro) can damage them.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-026",
		area: "pomorstvo-manevriranje",
		lesson: "sidrenje",
		level: "B",
		type: "true-false",
		prompt:
			"When a strong wind is blowing, you let out more chain than in fine weather.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"A longer chain pulls the anchor (sidro) more horizontally along the bottom, so it holds better. The 3:1 to 4:1 ratio is a starting point in calm conditions and uses the distance from the seabed to the bow.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-027",
		area: "pomorstvo-manevriranje",
		lesson: "plovidba-po-nevremenu",
		level: "B",
		type: "single",
		prompt: "How should you position a small boat to big waves?",
		options: [
			{
				id: "a",
				text: "Take the wave on the bow at a small angle, at reduced speed",
				correct: true,
			},
			{ id: "b", text: "Take the wave exactly on the beam", correct: false },
			{
				id: "c",
				text: "Sail at full speed to get through as quickly as possible",
				correct: false,
			},
			{ id: "d", text: "Switch off the engine and wait", correct: false },
		],
		explanation:
			"A boat copes best with a wave on the bow (pramac) at a small angle. A wave on the beam (bok) is the most dangerous, because it can heel and capsize the boat.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-028",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"A person has fallen into the sea from the starboard side. What do you do immediately?",
		options: [
			{
				id: "a",
				text: "Helm hard over to starboard, to the side of the fall",
				correct: true,
			},
			{
				id: "b",
				text: "Helm to port, away from the person",
				correct: false,
			},
			{
				id: "c",
				text: "Go astern straight away towards the person",
				correct: false,
			},
			{ id: "d", text: "Add throttle and sail straight on", correct: false },
		],
		explanation:
			"Putting the helm (kormilo) towards the side of the fall swings the stern and the propeller away from the person. Only then do you reduce speed and come back in a circle.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-029",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "multi",
		prompt:
			"What do you do in the first moments when someone falls into the sea?",
		options: [
			{
				id: "a",
				text: "You throw them a lifebuoy or something that floats",
				correct: true,
			},
			{
				id: "b",
				text: "One person keeps watching them all the time and points at them",
				correct: true,
			},
			{
				id: "c",
				text: "Everyone jumps into the sea after them",
				correct: false,
			},
			{
				id: "d",
				text: "You reduce speed and turn back in a circle",
				correct: true,
			},
		],
		explanation:
			"A lifebuoy helps the person float, the person pointing makes sure you do not lose sight of them, and the circle takes you back to the place of the fall. If you jump in after the person, you have two people in the sea instead of one.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-030",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"You have reached the person in the water. What do you do before you start pulling them out?",
		options: [
			{
				id: "a",
				text: "You switch the engine off or put it in neutral",
				correct: true,
			},
			{
				id: "b",
				text: "You add throttle so the boat stays still",
				correct: false,
			},
			{
				id: "c",
				text: "You turn the stern towards the person",
				correct: false,
			},
		],
		explanation:
			"A turning propeller (vijak) can seriously injure a person in the water. So the engine must be in neutral or switched off while you pull the person out.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-031",
		area: "pomorstvo-manevriranje",
		lesson: "covjek-u-moru",
		level: "B",
		type: "single",
		prompt:
			"What is the manoeuvre called by which large ships return for a person overboard (čovjek u moru)?",
		options: [
			{ id: "a", text: "Williamson turn", correct: true },
			{ id: "b", text: "Ordinary turn", correct: false },
			{ id: "c", text: "Stern-to mooring", correct: false },
			{ id: "d", text: "Spring line", correct: false },
		],
		explanation:
			"A boat returns with an ordinary turn, in a circle. Large ships need a lot of room, so they make a Williamson turn.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-032",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "true-false",
		prompt:
			"When a boat goes astern, the rudder works as well as when going ahead.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"When going ahead, the propeller wash flows over the rudder (kormilo) and strengthens it. When going astern there is no such flow, so the rudder hardly works.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-033",
		area: "pomorstvo-manevriranje",
		lesson: "sile-vijak-kormilo",
		level: "B",
		type: "single",
		prompt:
			"A boat has two engines. How do you turn it on the spot to starboard?",
		options: [
			{
				id: "a",
				text: "Port engine ahead, starboard engine astern",
				correct: true,
			},
			{
				id: "b",
				text: "Starboard engine ahead, port engine astern",
				correct: false,
			},
			{ id: "c", text: "Both engines astern", correct: false },
			{
				id: "d",
				text: "Both engines ahead, helm to starboard",
				correct: false,
			},
		],
		explanation:
			"The port (lijevi bok) propeller pushes the port side forward and the starboard (desni bok) one pulls the starboard side back, so the boat turns to starboard almost on the spot.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "pomorstvo-manevriranje-034",
		area: "pomorstvo-manevriranje",
		lesson: "uzlovi",
		level: "common",
		type: "single",
		prompt: "What is true of the bowline (pašnjak)?",
		media: { visual: "knot-steps", props: { knot: "pasnjak" } },
		options: [
			{
				id: "a",
				text: "It makes a loop that does not tighten and is easy to untie",
				correct: true,
			},
			{
				id: "b",
				text: "It joins two ropes of the same thickness and tightens under load",
				correct: false,
			},
			{
				id: "c",
				text: "It is used only to stop a rope in a block",
				correct: false,
			},
			{
				id: "d",
				text: "Under load it tightens so much that it cannot be untied",
				correct: false,
			},
		],
		explanation:
			"The bowline (pašnjak) is a loop that holds, does not slip and does not tighten, and when you take the load off, it unties easily. That is why examiners ask for it most often, so practise it until you can tie it without looking.",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
