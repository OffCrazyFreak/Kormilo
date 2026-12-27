import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: practical tasks and topics. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-085",
		area: "motoristika",
		level: "B",
		prompt:
			"Types of engines (two-stroke and four-stroke, petrol and diesel, explain the differences)",
		answer:
			"By location: inboard and outboard. By operation: two-stroke and four-stroke.\nPetrol (Otto): the mixture of air and fuel is made by a carburettor or by injection, and the spark of the spark plug ignites it. Diesel: it draws in only air, compresses it so that it heats up, and the injector sprays in the fuel, which ignites by itself. A diesel has no spark plug and no carburettor.\nA four-stroke has four strokes and two turns of the crankshaft per cycle, and it has valves. A two-stroke has two strokes and one turn, and it has no valves, only ports in the cylinder.",
		ref: "Practice 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-086",
		area: "motoristika",
		level: "B",
		prompt: "What are the strokes of a four-stroke engine?",
		reworded: true,
		answer:
			"1. Intake: the piston goes down, the intake valve is open and the mixture comes in (air in a diesel).\n2. Compression: both valves are closed, the piston goes up and compresses.\n3. Expansion (power stroke): the mixture burns and the gases push the piston down. Only this stroke gives power.\n4. Exhaust: the exhaust valve opens, the piston goes up and pushes the gases out.",
		ref: "Practice 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-087",
		area: "motoristika",
		level: "B",
		prompt: "How is an engine lubricated?",
		reworded: true,
		answer:
			"Two-stroke petrol: the oil goes in the fuel as a mixture, the ratio is in the manufacturer's instructions.\nFour-stroke: the oil is in the crankcase, the oil pump drives it through channels, and you check the level with the dipstick.\nIf the oil pressure drops suddenly, stop the engine at once.",
		ref: "Practice 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-088",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt:
			"Who gives way to whom when a sailing vessel and a tug meet, and in the case of the leeward side, the windward side and the starboard side?",
		reworded: true,
		answer:
			"A tug that is restricted in her ability to manoeuvre (lights red, white, red) has priority over a sailing vessel, so the sailing vessel gives way.\nTwo sailing vessels: if they have the wind on different sides, the one with the wind on her port side gives way. If they have the wind on the same side, the one on the windward side (privjetrina, closer to the wind) gives way. You find the windward side from the mainsail: the wind comes from the side opposite the one the mainsail is on.\nCrossing of two power-driven vessels: the vessel that has the other on her starboard side gives way. Head-on: both turn to starboard.\nA vessel leaving a harbour has priority over one entering. Within 1 NM of the harbour entrance, vessels up to 20 m still give way to larger ones.",
		ref: "Practice 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-089",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "How do you put out a fire in different kinds of fire?",
		reworded: true,
		answer:
			"Put it out at once, first with a portable extinguisher. Extinguishers hold powder, foam or CO2, and for a small boat powder is usually the best. An improvised aid is sand, a blanket or a wet cloth that you lay over the flames. The extinguisher is labelled with the classes of fire it is for and how long it is valid.\nDo not put out burning fuel or oil with water, because water spreads it. Do not put out electrical installations with water while they are live.\nAim the jet at the base of the flames. If the engine compartment is on fire, do not open the hatch wide, because you let air in.",
		ref: "Practice 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-090",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Which equipment must you have on a boat 7 m long or longer?",
		reworded: true,
		answer:
			"Today's Ordinance (Pravilnik, NN 13/20 and NN 52/20) does not divide equipment by length. It divides it by area of navigation. A boat of 7 m carries the same as a shorter one in the same area. Length changes the anchor mass (for 7 m the main anchor 9 kg, the spare 4 kg), the tow line (4 boat lengths) and the bitt (over 6 m, also at the stern).\nEverywhere: an anchor with a line or chain, 3 mooring lines as long as the boat and not shorter than 5 m, a tow line, a waterproof torch, matches or a lighter, a bucket with a bailer, a rubbish container, navigation lights at night, a lifejacket for every person, and with an inboard engine a waste oil container and an absorbent. A boat with accommodation needs a fire extinguisher of at least 1 kg of powder, 3 kg of CO2 or 1.8 l of foam, and an open boat with an outboard petrol engine of more than 25 kW on the transom and a portable tank in the open needs an extinguisher of at least 2 kg of powder, 5 kg of CO2 or 1.8 l of foam, in all areas.\nFor area III (up to 12 NM, your category B) also: a first-aid kit, a spare anchor, a sound signalling device, emergency steering (a sailing vessel or a boat with one inboard engine), a lifebuoy, GNSS, a lit compass, binoculars, up-to-date charts, chart-work instruments, the Sailing Directions for small craft (Peljar za male brodove) and the List of Lights and Fog Signals. A boat with a maximum speed above 20 knots needs a radar reflector in areas IIIc through I. For safety, carry one in any area when navigating at night or in reduced visibility.\nWhat else changes around 7 m: category A may only drive a boat up to 7 m and 15 kW, and a pleasure boat longer than 7 m or more powerful than 15 kW has a regular survey every 5 years if it has at least one of these: a toilet, an enclosed galley with a built-in gas appliance, a design for staying several days at sea, an engine fitted below deck or a built-in petrol tank.",
		ref: "Practice 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-091",
		area: "motoristika",
		level: "B",
		prompt:
			"Which instruments do you have on the instrument panel and what do they show?",
		reworded: true,
		answer:
			"The oil pressure gauge shows the oil pressure. The temperature gauge shows the temperature of the coolant (and the oil). The rev counter shows the revolutions per minute. The voltmeter shows the battery voltage and the charging voltage. The ammeter shows the charging or consumption current. The fuel gauge shows how much fuel there is.\nYou also monitor the engine by hearing (a change of sound), by sight (smoke, the cooling-water tell-tale) and by feeling the outlet water.\nNormal is about 60 to 80 °C and an oil pressure of about 3 bar, depending on the engine.",
		ref: "Practice 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-092",
		area: "motoristika",
		level: "B",
		prompt: "What do you do when the engine overheats?",
		answer:
			"Reduce the throttle to idle speed, watch the temperature and check the seawater intake: is the seawater valve open, and on an outboard is there a tell-tale jet on the side of the housing.\nIf no water comes out (no jet), the temperature keeps rising or the overheating warning stays on, stop the engine and look for the cause. Often it is a worn impeller or a blocked seawater intake (a bag, algae).\nThe engine can still overheat with a steady tell-tale jet. If the oil pressure drops suddenly, stop the engine at once.",
		ref: "Practice 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-093",
		area: "svjetla-znakovi",
		level: "common",
		prompt:
			"How do the lights of a boat look from ahead and from the side, in all combinations?",
		reworded: true,
		answer:
			"The masthead light (jarbolno svjetlo) is white and shows through 225°, the sternlight (krmeno svjetlo) is white and shows through 135°, and the sidelights (bočna svjetla) show through 112.5° each: green on the starboard side, red on the port side.\nFrom ahead you see the masthead light, red and green. From the starboard side you see the masthead light and green, from the port side the masthead light and red, from astern only the sternlight.\nYou see both sidelights together: the vessel is heading straight for you. You see only the white sternlight: you are looking at her from astern.\nA power-driven boat shorter than 7 m with a maximum speed of 7 knots or less may carry just an all-round white light (sidelights if she can). A power-driven vessel shorter than 12 m may carry sidelights and an all-round white light, one of 12 to under 50 m a masthead light, sidelights and a sternlight, and one of 50 m or more two masthead lights (the after one higher).\nA sailing vessel under sail carries sidelights and a sternlight, without a masthead light. Under 20 m she may carry a tricolour lantern at the masthead. If she wishes she may add red over green all-round lights at the masthead, but not together with the tricolour lantern.\nA yellow light above the sternlight means the vessel is towing something.\nAll-round lights one above the other, from top to bottom: two red, not under command; red-white-red, restricted in her ability to manoeuvre; three red, constrained by her draught; green-white, trawler; red-white, fishing vessel; white-red, pilot vessel. A vessel at anchor shows an all-round white light forward and, from 50 m, another one aft, lower down. A vessel aground shows the anchor lights and two all-round red lights in a vertical line.\nA tug carries two masthead lights in a vertical line (three if the tow is longer than 200 m), sidelights, a sternlight and a yellow light above the sternlight.\nAground vessels under 12 m need not show the two extra red lights or three balls.",
		ref: "Practice 9",
		source: "qa-doc-question",
	},
	{
		id: "qa-094",
		area: "karte-navigacija",
		level: "common",
		prompt: "Read off the ship's position",
		answer:
			"A position is two numbers: first the latitude (N), then the longitude (E), for example 43° 25.6' N, 16° 38.7' E. One degree has 60 minutes, and you write the minutes with one decimal.\nThe latitude scale is at the left and right edges of the chart, the longitude scale at the top and bottom edges.",
		ref: "Practice 10",
		source: "qa-doc-question",
	},
	{
		id: "qa-095",
		area: "karte-navigacija",
		level: "common",
		prompt: "Read off the ship's course",
		answer:
			"The course (kurs) is the angle between north and the bow, the bearing (azimut) is the angle between north and an object. Both are counted from 0° to 360° clockwise.\nCourse from the chart: lay one set square along the course line from the starting point to the destination, slide it with the other without turning it until its edge passes through the centre of the nearest compass rose, then read the angle on the edge of the rose. To avoid being 180° out, imagine the bow at the centre of the rose, pointing where you are heading.\nThe reciprocal course is the course plus or minus 180° (45° gives 225°).",
		ref: "Practice 11",
		source: "qa-doc-question",
	},
	{
		id: "qa-096",
		area: "karte-navigacija",
		level: "common",
		prompt: "Measure the distance",
		answer:
			"Put one leg of the dividers on the starting point and the other on the destination. Do not change the spread, and carry the dividers to the latitude scale at the left or right edge of the chart, roughly level with the route. Read the miles and cables.\nNever measure on the longitude scale, because a minute of longitude is shorter than a mile.\n1 NM is 1852 m and equals 1 minute of latitude, and 1 cable is a tenth of a mile. Distance is speed times time, and a knot is one mile an hour.",
		ref: "Practice 12",
		source: "qa-doc-question",
	},
	{
		id: "qa-097",
		area: "plovne-oznake",
		level: "B",
		prompt: "Read a light mark",
		answer:
			"The order of the entry is colour, rhythm, period (s), height (m) and range (M). Colours, with the letters used on Croatian charts: B white, C red, Z green, Ž yellow.\nFl (Bl) flash, Oc (Pk) occulting, Iso (Izo) equal light and dark, LFl (DBl) long flash of at least 2 s, Q (K) quick and VQ (VK) very quick flashes.\nExample: B C Bl(4) 10s 21m 15-10M means a white and red light, groups of four flashes every 10 s, 21 m above the sea, the white is seen at 15 miles and the red at 10 miles.\nA white sector often marks an approach but does not guarantee safe passage along its entire length. Before changing course, check your position, sector limits and hazards on the chart. Pot is the obscured sector, in which the light cannot be seen.",
		ref: "Practice 13",
		source: "qa-doc-question",
	},
	{
		id: "qa-098",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Where may ships with dangerous cargo anchor, and how is it marked?",
		reworded: true,
		answer:
			"On the chart an anchorage for ships with dangerous cargo is marked by an anchor in a dashed frame. A black upright anchor is an anchorage for all other ships, and a crossed-out anchor means anchoring is prohibited.\nOn the shore, at each end of an underwater cable or pipeline, stands a white board with a black anchor upside down: do not anchor. Anchoring is forbidden above cables and pipelines, and do not anchor in fairways either.\nThe Sailing Directions (Peljar) also list anchorages for ships with dangerous cargo. The regulations give no special rules for a boat near such an anchorage, so you anchor as usual: chain 3 to 4 times the vertical distance from the seabed to the bow roller in fair weather.",
		ref: "Practice 14",
		source: "qa-doc-question",
	},
	{
		id: "qa-099",
		area: "plovne-oznake",
		level: "common",
		prompt:
			"What does the cardinal system of marks look like, and which flashes do the marks have?",
		reworded: true,
		answer:
			"A cardinal mark stands next to a danger and tells you on which side the safe water is. Its name is the side you pass on: you pass a north mark to its north.\nNorth: both cones pointing up, black above yellow, white light continuous (Q or VQ).\nEast: cones base to base, black, yellow band, black, 3 flashes (VQ(3) 5s or Q(3) 10s).\nSouth: both pointing down, yellow above black, 6 flashes and a long one (VQ(6)+LFl 10s or Q(6)+LFl 15s).\nWest: apex to apex, yellow, black band, yellow, 9 flashes (VQ(9) 10s or Q(9) 15s).\nThe cone points show where the black is. The number of flashes follows a clock: 3, 6, 9, and north is 12.",
		ref: "Practice 15",
		source: "qa-doc-question",
	},
	{
		id: "qa-100",
		area: "meteorologija",
		level: "common",
		prompt:
			"What are the jugo, the bura and the maestral like, and how do you recognise them?",
		reworded: true,
		answer:
			"Bura (bora, NE): cold and dry, blows from the land suddenly and in gusts (refule), can reach hurricane force and is the most dangerous wind on the Adriatic. It is announced by a white cap of cloud over the coastal mountains, dry and clear air and rising pressure. As soon as you see the signs, head for the nearest shelter.\nJugo (sirocco, SE): warm and humid, blows from the sea steadily, builds up gradually and raises big long waves, with clouds and rain. It is announced by falling pressure, mist on the south-east horizon and more and more cloud.\nMaestral (NW): a pleasant summer wind, starts before noon, is strongest in the early afternoon and weakens towards sunset. A regular maestral means stable fair weather. At night it is replaced by the weak burin, a wind from the land.\nSea level: with the bora it is lower (ebb), with the jugo higher (flood).",
		ref: "Practice 16",
		source: "qa-doc-question",
	},
	{
		id: "qa-101",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"How do you deal with beam waves when entering a harbour or a marina?",
		reworded: true,
		answer:
			"Even when entering a harbour, do not let the wind and waves hit your side, because a beam wave most easily heels and capsizes a small boat. Take them at a slant on the bow (never square on).\nIf the entrance is side-on to the waves, do not go straight in; zigzag (tack), so that you keep taking the waves at a slant.\nIn a harbour you enter and leave at the lowest safe speed and watch for floating ropes, because they can wind round the propeller. If you lose the engine, a sea anchor (zavlačno sidro) keeps the bow to the waves.\nPractical tip, not exam material: prepare the fenders and ropes before the entrance, wait for a lull between sets of bigger waves and keep enough speed for the boat to answer the helm.",
		ref: "Practice 17",
		source: "qa-doc-question",
	},
	{
		id: "qa-102",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt: "Tie a bowline and an anchor bend",
		answer:
			"The bowline (pašnjak) is a firm loop at the end of a rope that does not tighten, used for mooring to a bitt and for rescuing a person.\nYou tie it like this: make a small loop in the standing part, pass the working end up through the loop from below, take it round the standing part from behind and return it down through the same loop, then pull tight. Memory aid: the rabbit comes out of the hole, goes round the tree and goes back into the hole.\nThe anchor bend (sidreni uzao) ties a rope to the anchor ring or to the shackle of the anchor chain:\n1. Pass the working end twice through the anchor ring or the chain shackle. Leave the second turn slightly loose.\n2. Take the end over the standing part and pass it under both turns. That is the first half hitch.\n3. Take the end once more round the standing part and pass it through the loop you have just made. That is the second half hitch.\n4. Pull tight and seize the end to the standing part with thin line, because you do not untie the anchor every day.\nPractise both knots on real rope until the movements are in your hands.",
		ref: "Practice 18",
		source: "qa-doc-question",
	},
	{
		id: "qa-103",
		area: "vhf-radio",
		level: "B",
		prompt: "Spell your name",
		answer:
			"When the link is poor or the word is hard, you replace each letter with a word from the international table. Never with invented words.\nA Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu.\nThe letters Č, Ć, Đ, Š and Ž are not in the table: spell the base letter and, if needed, say it has a diacritic. Figures: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (exam questions often write only the first half, for example nada, una, biso).\nExample: Galeb is Golf, Alfa, Lima, Echo, Bravo. Speak slowly and clearly.",
		ref: "Practice 19",
		source: "qa-doc-question",
	},
	{
		id: "qa-104",
		area: "vhf-radio",
		level: "B",
		prompt: "Send a SECURITE message",
		answer:
			"SECURITE is a warning about a danger to navigation, for example a floating log or an unlit light.\nThe announcement goes out on channel 16: SECURITE three times, ALL STATIONS three times, THIS IS and the boat's name three times, then you say on which working channel you will give the information.\nYou give the information itself on that working channel: what was seen, where (position) and when, then OUT.",
		ref: "Practice 20",
		source: "qa-doc-question",
	},
	{
		id: "qa-105",
		area: "vhf-radio",
		level: "B",
		prompt: "What are the parts of a radio station?",
		reworded: true,
		answer:
			"A ship's VHF station has four parts: the transceiver (receives and transmits), the handset (earpiece, microphone and push-to-talk button), the antenna and the power supply (direct current, usually a 12 V battery).\nMain controls: Volume (switches the set on and changes the loudness), Squelch (removes the noise, turn it only until the noise disappears), Dual watch (you listen to channel 16 and one more), the red 16 button, the 1/25 W button for power and the PTT on the microphone.\nThe antenna is a whip antenna and transmits and receives in all directions. Mount it as high as possible, and the set within easy reach of the helm position. A radio check is never done on channel 16.\nWith the set you need a ship radio licence (issued by HAKOM, the Croatian Regulatory Authority for Network Industries) and a radio log that the harbour master's office (lučka kapetanija) certifies before first use.",
		ref: "Practice 21",
		source: "qa-doc-question",
	},
	{
		id: "qa-106",
		area: "vhf-radio",
		level: "B",
		prompt:
			"Which channels do ORP, marinas and harbour master's offices use, and when are they on watch?",
		reworded: true,
		answer:
			"Coast radio stations (Rijeka Radio, Split Radio, Dubrovnik Radio) listen to channel 16 continuously. Split Radio broadcasts radio notices and the forecast on channels 07, 21, 23, 28, 81 and 84 four times a day, at 05:45, 12:45, 19:45 and 00:45 UTC (local time is one hour later in winter and two hours later in summer). A recorded report for the central Adriatic is repeated continuously on channel 67, in Croatian, English, German and Italian (older handbooks say about every ten minutes).\nHarbour master's office (lučka kapetanija): channel 10, continuously (24 h). Branch office of the harbour master's office (ispostava): channel 10, during working hours.\nMarinas and small harbours: channel 17, continuously, power up to 1 W.\nPort authorities (port operations centre): channel 09, continuously. Pilots: channel 12, on duty.",
		ref: "Practice 22",
		source: "qa-doc-question",
	},
	{
		id: "qa-107",
		area: "vhf-radio",
		level: "B",
		prompt: "What is DSC and how do you use it?",
		reworded: true,
		answer:
			"GMDSS is the worldwide maritime system for distress and safety. The Croatian sea is area A1, so VHF is enough.\nDSC (digital selective calling) sends a short digital message on channel 70. Each station has its own MMSI of nine digits, the first three are the country (238 for Croatia). Types of call: Distress, Urgency, Safety, Routine and Ship's business.\nIn distress lift the cover of the DISTRESS button, choose the kind of distress if needed, hold the button for a few seconds and straight afterwards say MAYDAY by voice on channel 16.\nCancel a false alert at once on channel 16: give the name, call sign and MMSI.\nWhen you receive a DSC call, the set sounds an alarm. Look at the display: for an ordinary individual call, acknowledge by DSC and switch to the channel the call proposed; for a DSC distress, respond on channel 16. In the coastal sea the coast stations are the first to react to a DSC distress.",
		ref: "Practice 23",
		source: "qa-doc-question",
	},
];

export default studyCards;
