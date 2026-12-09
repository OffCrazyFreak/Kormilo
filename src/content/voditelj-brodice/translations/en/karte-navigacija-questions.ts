import type { IQuestion } from "@/content/types";

const questions: IQuestion[] = [
	{
		id: "karte-navigacija-001",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Who publishes the official nautical charts in Croatia?",
		options: [
			{
				id: "a",
				text: "The Croatian Hydrographic Institute (Hrvatski hidrografski institut, HHI) in Split",
				correct: true,
			},
			{ id: "b", text: "Plovput d.o.o.", correct: false },
			{
				id: "c",
				text: "The harbour master's office (Lučka kapetanija)",
				correct: false,
			},
			{
				id: "d",
				text: "The State Hydrometeorological Institute (Državni hidrometeorološki zavod)",
				correct: false,
			},
		],
		explanation:
			"The HHI in Split publishes the charts, the Sailing Directions (Peljar), the List of Lights and Fog Signals (Popis svjetala i signala za maglu) and the Notices to Mariners (Oglasi za pomorce). Plovput sets up and maintains the marks and lights at sea.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-002",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"A chart has a scale of 1:100 000. How long is 1 cm on the chart in real life?",
		options: [
			{ id: "a", text: "100 m", correct: false },
			{ id: "b", text: "1 km", correct: true },
			{ id: "c", text: "10 km", correct: false },
			{ id: "d", text: "1 nautical mile", correct: false },
		],
		explanation:
			"1 cm on the chart is 100 000 cm in real life, which is 1000 m, or 1 km.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-003",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "Which of these charts shows the most detail?",
		options: [
			{ id: "a", text: "A chart at a scale of 1:1 000 000", correct: false },
			{ id: "b", text: "A chart at a scale of 1:300 000", correct: false },
			{ id: "c", text: "A chart at a scale of 1:100 000", correct: false },
			{ id: "d", text: "A harbour plan at a scale of 1:5 000", correct: true },
		],
		explanation:
			"The smaller the number after the colon, the larger the scale of the chart: it covers a smaller area but shows more detail. Harbour plans (planovi luka) have the largest scale.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-004",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"What does a dotted circle with a small cross in the middle mean on a chart?",
		options: [
			{
				id: "a",
				text: "An underwater rock of unknown depth, dangerous to navigation",
				correct: true,
			},
			{ id: "b", text: "An anchorage", correct: false },
			{ id: "c", text: "A no-fishing zone", correct: false },
			{
				id: "d",
				text: "The place where a submarine cable is laid",
				correct: false,
			},
		],
		explanation:
			"A dotted circle with a small cross is an underwater rock of unknown depth, dangerous to navigation. Go round it in a wide arc with your boat (brodica).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-005",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "multi",
		prompt:
			"Which seabed marks on the chart show a good seabed for anchoring? Select all the correct answers.",
		options: [
			{ id: "a", text: "M (mud)", correct: true },
			{ id: "b", text: "P (sand)", correct: true },
			{ id: "c", text: "K (stones)", correct: false },
			{ id: "d", text: "Hr (rock)", correct: false },
		],
		explanation:
			"An anchor digs well into mud (mulj) and sand (pijesak) and holds. On stones and rock it slides or snags, so it is hard to pull up.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-006",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"You have a chart bought a few years ago that nobody has corrected. What applies?",
		options: [
			{
				id: "a",
				text: "You may use it, because the sea and the coast do not change",
				correct: false,
			},
			{
				id: "b",
				text: "It is not reliable until you correct it from the Notices to Mariners",
				correct: true,
			},
			{
				id: "c",
				text: "It is valid only for daytime navigation",
				correct: false,
			},
			{
				id: "d",
				text: "It is valid if the scale is larger than 1:100 000",
				correct: false,
			},
		],
		explanation:
			"Lights, buoys, cables and breakwaters change. A chart is corrected from the Notices to Mariners (Oglasi za pomorce, OZP), otherwise it is not fit for navigation.",
		ruleRef: "Notices to Mariners (Oglasi za pomorce), HHI",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-007",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: 'The chart shows "V pl" next to a bay. What does it mean?',
		options: [
			{
				id: "a",
				text: "See plan: a view of that place at a larger scale exists",
				correct: true,
			},
			{
				id: "b",
				text: "High tide: the place is shallow at low tide",
				correct: false,
			},
			{ id: "c", text: "Berths for vessels", correct: false },
			{ id: "d", text: "Military area, navigation prohibited", correct: false },
		],
		explanation:
			'"V pl" points to a plan (plan), a more detailed view of a small area (harbour, passage, bay). If a number follows the abbreviation, it is the number of the plan you need to get.',
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-008",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"What does a winding purple-red (magenta) line in the sea mean on a nautical chart?",
		options: [
			{ id: "a", text: "A ferry line", correct: false },
			{ id: "b", text: "A submarine cable", correct: true },
			{ id: "c", text: "The limit of the territorial sea", correct: false },
			{ id: "d", text: "A recommended route for small boats", correct: false },
		],
		explanation:
			"A winding magenta line is a submarine cable (power, telephone). A submarine pipeline is drawn as a dashed magenta line with a label, for example Oil or Gas.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-009",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"What is prohibited where a submarine cable or pipeline is drawn on the chart?",
		options: [
			{ id: "a", text: "Sailing at night", correct: false },
			{ id: "b", text: "Swimming and diving", correct: false },
			{ id: "c", text: "Anchoring and trawling", correct: true },
			{ id: "d", text: "Sailing faster than 5 knots", correct: false },
		],
		explanation:
			"An anchor or a trawl can catch on the installation on the seabed and damage it. That is why anchoring, trawling and similar activities are prohibited there.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-010",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"On the shore you see a white board with a black anchor drawn upside down. What does it mean?",
		options: [
			{ id: "a", text: "There is an anchorage here", correct: false },
			{
				id: "b",
				text: "Anchoring prohibited, an underwater installation starts here",
				correct: true,
			},
			{ id: "c", text: "A mooring place for boats", correct: false },
			{ id: "d", text: "A place to refuel", correct: false },
		],
		explanation:
			"At each end of a submarine cable or pipeline there is a white board with a black upside-down anchor. You can see it from the sea, and it means anchoring is prohibited.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-011",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "single",
		prompt:
			"What does an anchor next to a flame symbol inside a dashed frame mean on a chart?",
		options: [
			{
				id: "a",
				text: "An anchorage for ships carrying dangerous cargo",
				correct: true,
			},
			{ id: "b", text: "An anchorage for boats only", correct: false },
			{ id: "c", text: "No anchoring", correct: false },
			{
				id: "d",
				text: "An anchorage for use during the bora (bura)",
				correct: false,
			},
		],
		explanation:
			"An anchor and a flame symbol in a dashed frame mark an anchorage for ships with dangerous cargo. An anchor alone in a frame is an anchorage in general, a black upright anchor is an anchorage, and a crossed-out anchor means anchoring is prohibited.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-012",
		area: "karte-navigacija",
		lesson: "znakovi-na-karti",
		level: "common",
		type: "true-false",
		prompt:
			"A black upright anchor at sea on a chart means anchoring is prohibited.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"A black upright anchor is an anchorage, a place where you may anchor. A crossed-out anchor marks a ban on anchoring on the chart.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-013",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "How many metres are there in one nautical mile?",
		options: [
			{ id: "a", text: "1000 m", correct: false },
			{ id: "b", text: "1609 m", correct: false },
			{ id: "c", text: "1852 m", correct: true },
			{ id: "d", text: "1952 m", correct: false },
		],
		explanation:
			"A nautical mile (nautička milja) is 1852 m and equals one minute of latitude. 1609 m is the land mile (English mile).",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-014",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"Where on the chart do you read off the distance you have set on your dividers?",
		options: [
			{
				id: "a",
				text: "On the latitude scale, along the left or right edge of the chart",
				correct: true,
			},
			{
				id: "b",
				text: "On the longitude scale, along the top or bottom edge of the chart",
				correct: false,
			},
			{ id: "c", text: "On the compass rose", correct: false },
			{
				id: "d",
				text: "With a ruler in centimetres, then convert it using the scale",
				correct: false,
			},
		],
		explanation:
			"One minute of latitude is one nautical mile, so you move the spread of the dividers to the side latitude scale and read off the miles and cables.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-015",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt: "Why do you not measure distance on the longitude scale?",
		options: [
			{
				id: "a",
				text: "Because the longitude scale is in kilometres",
				correct: false,
			},
			{
				id: "b",
				text: "Because a minute of longitude is not equal to a mile, it gets smaller towards the poles",
				correct: true,
			},
			{
				id: "c",
				text: "Because the longitude scale is used only to measure depth",
				correct: false,
			},
			{
				id: "d",
				text: "You may; both scales give the same result",
				correct: false,
			},
		],
		explanation:
			"The meridians come closer together towards the poles, so in the Adriatic a minute of longitude is less than a mile. Only a minute of latitude is always one mile.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-016",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"A boat has covered 18 nautical miles in 3 hours. What is its average speed?",
		options: [
			{ id: "a", text: "3 knots", correct: false },
			{ id: "b", text: "6 knots", correct: true },
			{ id: "c", text: "9 knots", correct: false },
			{ id: "d", text: "54 knots", correct: false },
		],
		explanation:
			"Speed is distance divided by time: 18 miles in 3 hours is 6 miles per hour, which is 6 knots.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-017",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"It is 15 nautical miles to the harbour and you are sailing at 6 knots. How long will it take you?",
		options: [
			{ id: "a", text: "1 hour 30 minutes", correct: false },
			{ id: "b", text: "2 hours 15 minutes", correct: false },
			{ id: "c", text: "2 hours 30 minutes", correct: true },
			{ id: "d", text: "3 hours", correct: false },
		],
		explanation:
			"Time is distance divided by speed: 15 / 6 = 2.5 hours, which is 2 hours 30 minutes.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-018",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "true-false",
		prompt:
			"For any point in the Adriatic, the latitude is north (N) and the longitude is east (E).",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"The Adriatic is north of the equator and east of Greenwich, so the latitude is always N and the longitude is always E.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-019",
		area: "karte-navigacija",
		lesson: "koordinate-i-udaljenost",
		level: "common",
		type: "single",
		prompt:
			"The spread of the dividers on the latitude scale covers 43° 10.0' to 43° 14.5'. What is the distance?",
		options: [
			{ id: "a", text: "0.45 nautical miles", correct: false },
			{ id: "b", text: "4.5 nautical miles", correct: true },
			{ id: "c", text: "4.5 kilometres", correct: false },
			{ id: "d", text: "45 nautical miles", correct: false },
		],
		explanation:
			"The difference is 4.5 minutes of latitude. Each minute of latitude is one mile, so the distance is 4.5 miles (4 miles and 5 cables).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-020",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "What is a ship's course?",
		options: [
			{
				id: "a",
				text: "The angle between the meridian (the direction of north) and the ship's fore-and-aft line, measured clockwise",
				correct: true,
			},
			{
				id: "b",
				text: "The angle between the ship's fore-and-aft line and the direction to some object",
				correct: false,
			},
			{
				id: "c",
				text: "The distance from the departure harbour to the arrival harbour",
				correct: false,
			},
			{
				id: "d",
				text: "The angle between the wind direction and the bow",
				correct: false,
			},
		],
		explanation:
			"The course (kurs) is the direction in which the ship is heading, expressed as the angle from north to the bow, from 0 to 360 degrees clockwise.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-021",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"You are sailing on a course of 135°. Which direction is the boat heading?",
		media: {
			visual: "compass-course-calculator",
			props: { mode: "course", trueCourse: 135 },
		},
		options: [
			{ id: "a", text: "Towards the north-east (NE)", correct: false },
			{ id: "b", text: "Towards the south-east (SE)", correct: true },
			{ id: "c", text: "Towards the south-west (SW)", correct: false },
			{ id: "d", text: "Towards the north-west (NW)", correct: false },
		],
		explanation:
			"135° is in the second quadrant (from 90° to 180°), exactly between east and south, so it is south-east.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-022",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "How do you read off the course between two points on the chart?",
		options: [
			{
				id: "a",
				text: "Measure the distance with the dividers and read it on the latitude scale",
				correct: false,
			},
			{
				id: "b",
				text: "Place one set square along the course line, slide it with the other to the centre of the compass rose and read the angle on the edge of the rose",
				correct: true,
			},
			{
				id: "c",
				text: "Read it off the longitude scale",
				correct: false,
			},
			{
				id: "d",
				text: "The course cannot be read from the chart, only from the compass",
				correct: false,
			},
		],
		explanation:
			"The two navigation set squares are used to move the course line in parallel to the nearest rose. You read the angle in degrees at the edge of the rose.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-023",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: 'What do the terms "northerly wind" and "northerly current" mean?',
		options: [
			{ id: "a", text: "Both come from the north", correct: false },
			{ id: "b", text: "Both go towards the north", correct: false },
			{
				id: "c",
				text: "The wind blows from the north, and the current flows towards the north",
				correct: true,
			},
			{
				id: "d",
				text: "The wind blows towards the north, and the current comes from the north",
				correct: false,
			},
		],
		explanation:
			"A wind is named after the direction it comes from, a current after the direction it flows to. So the same name differs by 180°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-024",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt: "What is a bearing (azimut)?",
		options: [
			{
				id: "a",
				text: "The angle from north to the direction towards an object, measured clockwise",
				correct: true,
			},
			{
				id: "b",
				text: "The angle between the bow and the stern",
				correct: false,
			},
			{
				id: "c",
				text: "The height of an object above the sea",
				correct: false,
			},
			{
				id: "d",
				text: "The difference between the true course and the compass course",
				correct: false,
			},
		],
		explanation:
			"A bearing (azimut) is the direction towards an object (lighthouse, headland, church) seen from north. The course is the direction of your bow.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-025",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"You are sailing on a course of 090° (towards the east) and a strong wind blows from the north. What will happen if you do not correct anything?",
		options: [
			{
				id: "a",
				text: "The wind will push you towards the south",
				correct: true,
			},
			{
				id: "b",
				text: "The wind will push you towards the north",
				correct: false,
			},
			{ id: "c", text: "You will only slow down", correct: false },
			{ id: "d", text: "You will only speed up", correct: false },
		],
		explanation:
			"A wind on the beam pushes the boat (brodica) sideways, in the direction it blows towards. A northerly wind blows towards the south, so it pushes you south of the course line.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-026",
		area: "karte-navigacija",
		lesson: "kurs-i-azimut",
		level: "common",
		type: "single",
		prompt:
			"You sail from point A to point B on a course of 045°. What course do you take to return from B to A?",
		options: [
			{ id: "a", text: "135°", correct: false },
			{ id: "b", text: "225°", correct: true },
			{ id: "c", text: "315°", correct: false },
			{ id: "d", text: "045°", correct: false },
		],
		explanation:
			"The reciprocal course (povratni kurs) is the opposite course and differs by 180°: 45 + 180 = 225°.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-027",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "What is variation?",
		options: [
			{
				id: "a",
				text: "The deflection of the compass needle caused by the Earth's magnetism, the difference between true north and magnetic north",
				correct: true,
			},
			{
				id: "b",
				text: "The deflection of the compass needle caused by iron and electrics on the boat itself",
				correct: false,
			},
			{
				id: "c",
				text: "An error caused by the rolling of the boat",
				correct: false,
			},
			{
				id: "d",
				text: "The difference between the course and the bearing",
				correct: false,
			},
		],
		explanation:
			"Variation (varijacija) comes from the Earth: magnetic north is not in the same place as true (geographic) north. It is written next to the rose on the chart.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-028",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt: "What causes compass deviation?",
		options: [
			{ id: "a", text: "The Earth's magnetic field", correct: false },
			{
				id: "b",
				text: "The boat's own magnetism (engine, iron, electrics)",
				correct: true,
			},
			{ id: "c", text: "Sea currents", correct: false },
			{
				id: "d",
				text: "The temperature of the liquid in the boiler",
				correct: false,
			},
		],
		explanation:
			"Deviation (devijacija) is a deflection caused by magnetic masses and electric currents on board. It changes with the course, so a deviation table (tablica devijacije) is drawn up for the vessel.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-029",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "single",
		prompt:
			"The true course from the chart is 090°. The variation is +3° (east) and the deviation on that course is -2° (west). Which compass course do you steer?",
		media: {
			visual: "compass-course-calculator",
			props: {
				mode: "variation-deviation",
				trueCourse: 90,
				variation: 3,
				deviation: -2,
			},
			revealOnly: true,
		},
		options: [
			{ id: "a", text: "085°", correct: false },
			{ id: "b", text: "089°", correct: true },
			{ id: "c", text: "091°", correct: false },
			{ id: "d", text: "095°", correct: false },
		],
		explanation:
			"From the true course (pravi kurs) subtract the variation (varijacija): 90 - 3 = 87° (magnetic). Then subtract the deviation (devijacija): 87 - (-2) = 89° (compass).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-030",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "true-false",
		prompt: "Compass deviation is the same on all courses.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"When the ship turns, the position of its magnetic masses relative to the needle changes, so the deviation changes too. That is why the deviation table has a value for each course.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-031",
		area: "karte-navigacija",
		lesson: "magnetski-kompas",
		level: "B",
		type: "multi",
		prompt:
			"Which objects must you not leave near the magnetic compass? Select all the correct answers.",
		options: [
			{ id: "a", text: "A mobile phone", correct: true },
			{ id: "b", text: "Steel tools (spanner, screwdriver)", correct: true },
			{ id: "c", text: "A plastic water bottle", correct: false },
			{ id: "d", text: "A cotton towel", correct: false },
		],
		explanation:
			"Iron, magnets and electronics (the speakers in a mobile phone) deflect the needle and create additional deviation. Plastic and fabric do not affect the compass.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-032",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"You have measured bearings to two known objects at the same time and plotted them on the chart. Where is your position?",
		options: [
			{
				id: "a",
				text: "At the intersection of the two bearing lines",
				correct: true,
			},
			{
				id: "b",
				text: "Halfway between the two objects",
				correct: false,
			},
			{ id: "c", text: "At the nearer object", correct: false },
			{
				id: "d",
				text: "On the course line, one mile from the shore",
				correct: false,
			},
		],
		explanation:
			"Each bearing (azimut) line is a line on which you are located. The boat (brodica) is on both lines at the same time only at their intersection.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-033",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt:
			"At 10:00 a lighthouse is 45° on the bow, and at 10:30 it is exactly abeam (90°). You are sailing at 8 knots. How far are you from the lighthouse at 10:30?",
		options: [
			{ id: "a", text: "2 nautical miles", correct: false },
			{ id: "b", text: "4 nautical miles", correct: true },
			{ id: "c", text: "8 nautical miles", correct: false },
			{
				id: "d",
				text: "It cannot be determined without radar",
				correct: false,
			},
		],
		explanation:
			"By the 45° and 90° rule, the distance run between the two observations equals the distance from the object when it is abeam. In half an hour at 8 knots you cover 4 miles.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-034",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "single",
		prompt: "What do you get a dead-reckoning (DR) position from?",
		options: [
			{ id: "a", text: "From two simultaneous bearings", correct: false },
			{
				id: "b",
				text: "From the known course, speed and time elapsed since the last reliable position",
				correct: true,
			},
			{ id: "c", text: "Only from a GPS device", correct: false },
			{
				id: "d",
				text: "From the depth read on the echo sounder",
				correct: false,
			},
		],
		explanation:
			"A dead-reckoning position (zbrojena pozicija) is a calculation: from the last reliable point you plot the course and the distance (speed times time). If you also take the wind and the current into account, you get an estimated position (procijenjena pozicija).",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-035",
		area: "karte-navigacija",
		lesson: "odredivanje-pozicije",
		level: "B",
		type: "true-false",
		prompt:
			"A bearing measured with a magnetic compass may be plotted on the chart straight away, without correction.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"The chart is oriented to true north. You first correct a compass bearing for deviation and variation, and only then draw it.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-036",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt: "How does an echo sounder determine the depth?",
		options: [
			{
				id: "a",
				text: "It measures the water pressure at the bottom of the boat",
				correct: false,
			},
			{
				id: "b",
				text: "It sends an ultrasonic pulse and measures the time until the echo returns from the seabed",
				correct: true,
			},
			{ id: "c", text: "It reads the depth from a satellite", correct: false },
			{ id: "d", text: "It lowers a weight on a line", correct: false },
		],
		explanation:
			"The device measures the time the pulse takes to reach the seabed and return, divides it by two and multiplies it by the speed of sound in water (about 1500 m/s). It shows the depth below the keel or the transducer.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-037",
		area: "karte-navigacija",
		lesson: "elektronicka-pomagala",
		level: "B",
		type: "single",
		prompt:
			"A sea current of 2 knots is coming against your bow. The log, which measures speed through the water, shows 6 knots. What speed over the ground does the GPS show?",
		options: [
			{ id: "a", text: "4 knots", correct: true },
			{ id: "b", text: "6 knots", correct: false },
			{ id: "c", text: "8 knots", correct: false },
			{ id: "d", text: "2 knots", correct: false },
		],
		explanation:
			"A current from ahead takes away its own speed: 6 - 2 = 4 knots over the ground. The log through the water does not see the current, the GPS does.",
		difficulty: 3,
		source: "original",
	},
	{
		id: "karte-navigacija-038",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"In which publication do you look for a description of a harbour, anchorages, entry instructions and where you can get fuel?",
		options: [
			{ id: "a", text: "In the Sailing Directions (Peljar)", correct: true },
			{
				id: "b",
				text: "In the Tide Tables (Tablice morskih mijena)",
				correct: false,
			},
			{ id: "c", text: "In the Radio Services (Radio-služba)", correct: false },
			{
				id: "d",
				text: "In the Catalogue of Nautical Charts (Katalog pomorskih karata)",
				correct: false,
			},
		],
		explanation:
			"The Sailing Directions (Peljar; for example Peljar Jadranskog mora, the Adriatic Sea pilot, or Peljar za male brodove, the pilot for small vessels) are a guide to harbours, bays, channels and anchorages, with instructions for navigation and supplies.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-039",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"Where will you find the height, range, colour and sectors of a lighthouse?",
		options: [
			{
				id: "a",
				text: "In the List of Lights and Fog Signals (Popis svjetala i signala za maglu)",
				correct: true,
			},
			{
				id: "b",
				text: "In the Notices to Mariners (Oglasi za pomorce)",
				correct: false,
			},
			{ id: "c", text: "In the Radio Services (Radio-služba)", correct: false },
			{
				id: "d",
				text: "In the Tide Tables (Tablice morskih mijena)",
				correct: false,
			},
		],
		explanation:
			"The List of Lights and Fog Signals (Popis svjetala i signala za maglu) gives, for each light, its number, position, height, colour, period, range, sectors and the fog signal, if it has one.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-040",
		area: "karte-navigacija",
		lesson: "nauticke-publikacije",
		level: "B",
		type: "single",
		prompt:
			"What are the Notices to Mariners (Oglasi za pomorce, OZP) used for?",
		options: [
			{ id: "a", text: "For selling and renting boats", correct: false },
			{
				id: "b",
				text: "For correcting charts and manuals, e.g. a new or discontinued light, a new buoy",
				correct: true,
			},
			{
				id: "c",
				text: "For the weather forecast for the Adriatic",
				correct: false,
			},
			{
				id: "d",
				text: "For the list of exam dates at the harbour master's offices",
				correct: false,
			},
		],
		explanation:
			"The OZP are issued regularly (monthly) and report changes: new or discontinued lights, installations, buoys, breakwaters. Corrections can be temporary or permanent.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "karte-navigacija-041",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt: "What do the numbers written in the sea mean on a nautical chart?",
		options: [
			{ id: "a", text: "Sea depths", correct: true },
			{ id: "b", text: "Wave heights", correct: false },
			{ id: "c", text: "Distances in nautical miles", correct: false },
			{ id: "d", text: "The strength of the sea current", correct: false },
		],
		explanation:
			"The numbers in the sea are depths, and the numbers on land are heights. Next to the depths there are often letters that say what the seabed is like.",
		difficulty: 1,
		source: "original",
	},
	{
		id: "karte-navigacija-042",
		area: "karte-navigacija",
		lesson: "pomorska-karta",
		level: "common",
		type: "single",
		prompt:
			"In what unit are the depths on a chart, and where do you check this?",
		options: [
			{
				id: "a",
				text: "In metres, as stated in the heading of the chart",
				correct: true,
			},
			{
				id: "b",
				text: "In nautical miles, as stated in the heading of the chart",
				correct: false,
			},
			{
				id: "c",
				text: "In metres, as written next to each number",
				correct: false,
			},
			{
				id: "d",
				text: "In feet, as written on the latitude scale",
				correct: false,
			},
		],
		explanation:
			"Depths are in metres, and the unit is stated in the heading of the chart, next to the title. Always check the heading before you read the depths.",
		difficulty: 1,
		source: "original",
	},
];

export default questions;
