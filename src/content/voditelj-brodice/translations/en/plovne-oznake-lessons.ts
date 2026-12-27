import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "balisaza-i-iala",
		area: "plovne-oznake",
		order: 1,
		title: "Buoyage and IALA",
		summary:
			"Why there are marks at sea, who places them and what IALA Region A means.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"**Buoyage** (balisaža) is the system of marks at sea: buoys, beacons, lights and lighthouses. They show you the fairway, dangers and places to orient yourself.\n\nThe rules for marks are coordinated by **IALA**, the international association of lighthouse authorities. In Croatia, marks are placed and maintained by **Plovput** from Split.",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"The world is divided into two **regions**. They differ only in the colour of the left and right sides of the fairway.\n\n- **Region A** (Europe, the Adriatic): **red** to the left, **green** to the right.\n- **Region B** (the Americas, Japan, Korea, the Philippines): the other way round.",
			},
			{
				type: "source-note",
				level: "common",
				markdown: "Lateral and cardinal are types of marks, not regions.",
			},
			{
				type: "table",
				level: "common",
				caption: "Overview only: what you will learn",
				columns: ["Mark", "Where you will learn it"],
				rows: [
					["Lateral (lateralna)", "lesson Lateral marks"],
					["Cardinal (kardinalna)", "lesson Cardinal marks"],
					[
						"Isolated danger (usamljena opasnost)",
						"lesson Isolated danger, safe water and special marks",
					],
					[
						"Safe water (sigurne vode)",
						"lesson Isolated danger, safe water and special marks",
					],
					[
						"Special (posebna)",
						"lesson Isolated danger, safe water and special marks",
					],
					[
						"New danger (nova opasnost)",
						"lesson Isolated danger, safe water and special marks",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Tap a mark and look at its colours, topmark, light and the side to pass on.",
				props: { focus: "all" },
			},
			{
				type: "remember",
				level: "common",
				items: [
					"The Adriatic is in IALA Region A: red to the left, green to the right.",
					"A and B are regions, not types of marks.",
					"Marks in Croatia are placed by Plovput, charts are published by HHI (the Croatian Hydrographic Institute).",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-003" },
		],
		cheatSheet: [
			"Buoyage: the system of marks at sea.",
			"IALA Region A (Adriatic): red to the left, green to the right.",
			"Plovput places and maintains the marks.",
			"Six types: lateral, cardinal, isolated danger, safe water, special, new danger.",
		],
		source: "original",
	},
	{
		slug: "lateralne-oznake",
		area: "plovne-oznake",
		order: 2,
		title: "Lateral marks",
		summary:
			"Red to the left, green to the right: shapes, topmarks, harbour lights and channel junctions.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"Lateral marks (lateralne oznake) mark the **left and right sides** of channels, passages and harbour entrances.\n\nThe sides apply to the **direction of buoyage** (smjer označavanja), which is the direction from the sea towards the harbour. When you enter, you leave red on your left and green on your right. When you leave, it is the other way round.",
			},
			{
				type: "table",
				level: "common",
				caption: "Lateral marks in Region A",
				columns: ["", "Left side", "Right side"],
				rows: [
					["Colour", "red", "green"],
					["Shape", "cylinder, pillar or spar", "cone, pillar or spar"],
					["Topmark", "red cylinder", "green cone, point up"],
					["Light", "red", "green"],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Reverse the direction of travel and see how the side of the passage changes.",
				props: { focus: "lateral" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Harbour lights** follow the same rule. Seen from the sea towards the entrance, the light on the left breakwater is **red** and the one on the right is **green**. You enter between them.",
			},
			{
				type: "example",
				level: "common",
				title: "A trick to remember it",
				markdown:
					"You come home from the sea: red is on your left hand, green on your right. When you leave the harbour, you reverse everything.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Channel junctions** (račvanje kanala): where a channel splits, the mark shows which branch is the main one.\n\n- Red with a wide green band: leave it on your left, the **main channel is on the right**.\n- Green with a wide red band: leave it on your right, the **main channel is on the left**.\n\nTheir light has the rhythm **Fl(2+1)**: two flashes, then one. Ordinary lateral marks may have any rhythm except that one.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"According to the Ordinance on the System of Marking Navigable Waterways (Pravilnik o sustavu obilježavanja plovnih putova, NN 39/20, Art. 33) and the HHI List of Lights (Popis svjetala), **bridges** are marked as follows: the left side of the passage with a red square board and a red light, the right side with a green equilateral triangle (point up) and a green light, and the safest passage with a round board with red and white vertical stripes and a white light. Left and right are determined as for lateral marks: coming from the open sea.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Entering: red to the left, green to the right.",
					"Leaving: the other way round.",
					"Left mark: red cylinder. Right mark: green cone.",
					"Harbour lights seen from the sea: red to the left, green to the right.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-005" },
			{ type: "check", level: "B", questionId: "plovne-oznake-011" },
		],
		cheatSheet: [
			"Direction of buoyage: from the sea towards the harbour.",
			"Left: red, cylinder, red light.",
			"Right: green, cone point up, green light.",
			"Junction: the base colour gives the side, Fl(2+1), main channel on the opposite side.",
		],
		source: "original",
	},
	{
		slug: "kardinalne-oznake",
		area: "plovne-oznake",
		order: 3,
		title: "Cardinal marks",
		summary:
			"Black and yellow marks N, E, S and W: colours, cones, lights and the side to pass on.",
		level: "common",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"A cardinal mark (kardinalna oznaka) stands next to a danger (a shoal, a rock) and tells you **on which side the safe water is**.\n\nThe name of the mark is the side you pass on: you pass a **north** mark to the **north** of it, a south mark to the south, and the same goes for east and west. The north quadrant lies between NW and NE, and the others follow clockwise.",
			},
			{
				type: "visual",
				level: "common",
				visual: "cardinal-quadrant",
				caption:
					"Steer the boat around the danger and watch which mark appears.",
				props: { mode: "explore" },
			},
			{
				type: "table",
				level: "common",
				caption: "The four cardinal marks",
				columns: ["Mark", "Cones on top", "Colours from the top"],
				rows: [
					["North (N)", "both points up", "black above yellow"],
					["East (E)", "base to base", "black, yellow band, black"],
					["South (S)", "both points down", "yellow above black"],
					["West (W)", "point to point", "yellow, black band, yellow"],
				],
			},
			{
				type: "example",
				level: "common",
				title: "Trick: the cones point to the black",
				markdown:
					"Where the points of the cones show, there is the black. North: points up, black on top. South: points down, black at the bottom. West: points towards the middle, black band in the middle. East: points outwards, black at the top and bottom.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **lights** of cardinal marks are always **white** and flash quickly (**Q** or **VQ**, see the lesson Lighthouses and light characteristics). The number of flashes follows a clock face.",
			},
			{
				type: "table",
				level: "B",
				caption: "Lights of cardinal marks",
				columns: ["Mark", "On the clock", "Light"],
				rows: [
					["North", "12", "continuous Q or VQ"],
					["East", "3", "VQ(3) 5s or Q(3) 10s"],
					["South", "6", "VQ(6)+LFl 10s or Q(6)+LFl 15s"],
					["West", "9", "VQ(9) 10s or Q(9) 15s"],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"You pass on the side after which the mark is named.",
					"The points of the cones show where the black is.",
					"White light: 3 flashes east, 6 and a long flash south, 9 west, north without a break.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-020" },
			{ type: "check", level: "B", questionId: "plovne-oznake-022" },
		],
		cheatSheet: [
			"Black and yellow, two black cones on top.",
			"Name = side of the passage (N: you pass to the north).",
			"N points up, S down, E base to base, W point to point.",
			"White light by the clock: N continuous, E 3, S 6 + long flash, W 9.",
		],
		source: "original",
	},
	{
		slug: "ostale-oznake",
		area: "plovne-oznake",
		order: 4,
		title: "Isolated danger, safe water and special marks",
		summary:
			"Marks that are neither lateral nor cardinal, and how to tell them apart by day and by night.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "table",
				level: "common",
				caption: "Other marks by day",
				columns: ["Mark", "Appearance", "Topmark", "Meaning"],
				rows: [
					[
						"Isolated danger (usamljena opasnost)",
						"black with one or more red bands",
						"two black spheres",
						"a small danger surrounded by navigable water",
					],
					[
						"Safe water (sigurne vode)",
						"vertical red and white stripes",
						"one red sphere",
						"the water around the mark is safe",
					],
					[
						"Special mark (posebna oznaka)",
						"yellow, of any shape",
						"yellow X",
						"area for a special purpose",
					],
					[
						"New danger (nova opasnost)",
						"vertical blue and yellow stripes",
						"yellow upright cross",
						"a danger that is not on the charts yet",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "iala-buoy-explorer",
				caption:
					"Compare the topmarks: two spheres, one sphere, an X and a cross.",
				props: { focus: "other" },
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"You can pass an **isolated danger** on any side, but do not pass close to it. Pass a **new danger** in a wide arc: it is not yet plotted on the charts, and it is often a fresh wreck.",
			},
			{
				type: "table",
				level: "B",
				caption: "Other marks by night",
				columns: ["Mark", "Light"],
				rows: [
					["Isolated danger", "white, Fl(2)"],
					[
						"Safe water",
						"white: Iso, Oc, one long flash every 10 s or Morse A",
					],
					[
						"Special mark",
						"yellow, a rhythm that cannot be mistaken for the white lights of other marks",
					],
					[
						"New danger",
						"alternately blue and yellow (1 s each, 0.5 s gap); by decision of the harbour master's office (kapetanija), and racon Morse D",
					],
				],
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Two black spheres: isolated danger (white Fl(2) at night).",
					"Red and white vertical stripes and a red sphere: safe water.",
					"Yellow with a yellow X: special mark.",
					"Blue and yellow with a yellow cross: new danger.",
				],
			},
			{ type: "check", level: "common", questionId: "plovne-oznake-029" },
			{ type: "check", level: "B", questionId: "plovne-oznake-032" },
		],
		cheatSheet: [
			"Isolated danger: black and red, two black spheres, white Fl(2).",
			"Safe water: red and white vertical stripes, red sphere, Iso, Oc, LFl 10s or Mo(A).",
			"Special: yellow, yellow X, yellow light.",
			"New danger: blue and yellow stripes, yellow cross, blue and yellow light.",
		],
		source: "original",
	},
	{
		slug: "karakteristike-svjetla",
		area: "plovne-oznake",
		order: 5,
		title: "Lighthouses and light characteristics",
		summary:
			"How to read a light entry on a chart: colour, rhythm, period, height, range and sectors.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Every navigation light has its own **rhythm**, which you use to recognise it at night. If you mix up two lighthouses, you think you are somewhere you are not. That is why you must know how to read the entry on the chart.\n\nOn Croatian charts the colours are written with Croatian letters, and the rhythm often with the international abbreviation.",
			},
			{
				type: "table",
				level: "B",
				caption: "Colours and rhythms",
				columns: ["Abbreviation", "Meaning"],
				rows: [
					["B / C / Z / Ž", "white / red / green / yellow"],
					["F", "fixed light, without a break"],
					[
						"Fl (HHI: Bl)",
						"flash: light shorter than dark, fewer than 50 a minute",
					],
					["Fl(4)", "a group of four flashes"],
					["LFl (HHI: DBl)", "long flash, at least 2 s"],
					["Oc (HHI: Pk)", "occulting: light longer than dark"],
					["Iso (HHI: Izo)", "isophase: light and dark equal"],
					[
						"Q / VQ (HHI: K / VK)",
						"quick (50 to 79 a minute) / very quick (80 to 159 a minute) flashes",
					],
				],
			},
			{
				type: "example",
				level: "B",
				title: "Reading: B C Bl(2) 8s 14m 12-9M",
				markdown:
					"- **B C**: the light is white and red (in different sectors)\n- **Bl(2)**: flashes in groups of two\n- **8s**: the group repeats every 8 seconds\n- **14m**: the light is 14 m above the sea\n- **12-9M**: white is visible for 12 miles, red for 9 miles",
			},
			{
				type: "visual",
				level: "B",
				visual: "light-characteristic-reader",
				caption: "Type or choose a light entry and watch how it shines.",
				props: { code: "B C Bl(2) 8s 14m 12-9M", showSectors: true },
			},
			{
				type: "text",
				level: "B",
				markdown:
					'**Sectors:** many lights do not have the same colour in all directions. Coloured sectors, usually red, cover shoals and rocks. A sector in which the light cannot be seen is called an obscured sector (zatamnjenje) and is marked "Pot".\n\nA coloured sector can mark a hazard, and a white sector can guide you along a channel. Check your position, hazards and sector limits on the nautical chart before changing course.',
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Order of the entry: colour, rhythm, period, height, range.",
					"Iso: light and dark equal. Oc: more light. Fl: more dark.",
					"Several ranges follow the colours at the start of the entry in order.",
					"If the colour changes, check your position, hazards and sector limits before changing course.",
				],
			},
			{ type: "check", level: "B", questionId: "plovne-oznake-035" },
			{ type: "check", level: "B", questionId: "plovne-oznake-038" },
		],
		cheatSheet: [
			"B white, C red, Z green, Ž yellow.",
			"Fl/Bl flash, Oc/Pk occulting, Iso/Izo isophase, LFl/DBl long flash (2 s or more), Q/K quick, VQ/VK very quick.",
			"Entry: colour, rhythm, period (s), height (m), range (M).",
			"Check sector limits on the chart. “Pot” marks a sector where the light is obscured.",
		],
		source: "original",
	},
];

export default lessons;
