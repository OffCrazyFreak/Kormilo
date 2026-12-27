import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "plovne-oznake-001",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Which IALA region is the Adriatic Sea in?",
		options: [
			{ id: "a", text: "In Region A", correct: true },
			{ id: "b", text: "In Region B", correct: false },
			{
				id: "c",
				text: "The Adriatic has its own special system",
				correct: false,
			},
			{
				id: "d",
				text: "The northern Adriatic is in Region A and the southern in Region B",
				correct: false,
			},
		],
		explanation:
			"All of Europe, including the Adriatic, is in IALA Region A. There the left side of the fairway is red and the right side is green.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-002",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "Who installs and maintains lighthouses and buoys in Croatia?",
		options: [
			{
				id: "a",
				text: "Hydrographic Institute of the Republic of Croatia (Hrvatski hidrografski institut, HHI)",
				correct: false,
			},
			{ id: "b", text: "Plovput from Split", correct: true },
			{ id: "c", text: "Ministry of the Interior", correct: false },
			{ id: "d", text: "Each marina for itself", correct: false },
		],
		explanation:
			"Navigation safety installations (lighthouses, lights and marks) are installed and maintained by Plovput from Split, the Croatian service for aids to navigation. The Hydrographic Institute (Hrvatski hidrografski institut, HHI) publishes charts and manuals.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-003",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt: "What are IALA A and IALA B?",
		options: [
			{
				id: "a",
				text: "Two types of marks: A are lateral, B are cardinal",
				correct: false,
			},
			{
				id: "b",
				text: "Two regions of the world that colour the left and right sides of the fairway differently",
				correct: true,
			},
			{ id: "c", text: "Two categories of boat skipper", correct: false },
			{ id: "d", text: "Day marks and night marks", correct: false },
		],
		explanation:
			"A and B are regions. In Region A (Europe) the left side is red, and in Region B (the Americas, Japan, Korea, the Philippines) the left side is green. Lateral marks (lateralne oznake) and cardinal marks (kardinalne oznake) are types of marks and exist in both regions.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-004",
		area: "plovne-oznake",
		lesson: "balisaza-i-iala",
		level: "common",
		type: "single",
		prompt:
			"What decides which side of the fairway is the left and which is the right?",
		options: [
			{
				id: "a",
				text: "The direction of buoyage (smjer označavanja): when you come from the sea towards a harbour",
				correct: true,
			},
			{ id: "b", text: "The direction of the wind", correct: false },
			{
				id: "c",
				text: "Always looking from north to south",
				correct: false,
			},
			{
				id: "d",
				text: "The way you are heading at that moment",
				correct: false,
			},
		],
		explanation:
			"Lateral marks (lateralne oznake) are placed for the direction of buoyage (smjer označavanja), which is from the sea towards a harbour or upstream along a channel. When you leave a harbour, the sides are reversed.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-005",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"You are entering a harbour and see a red buoy ahead of you. Which side do you leave it on?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "port", direction: "inbound" },
		},
		options: [
			{ id: "a", text: "On your left", correct: true },
			{ id: "b", text: "On your right", correct: false },
			{ id: "c", text: "It makes no difference", correct: false },
			{
				id: "d",
				text: "You do not pass beside it, it marks a no-entry zone",
				correct: false,
			},
		],
		explanation:
			"In Region A a red lateral mark (lateralna oznaka) marks the left side of the fairway when you are entering. Leave it on your left.",
		ruleRef: "IALA Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-006",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"What topmark does a right lateral mark (desna lateralna oznaka) have in Region A?",
		options: [
			{ id: "a", text: "A green cone, point upward", correct: true },
			{ id: "b", text: "A red cylinder", correct: false },
			{ id: "c", text: "Two black spheres", correct: false },
			{ id: "d", text: "A yellow cross (X)", correct: false },
		],
		explanation:
			"The right side is green, and the topmark is a green cone with its point up. The left side has a red cylinder.",
		ruleRef: "IALA Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-007",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"What shape is a left lateral buoy (lijeva lateralna plutača) in Region A?",
		options: [
			{ id: "a", text: "Cone", correct: false },
			{ id: "b", text: "Cylinder (or pillar)", correct: true },
			{ id: "c", text: "Sphere", correct: false },
			{ id: "d", text: "Cross", correct: false },
		],
		explanation:
			"The left mark is a red cylinder (or pillar or spar). The right mark is a green cone (or pillar).",
		ruleRef: "IALA Region A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-008",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"You are leaving a harbour through a channel marked with lateral marks (lateralne oznake). Which side do you leave the green marks on?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "starboard", direction: "outbound" },
		},
		options: [
			{ id: "a", text: "On your right", correct: false },
			{ id: "b", text: "On your left", correct: true },
			{
				id: "c",
				text: "Green marks apply only when entering",
				correct: false,
			},
			{ id: "d", text: "You pass between two green marks", correct: false },
		],
		explanation:
			"The marks are placed for entering. When you leave, everything is reversed: green stays on your left and red on your right.",
		ruleRef: "IALA Region A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-009",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "single",
		prompt:
			"At night you approach a harbour entrance. How are the harbour lights arranged, seen from the sea?",
		options: [
			{ id: "a", text: "Red on the left, green on the right", correct: true },
			{ id: "b", text: "Green on the left, red on the right", correct: false },
			{ id: "c", text: "Both white", correct: false },
			{
				id: "d",
				text: "Yellow on the left, white on the right",
				correct: false,
			},
		],
		explanation:
			"Seen from the sea towards the entrance, the light on the left is red and the light on the right is green. You enter between them.",
		ruleRef: "IALA Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-010",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "common",
		type: "true-false",
		prompt:
			"If a right lateral mark (desna lateralna oznaka) has a light, it is green.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"The light of a lateral mark is the same colour as the mark: a green right mark has a green light, and a red left mark has a red light.",
		ruleRef: "IALA Region A",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-011",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt:
			"You are entering at a fork in a channel and see a red mark with a wide green band. Where is the main channel?",
		media: {
			visual: "iala-buoy-explorer",
			props: { mark: "preferred-channel-starboard", direction: "inbound" },
		},
		options: [
			{
				id: "a",
				text: "To the right, you leave the mark on your left",
				correct: true,
			},
			{
				id: "b",
				text: "To the left, you leave the mark on your right",
				correct: false,
			},
			{ id: "c", text: "Both channels are equally good", correct: false },
			{ id: "d", text: "The mark means the channel is closed", correct: false },
		],
		explanation:
			"The base colour is red, so the mark (preferred channel mark, oznaka račvanja kanala) behaves like a left lateral mark: it stays on your left and the main channel goes to the right. Its light is red, with the rhythm Fl(2+1).",
		ruleRef: "IALA Region A",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-012",
		area: "plovne-oznake",
		lesson: "lateralne-oznake",
		level: "B",
		type: "single",
		prompt: "Which marks are the composite light rhythm Fl(2+1) reserved for?",
		options: [
			{
				id: "a",
				text: "Preferred channel marks (oznake račvanja kanala)",
				correct: true,
			},
			{ id: "b", text: "Cardinal marks (kardinalne oznake)", correct: false },
			{
				id: "c",
				text: "Safe water marks (oznake sigurnih voda)",
				correct: false,
			},
			{ id: "d", text: "All harbour lights", correct: false },
		],
		explanation:
			"Ordinary lateral marks (lateralne oznake) may have any rhythm except Fl(2+1). Only preferred channel marks (oznake račvanja kanala) have that rhythm (two flashes, then one).",
		ruleRef: "IALA Region A",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-013",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt: "What colours are cardinal marks (kardinalne oznake)?",
		options: [
			{ id: "a", text: "Black and yellow", correct: true },
			{ id: "b", text: "Red and white", correct: false },
			{ id: "c", text: "Black and red", correct: false },
			{ id: "d", text: "Blue and yellow", correct: false },
		],
		explanation:
			"All four cardinal marks (kardinalne oznake) are black and yellow. They differ in the arrangement of the colours and in the topmark of two black cones.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-014",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"Which side do you pass the north (N) cardinal mark (sjeverna kardinalna oznaka) on?",
		media: { visual: "cardinal-quadrant", props: { mark: "N" } },
		options: [
			{ id: "a", text: "On its north side", correct: true },
			{ id: "b", text: "On its south side", correct: false },
			{ id: "c", text: "On either side", correct: false },
			{ id: "d", text: "On its east side", correct: false },
		],
		explanation:
			"The name of a cardinal mark (kardinalna oznaka) says where the safe water is. With a north mark the safe water is north of it and the danger is to the south.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-015",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"The topmark is two black cones, both with their points up. Which mark is it?",
		media: {
			visual: "cardinal-quadrant",
			props: { mark: "N" },
		},
		options: [
			{
				id: "a",
				text: "North cardinal mark (sjeverna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "South cardinal mark (južna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "East cardinal mark (istočna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Right lateral mark (desna lateralna oznaka)",
				correct: false,
			},
		],
		explanation:
			"Both points up show north. The south mark has both points down, the east mark has the bases towards each other, and the west mark has the points towards each other.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-016",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"The topmark is two black cones, both with their points down. Which mark is it?",
		options: [
			{
				id: "a",
				text: "North cardinal mark (sjeverna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "b",
				text: "South cardinal mark (južna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "c",
				text: "West cardinal mark (zapadna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Isolated danger mark (usamljena opasnost)",
				correct: false,
			},
		],
		explanation: "Points down show south. The safe water is south of the mark.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-017",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"The mark is black with a wide yellow band in the middle, and the cones on top have their bases towards each other. Which mark is it?",
		media: {
			visual: "cardinal-quadrant",
			props: { mark: "E" },
		},
		options: [
			{
				id: "a",
				text: "West cardinal mark (zapadna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "b",
				text: "East cardinal mark (istočna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "c",
				text: "South cardinal mark (južna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Safe water mark (oznaka sigurnih voda)",
				correct: false,
			},
		],
		explanation:
			"The east mark has the cones base to base (a diamond shape). The points show up and down, so the mark is black at the top and bottom, with a yellow band in the middle.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-018",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"The mark is yellow with a wide black band in the middle, and the cones on top have their points towards each other. Which mark is it?",
		options: [
			{
				id: "a",
				text: "West cardinal mark (zapadna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "East cardinal mark (istočna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "North cardinal mark (sjeverna kardinalna oznaka)",
				correct: false,
			},
			{ id: "d", text: "Special mark (posebna oznaka)", correct: false },
		],
		explanation:
			"The west mark has the cones point to point (an hourglass shape). The points show towards the middle, so the black band is in the middle.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-019",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"A cardinal mark (kardinalna oznaka) is yellow at the top and black at the bottom. Which mark is it?",
		options: [
			{ id: "a", text: "North", correct: false },
			{ id: "b", text: "South", correct: true },
			{ id: "c", text: "East", correct: false },
			{ id: "d", text: "West", correct: false },
		],
		explanation:
			"The points of the cones show where the black is. The south mark has its points down, so the lower part is black and the upper part is yellow. The north mark is the reverse: black at the top, yellow below.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-020",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "common",
		type: "single",
		prompt:
			"You see a south (S) cardinal mark (južna kardinalna oznaka) straight ahead of your bow. How will you pass it safely?",
		media: { visual: "cardinal-quadrant", props: { mark: "S" } },
		options: [
			{ id: "a", text: "I will pass south of the mark", correct: true },
			{ id: "b", text: "I will pass north of the mark", correct: false },
			{
				id: "c",
				text: "I will pass right beside the mark on either side",
				correct: false,
			},
			{ id: "d", text: "I must stop and wait", correct: false },
		],
		explanation:
			"The south mark says the safe water is south of it. The danger is to the north, so you go round the mark on its south side.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-021",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "What colour is the light of cardinal marks (kardinalne oznake)?",
		options: [
			{ id: "a", text: "White", correct: true },
			{ id: "b", text: "Yellow", correct: false },
			{ id: "c", text: "Red", correct: false },
			{ id: "d", text: "Alternately red and green", correct: false },
		],
		explanation:
			"All cardinal marks (kardinalne oznake) have a white light. You tell them apart by the number of quick flashes.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-022",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"At night you see a white light: three very quick flashes, then darkness, every 5 seconds (VQ(3) 5s). Which mark is it?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "VQ(3) 5s", color: "W" },
		},
		options: [
			{
				id: "a",
				text: "East cardinal mark (istočna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "West cardinal mark (zapadna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "South cardinal mark (južna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "d",
				text: "Isolated danger mark (usamljena opasnost)",
				correct: false,
			},
		],
		explanation:
			"The number of flashes follows the clock face: east is at 3 o'clock, so it has 3 flashes. South has 6 (plus a long flash), west has 9, and north flashes without a break.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-023",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt: "Which mark does the light Q(6)+LFl 15s belong to?",
		options: [
			{
				id: "a",
				text: "South cardinal mark (južna kardinalna oznaka)",
				correct: true,
			},
			{
				id: "b",
				text: "East cardinal mark (istočna kardinalna oznaka)",
				correct: false,
			},
			{
				id: "c",
				text: "Preferred channel mark (oznaka račvanja kanala)",
				correct: false,
			},
			{
				id: "d",
				text: "Safe water mark (oznaka sigurnih voda)",
				correct: false,
			},
		],
		explanation:
			"Six quick flashes and one long flash (dugi bljesak) mean south. The long flash is added so that six is not mistaken for three or nine.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-024",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "single",
		prompt:
			"A cardinal mark (kardinalna oznaka) shows quick white flashes without a break. Which mark is it?",
		options: [
			{ id: "a", text: "North", correct: true },
			{ id: "b", text: "East", correct: false },
			{ id: "c", text: "South", correct: false },
			{ id: "d", text: "West", correct: false },
		],
		explanation:
			"North is at 12 o'clock, so there is no group: the mark flashes continuously, Q or VQ.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-025",
		area: "plovne-oznake",
		lesson: "kardinalne-oznake",
		level: "B",
		type: "multi",
		prompt:
			"Which lights can a west (W) cardinal mark (zapadna kardinalna oznaka) have?",
		options: [
			{ id: "a", text: "VQ(9) 10s", correct: true },
			{ id: "b", text: "Q(9) 15s", correct: true },
			{ id: "c", text: "Q(3) 10s", correct: false },
			{ id: "d", text: "VQ(6)+LFl 10s", correct: false },
		],
		explanation:
			"West is at 9 o'clock, so it has a group of 9 flashes: VQ(9) every 10 s or Q(9) every 15 s. Q(3) is east and VQ(6)+LFl is south.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-026",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"What does a mark with two black spheres, one above the other, as its topmark indicate?",
		media: { visual: "iala-buoy-explorer", props: { mark: "isolated-danger" } },
		options: [
			{
				id: "a",
				text: "An isolated danger (usamljena opasnost)",
				correct: true,
			},
			{ id: "b", text: "Safe water (sigurne vode)", correct: false },
			{ id: "c", text: "An anchorage", correct: false },
			{ id: "d", text: "A harbour entrance", correct: false },
		],
		explanation:
			"Two black spheres stand on an isolated danger mark (oznaka usamljene opasnosti). The body is black with one or more wide red bands.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-027",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"A buoy with vertical red and white stripes and a red sphere on top marks:",
		options: [
			{
				id: "a",
				text: "Safe water (sigurne vode) around the mark, e.g. the start of a fairway",
				correct: true,
			},
			{ id: "b", text: "A new danger (nova opasnost)", correct: false },
			{ id: "c", text: "The left side of a channel", correct: false },
			{ id: "d", text: "A no-navigation zone", correct: false },
		],
		explanation:
			"A safe water mark (oznaka sigurnih voda) says that the water around it is safe. It often stands at the approach to a fairway or in the middle of one.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-028",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt: "A yellow buoy with a yellow X-shaped cross on top is:",
		options: [
			{
				id: "a",
				text: "A special mark (posebna oznaka), e.g. the limit of a bathing area or of a special-purpose zone",
				correct: true,
			},
			{ id: "b", text: "A new danger mark (nova opasnost)", correct: false },
			{ id: "c", text: "A cardinal mark (kardinalna oznaka)", correct: false },
			{
				id: "d",
				text: "A safe water mark (oznaka sigurnih voda)",
				correct: false,
			},
		],
		explanation:
			"Special marks (posebne oznake) are yellow, with a yellow X on top and a yellow light. They mark areas of special purpose, not a route to sail.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-029",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "single",
		prompt:
			"A mark with vertical blue and yellow stripes and a yellow upright cross on top marks:",
		media: { visual: "iala-buoy-explorer", props: { mark: "new-danger" } },
		options: [
			{
				id: "a",
				text: "A new danger (nova opasnost) that is not yet on the charts, e.g. a fresh wreck",
				correct: true,
			},
			{ id: "b", text: "A diver under water", correct: false },
			{ id: "c", text: "The limit of a bathing area", correct: false },
			{ id: "d", text: "The main channel at a fork", correct: false },
		],
		explanation:
			"A blue and yellow mark with an upright yellow cross marks a new danger (nova opasnost). Its light alternates blue and yellow. Keep clear of it, because the danger is not yet on the charts.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-030",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "common",
		type: "true-false",
		prompt:
			"You can sail around an isolated danger mark (oznaka usamljene opasnosti) on all sides, but at a safe distance.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"An isolated danger (usamljena opasnost) is a small danger (a rock, a wreck) surrounded by navigable water. You can go round it on any side, but do not pass close to it.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-031",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt:
			"What light does an isolated danger mark (oznaka usamljene opasnosti) have?",
		options: [
			{ id: "a", text: "White, a group of two flashes, Fl(2)", correct: true },
			{ id: "b", text: "Red, Fl(2+1)", correct: false },
			{ id: "c", text: "Yellow, any rhythm", correct: false },
			{ id: "d", text: "White isophase (izofazno)", correct: false },
		],
		explanation:
			"The two flashes recall the two spheres on top. A safe water mark (oznaka sigurnih voda) has a white isophase (izofazno) light.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-032",
		area: "plovne-oznake",
		lesson: "ostale-oznake",
		level: "B",
		type: "single",
		prompt: "What light can a safe water mark (oznaka sigurnih voda) have?",
		options: [
			{ id: "a", text: "White isophase (izofazno, Iso)", correct: true },
			{ id: "b", text: "White VQ(3) 5s", correct: false },
			{ id: "c", text: "Red Fl(2+1)", correct: false },
			{ id: "d", text: "Yellow Q", correct: false },
		],
		explanation:
			"A safe water mark (oznaka sigurnih voda) has a white light that clearly differs from the lights of dangers: isophase (izofazno), occulting (prekidno, Oc), one long flash every 10 s, or Morse A.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-033",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			'The light characteristic (karakteristika svjetla) of a lighthouse is B C Bl(4) 10s 21m 15-10M. What does "10s" mean?',
		media: {
			visual: "light-characteristic-reader",
			props: { code: "B C Bl(4) 10s 21m 15-10M" },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "The whole group of four flashes repeats every 10 seconds",
				correct: true,
			},
			{ id: "b", text: "Each flash lasts 10 seconds", correct: false },
			{ id: "c", text: "The light can be seen for 10 miles", correct: false },
			{
				id: "d",
				text: "There are 10 seconds of darkness between two flashes",
				correct: false,
			},
		],
		explanation:
			'A number with "s" is the period: the time from the start of one group of flashes to the start of the next.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-034",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			'In the characteristic B C Bl(4) 10s 21m 15-10M, what does "21m" mean?',
		options: [
			{ id: "a", text: "The height of the light above the sea", correct: true },
			{
				id: "b",
				text: "The depth of the sea below the lighthouse",
				correct: false,
			},
			{ id: "c", text: "The distance from the coast", correct: false },
			{
				id: "d",
				text: "The height of the tower from the ground",
				correct: false,
			},
		],
		explanation:
			'A number with "m" is the height of the light above the sea surface in metres. The higher the light, the greater the distance it can be seen from.',
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-035",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			'In the characteristic B C Bl(4) 10s 21m 15-10M, what does "15-10M" mean?',
		options: [
			{
				id: "a",
				text: "The white light can be seen for 15 miles, the red one for 10 miles",
				correct: true,
			},
			{
				id: "b",
				text: "The light works from 15 to 10 o'clock",
				correct: false,
			},
			{
				id: "c",
				text: "The sector of the light is from 15° to 10°",
				correct: false,
			},
			{
				id: "d",
				text: "The lighthouse is 15 m high and 10 m wide",
				correct: false,
			},
		],
		explanation:
			"M is the nautical mile. The numbers follow the order of the colours at the start: the first (15) is for white (B, bijelo), the second (10) for red (C, crveno).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-036",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"What does an isophase light (izofazno svjetlo) mean (Iso, on Croatian charts Izo)?",
		options: [
			{ id: "a", text: "Light and darkness last equally long", correct: true },
			{
				id: "b",
				text: "The light burns continuously without a break",
				correct: false,
			},
			{ id: "c", text: "The light changes colour", correct: false },
			{ id: "d", text: "The light flashes very quickly", correct: false },
		],
		explanation:
			"With Iso 4s the light is on for 2 s and dark for 2 s, and this repeats.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "plovne-oznake-037",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt: "How does an occulting light (prekidno svjetlo, Oc) behave?",
		options: [
			{
				id: "a",
				text: "The light lasts longer than the darkness, so a short period of darkness interrupts it from time to time",
				correct: true,
			},
			{
				id: "b",
				text: "The darkness lasts longer than the light, so you see short flashes",
				correct: false,
			},
			{ id: "c", text: "Light and darkness last equally long", correct: false },
			{ id: "d", text: "The light goes out in fog", correct: false },
		],
		explanation:
			"An occulting light (prekidno svjetlo, Oc) is the opposite of a flashing light (Fl): with Oc the light prevails, with Fl the darkness does.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "plovne-oznake-038",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			"At night you approach a lighthouse in its white sector. The light suddenly turns red. What do you do?",
		media: {
			visual: "light-characteristic-reader",
			props: { code: "B C Bl(4) 10s 21m 15-10M", showSectors: true },
			revealOnly: true,
		},
		options: [
			{
				id: "a",
				text: "Check your position, hazards and sector limits on the nautical chart before changing course.",
				correct: true,
			},
			{
				id: "b",
				text: "You carry on on the same course, the colour does not matter",
				correct: false,
			},
			{
				id: "c",
				text: "You speed up to get past as soon as possible",
				correct: false,
			},
			{
				id: "d",
				text: "You sail straight towards the lighthouse",
				correct: false,
			},
		],
		explanation:
			"A coloured sector can mark a hazard, and a white sector can guide you along a channel. Check your position, hazards and sector limits on the nautical chart before changing course.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-039",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "true-false",
		prompt: "A long flash (dugi bljesak, LFl) lasts at least 2 seconds.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"By the IALA definition, a long flash (dugi bljesak) lasts at least 2 seconds.",
		ruleRef: "IALA Maritime Buoyage System",
		difficulty: 2,
		source: "original",
	},
	{
		id: "plovne-oznake-040",
		area: "plovne-oznake",
		lesson: "karakteristike-svjetla",
		level: "B",
		type: "single",
		prompt:
			'On the chart, a part of a circle around a lighthouse is bounded by dashed lines and marked "Pot". What does this mean?',
		options: [
			{
				id: "a",
				text: "The light cannot be seen in that sector (obscured sector, sektor zatamnjenja)",
				correct: true,
			},
			{
				id: "b",
				text: "The light is strongest in that sector",
				correct: false,
			},
			{ id: "c", text: "There is an anchorage there", correct: false },
			{ id: "d", text: "There is a submarine cable there", correct: false },
		],
		explanation:
			'"Pot" is an obscured sector (sektor zatamnjenja): you will not see the light from that direction, usually because land blocks it.',
		difficulty: 3,
		source: "original",
	},
];

export default questions;
