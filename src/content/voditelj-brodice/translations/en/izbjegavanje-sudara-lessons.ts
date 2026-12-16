import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "osmatranje-i-rizik-sudara",
		area: "izbjegavanje-sudara",
		order: 1,
		title: "Look-out and risk of collision",
		summary: "How to spot danger in time and how to react correctly.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"The rules for preventing collisions (COLREG) apply to every vessel at sea, from a pedalo to a tanker. Before the question of who has priority come three basic duties: **keep a look-out** (osmatranje), **go at a safe speed** (sigurna brzina) and **judge whether there is a risk of collision** (rizik sudara).",
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**Keeping a look-out** means watching and listening all around you all the time, and using everything you have (radar, VHF). Most collisions of small vessels happen because someone simply was not looking.\n\n**Safe speed** is a speed at which you can turn or stop in time. It depends on visibility, traffic, wind, sea and your vessel. There is no single number that always applies.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"Watch the bearing to the other vessel: if it does not change, the courses lead to the same point.",
				props: { focus: "constant-bearing" },
			},
			{
				type: "remember",
				level: "common",
				title: "How to recognise a risk",
				items: [
					"The bearing to the vessel does not change and it is getting closer: risk of collision.",
					"The relative bearing (pramčani kut) decreases quickly: it is passing ahead of your bow.",
					"The relative bearing increases quickly: it is passing astern of you.",
					"If in doubt, assume that a risk exists.",
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"When you react, react **in good time and clearly**. Turn enough that the other vessel sees the change straight away. A series of small turns is confusing. If needed, reduce speed or stop.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-001",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-003",
			},
		],
		cheatSheet: [
			"Keep a look-out by sight, by hearing and by all available means.",
			"Safe speed depends on conditions, it is not a fixed number.",
			"The bearing does not change and the distance falls: risk of collision.",
			"React early and clearly, without a series of small changes.",
		],
		source: "original",
	},
	{
		slug: "susret-u-protukursu",
		area: "izbjegavanje-sudara",
		order: 2,
		title: "Head-on situation",
		summary:
			"Two power-driven vessels head towards each other: both turn to starboard.",
		level: "common",
		minutes: 3,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"When two power-driven vessels meet head on (susret u protukursu), bow to bow or nearly so, **both turn to starboard** (desni bok). They pass each other port side to port side.\n\nIn a head-on situation neither vessel is the stand-on vessel, so both must act.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Head-on situation: both turn to starboard.",
				props: { situation: "head-on" },
			},
			{
				type: "example",
				level: "common",
				title: "What it looks like at night",
				markdown:
					"A large ship is coming towards you: you see both sidelights, red and green, and two white masthead lights, one exactly above the other. Seeing both sidelights means the ship is heading straight at you, so turn to starboard.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Head-on = both to starboard.",
					"If you do not know whether it is a head-on or a crossing situation, assume it is head-on.",
					"Your turn must be clearly visible to the other vessel.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-008",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-009",
			},
		],
		cheatSheet: [
			"Bow to bow: both power-driven vessels turn to starboard.",
			"At night: you see both sidelights.",
			"If in doubt, assume it is head-on.",
		],
		source: "original",
	},
	{
		slug: "krizanje-kurseva",
		area: "izbjegavanje-sudara",
		order: 3,
		title: "Crossing situation",
		summary:
			"Who gives way when courses cross and what the stand-on vessel does.",
		level: "common",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"When the courses of two power-driven vessels cross (križanje kurseva), **the vessel that sees the other on its starboard side gives way** (uklanja se). The other vessel is the stand-on vessel.\n\nAt night this is easy to recognise: if you see the **red** (port) light of the vessel on your starboard side, you are the one to move.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"See who gives way in a crossing situation, then pick other situations and compare.",
				props: { situation: "crossing" },
			},
			{
				type: "table",
				level: "common",
				caption: "Two roles",
				columns: ["Give-way vessel", "Stand-on vessel"],
				rows: [
					[
						"the other vessel is on your starboard side",
						"the other vessel is on your port side",
					],
					["acts early and clearly", "keeps her course and speed"],
					[
						"turns to starboard and passes astern of the other",
						"watches what the other does",
					],
					[
						"does not cross ahead of the other's bow",
						"if the other does not react: five short blasts",
					],
				],
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"Being the stand-on vessel does not give you the right to a collision. If the other vessel does not give way, sound **five short** blasts. If it still does not react, you may manoeuvre too, and when the other vessel alone cannot avoid the collision, you **must**. Do not then turn to port towards a vessel that is on your port side.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"The other vessel on your starboard side: you give way.",
					"You see red: you move. You see green: keep your course, but keep watching.",
					"You give way by turning to starboard and passing astern.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-015",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-016",
			},
		],
		cheatSheet: [
			"The vessel that has the other on its starboard side gives way.",
			"The stand-on vessel keeps her course and speed.",
			"You give way to starboard, astern of the other vessel.",
			"The other does not react: five short blasts, then you avoid too.",
		],
		source: "original",
	},
	{
		slug: "pretjecanje",
		area: "izbjegavanje-sudara",
		order: 4,
		title: "Overtaking",
		summary: "The overtaking vessel gives way, with no exception.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"You are overtaking (pretjecanje) when you come up on another vessel from astern, from a direction **more than 22.5° abaft its beam** (iza poprečnice). At night you then see only its sternlight, no sidelight.\n\nThe overtaking vessel **always gives way**, whether it is power-driven, a sailing vessel or something else.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Overtaking sector: abaft the beam of the other vessel.",
				props: { situation: "overtaking" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"On open sea you may pass on either side, but keep your distance and **do not cut across her course ahead of her bow** until you have completely passed her. You stay the overtaking vessel until you have passed and are clear, even if the angle changes in the meantime.\n\nIn a narrow channel, overtaking is agreed with sound signals.",
			},
			{
				type: "visual",
				level: "common",
				visual: "overtaking-zone",
				caption:
					"Move your boat around the other vessel, then run the overtaking through to the end.",
				props: { mode: "pass" },
			},
			{
				type: "remember",
				level: "common",
				items: [
					"The vessel that overtakes gives way.",
					"A sailing vessel that overtakes has no priority.",
					"Do not cut across the course of the vessel you are overtaking.",
					"If in doubt, assume you are overtaking.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-020",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-021",
			},
		],
		cheatSheet: [
			"Overtaking: you approach more than 22.5° abaft the beam.",
			"The overtaking vessel always gives way.",
			"Pass on either side, do not cross her bow.",
		],
		source: "original",
	},
	{
		slug: "jedrilice-medusobno",
		area: "izbjegavanje-sudara",
		order: 5,
		title: "Sailing vessels with each other and with power-driven vessels",
		summary:
			"The rules for wind on different sides and on the same side, and how a sailing vessel relates to a power-driven vessel.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"For two sailing vessels under sail, the rule depends on which side they have the wind on. You find the wind side from the mainsail: the wind comes from the side **opposite** the one the mainsail is on.",
			},
			{
				type: "table",
				level: "common",
				caption: "Two sailing vessels",
				columns: ["Situation", "Who gives way"],
				rows: [
					[
						"wind on different sides",
						"the one that has the wind on its port side",
					],
					[
						"wind on the same side",
						"the one on the windward side (privjetrina, the one closer to the wind)",
					],
					[
						"the other is to windward and you cannot see which side it has the wind on",
						"you, if you have the wind on your port side",
					],
				],
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption:
					"See which sailing vessel gives way when they are on different tacks, then compare with sailing vessels on the same tack.",
				props: { situation: "sail-opposite-tacks" },
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Same tack: the sailing vessel closer to the wind gives way.",
				props: { situation: "sail-same-tack" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"**A power-driven vessel gives way to a sailing vessel** under sail. There are two exceptions: a sailing vessel that is overtaking gives way, and in a narrow channel a sailing vessel must not impede a large ship that can only navigate within the channel.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Different sides: the one with the wind on the port side gives way.",
					"Same side: the one on the windward side gives way.",
					"A power-driven vessel gives way to a sailing vessel, except when the sailing vessel is overtaking.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-023",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-024",
			},
		],
		cheatSheet: [
			"Wind on different sides: the one with the wind on the port side gives way.",
			"Wind on the same side: the one on the windward side gives way.",
			"The windward side is the side opposite the mainsail.",
			"A power-driven vessel gives way to a sailing vessel under sail.",
		],
		source: "original",
	},
	{
		slug: "redoslijed-prednosti",
		area: "izbjegavanje-sudara",
		order: 6,
		title: "Who gives way to whom",
		summary:
			"The ladder of vessels: the harder a vessel is to move out of the way, the more priority it has.",
		level: "common",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"When vessels of different kinds meet, one simple logic applies: **the one that can move more easily gives way**. A power-driven vessel is the most manoeuvrable, so it gives way to almost everyone.",
			},
			{
				type: "table",
				level: "common",
				caption: "From the most priority to the least",
				columns: ["Vessel", "Gives way to"],
				rows: [
					[
						"Not under command (nesposobno za manevar), restricted in her ability to manoeuvre (ograničeno u manevriranju)",
						"none of those on the list",
					],
					["Fishing vessel engaged in fishing", "the two above"],
					["Sailing vessel under sail", "the three above"],
					["Power-driven vessel", "all above"],
				],
			},
			{
				type: "text",
				level: "common",
				markdown:
					"You must not impede a vessel **constrained by her draught** (ograničeno gazom: three red lights or a cylinder), unless your own vessel is also not under command or restricted in her ability to manoeuvre.\n\nOvertaking and narrow channels have their own rules, which apply here too: the vessel that overtakes gives way.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Not under command and restricted in her ability to manoeuvre are at the top.",
					"Then the fishing vessel, then the sailing vessel, then the power-driven vessel.",
					"Do not impede a vessel constrained by her draught.",
				],
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-027",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-029",
			},
		],
		cheatSheet: [
			"Order: not under command and restricted in ability to manoeuvre, fishing vessel, sailing vessel, power-driven vessel.",
			"A power-driven vessel gives way to all above it.",
			"Do not impede a vessel constrained by her draught.",
		],
		source: "original",
	},
	{
		slug: "uski-kanali-i-luke",
		area: "izbjegavanje-sudara",
		order: 7,
		title: "Narrow channels and harbour entrances",
		summary:
			"The starboard side of the channel, large ships and priority when leaving a harbour.",
		level: "common",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "common",
				markdown:
					"In a narrow channel (uski kanal), keep to the **starboard side** (desni rub) as far as is safe. Vessels shorter than 20 m, sailing vessels and fishing vessels must not impede a ship that can safely navigate only inside the channel.\n\nDo not cross the channel if this impedes such a ship. Do not anchor in a channel unless it is necessary.",
			},
			{
				type: "visual",
				level: "common",
				visual: "collision-situations",
				caption: "Narrow channel: the starboard side and the signal at a bend.",
				props: { situation: "narrow-channel" },
			},
			{
				type: "text",
				level: "common",
				markdown:
					"Before a bend where you cannot see round it, sound **one prolonged blast**. You agree overtaking in a channel with sound signals, and without agreement you do not overtake.",
			},
			{
				type: "warning",
				level: "common",
				markdown:
					"The exam teaches that **a vessel leaving a harbour has priority** over one entering. This rule is in the Pravilnik o sigurnosti pomorske plovidbe (Ordinance on the Safety of Maritime Navigation; NN 52/25, Art. 46, para. 2): vessels entering a harbour must not impede those leaving. COLREG does not have it. The exception is size: a vessel up to **20 m** long, in the harbour and within a semicircle of **1 NM** from the entrance, must keep clear of a larger vessel (Art. 46, para. 1), so your boat leaving the harbour still lets a large ferry that is entering go first. If the vessel with priority believes another vessel is failing to follow these rules, it must warn that vessel with at least five short, rapid blasts.",
			},
			{
				type: "visual",
				level: "common",
				visual: "harbour-entry",
				caption:
					"Harbour entry: the size of the vessel takes precedence over leaving.",
			},
			{
				type: "remember",
				level: "common",
				items: [
					"Channel: the starboard side.",
					"Under 20 m: do not impede a large vessel in the channel.",
					"A vessel leaving a harbour has priority over one entering, but a vessel up to 20 m near the entrance always keeps clear of a larger one.",
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Traffic separation schemes** (sheme odvojene plovidbe) are traffic lanes for large ships, like motorways. You sail in the direction of the lane, and if you have to cross it, you cross on a heading as close to a right angle as possible. A vessel shorter than 20 m and a sailing vessel must not impede ships in the lane.",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-032",
			},
			{
				type: "check",
				level: "common",
				questionId: "izbjegavanje-sudara-034",
			},
		],
		cheatSheet: [
			"In a channel you sail along the starboard side.",
			"Vessels under 20 m and sailing vessels do not impede large ships in the channel.",
			"One prolonged blast before a bend.",
			"Leaving a harbour has priority (NN 52/25, Art. 46, para. 2); up to 20 m you keep clear of a larger vessel within 1 NM of the entrance (para. 1).",
		],
		source: "original",
	},
	{
		slug: "plovidba-u-smanjenoj-vidljivosti",
		area: "izbjegavanje-sudara",
		order: 8,
		title: "Navigating in fog",
		summary:
			"When vessels cannot see each other, nobody has priority: you slow down and avoid carefully.",
		level: "B",
		minutes: 4,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"In fog, rain or snow, vessels cannot see each other. Then **no vessel has priority**. Each goes at a safe speed adapted to the visibility, has its engine ready for an immediate manoeuvre and sounds the fog signals.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"You hear a signal forward of the beam: slow to the minimum speed at which you can keep steerage way, and stop if necessary.",
					"A vessel detected by radar alone, forward of the beam: do not turn to port (unless you are overtaking it).",
					"A vessel abeam or abaft the beam: do not turn towards it.",
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "sound-signal-player",
				caption: "Recognise who is signalling in fog.",
				props: { set: "fog", mode: "quiz" },
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"If you run into dense fog in a small boat, slow down, switch on your lights, signal with the sound signal and keep well away from the fairways of large ships.",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-037",
			},
			{
				type: "check",
				level: "B",
				questionId: "izbjegavanje-sudara-036",
			},
		],
		cheatSheet: [
			"In fog nobody has priority, everyone avoids.",
			"Signal forward of the beam: slow down or stop.",
			"Radar contact ahead: do not turn to port.",
		],
		source: "original",
	},
];

export default lessons;
