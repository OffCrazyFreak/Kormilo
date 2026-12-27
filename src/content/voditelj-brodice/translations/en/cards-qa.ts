import type { IStudyCard } from "@/content/types";

const studyCards: IStudyCard[] = [
	{
		id: "qa-001",
		area: "karte-navigacija",
		level: "common",
		prompt: "What are nautical charts and which types are there?",
		reworded: true,
		answer:
			"A nautical chart is a picture of the sea seen from above, with the coast, depths, dangers, lights and marks. In Croatia it is published by the Croatian Hydrographic Institute in Split, in the Mercator projection, so you draw a constant course as a straight line.\nBy scale, from the smallest to the largest, the charts are:\n1. general charts\n2. sailing (course) charts\n3. coastal charts\n4. harbour plans\nThe smaller the number in the scale, the smaller the area the chart covers, but in more detail. There are also electronic charts, shown on a screen.",
		ref: "I.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-002",
		area: "karte-navigacija",
		level: "common",
		prompt: "What do you do on a nautical chart?",
		reworded: true,
		answer:
			"On the chart I plan and follow the passage:\n1. I read depths, the type of seabed, lights, marks, dangers and anchoring bans\n2. I plot the boat's position, from coordinates or from bearings of objects ashore\n3. I draw the course from the starting point to the destination and read it with two set squares and the compass rose\n4. I measure distance with dividers and transfer it to the latitude scale\n5. from distance and speed I work out the passage time\n6. I read and draw bearings and relative bearings, and coordinates, latitude (N) first, then longitude (E)\nI also correct the chart from Notices to Mariners (Oglasi za pomorce), because an uncorrected chart is not reliable.",
		ref: "I.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-003",
		area: "karte-navigacija",
		level: "B",
		prompt: "How do you fix and plot your boat's position on the chart?",
		reworded: true,
		answer:
			"I can fix the boat's position in several ways:\n1. From two or three simultaneous bearings of objects shown on the chart. I first correct compass bearings for deviation and variation. The boat is where the lines cross, and with three bearings inside the small triangle.\n2. By radar, from the bearing and distance of one object.\n3. With the 45° and 90° rule: I sight the object at a relative bearing of 45°, then again when it is abeam (90°). The distance run between the two sightings equals the distance to the object when it is abeam.\n4. By GPS.\n5. By dead reckoning (zbrojena pozicija), from course, speed and time.\nWhen I have coordinates, I find the latitude on the side scale and the longitude on the top or bottom scale. The point is where the two lines cross.",
		ref: "I.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-004",
		area: "karte-navigacija",
		level: "B",
		prompt: "Which navigation publications do you have to know?",
		reworded: true,
		answer:
			"The publications come from the Croatian Hydrographic Institute:\n1. Pilot book (Peljar): harbours, coves, channels and anchorages, with entry instructions, winds, currents and supplies.\n2. List of Lights and Fog Signals (Popis svjetala): for every light the position, height, colour, period, range, sectors and fog signal.\n3. Radio Services (Radio-služba): coast radio stations, channels and instructions for VHF traffic.\n4. Tide Tables (Tablice morskih mijena): times and heights of high and low water.\n5. Notices to Mariners (Oglasi za pomorce): monthly corrections to charts and publications.\nI choose the chart for my area from the Catalogue of nautical charts.",
		ref: "I.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-005",
		area: "karte-navigacija",
		level: "B",
		prompt: "What is a compass and which types are there?",
		reworded: true,
		answer:
			"A compass is an instrument that shows direction, so you steer your course and take bearings by it. I distinguish the magnetic compass and the gyrocompass (zvrčni kompas). A boat has a magnetic one.\nIn a bowl of non-magnetic material, a card with magnetic needles floats in liquid. The bowl hangs in gimbals, the course is read at the lubber line, and it is lit for the night.\nThe magnetic compass has two errors: variation, from the Earth's magnetism, and deviation, from the iron and electrics on board. That is why I leave no phone, tools or loudspeakers near it.",
		ref: "I.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-006",
		area: "karte-navigacija",
		level: "B",
		prompt:
			"Which electronic aids do you use on the boat and what are they for?",
		reworded: true,
		answer:
			"1. Radar: sends radio waves and picks up the echo. It gives the bearing and distance of the coast and vessels, even in fog and at night.\n2. Echo sounder: measures the depth under the transducer with an ultrasonic pulse.\n3. Log: measures speed through the water.\n4. GPS: from satellite signals it gives position, time and speed over ground.\n5. Electronic chart: shows my position on the chart in real time and has to be kept up to date.\nElectronics can fail, so I always carry a paper chart and know how to fix my position without GPS.",
		ref: "I.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-007",
		area: "plovne-oznake",
		level: "B",
		prompt:
			"What are fairways and buoyage (balisaža), and how does the IALA system work?",
		reworded: true,
		answer:
			"Fairways are the channels, passages and harbour approaches that vessels use. Buoyage (balisaža) is the system of marks on them: buoys, beacons, lights and lighthouses. In Croatia Plovput sets them up, and IALA coordinates the rules. IALA has two regions that differ in the colours of the lateral marks: in region A (Europe, the Adriatic) red is to port and green to starboard, in region B (the Americas, Japan, Korea, the Philippines) it is the other way round.\n1. Lateral marks: coming from sea towards the harbour, red to port and green to starboard.\n2. Cardinal marks (black and yellow): the name N, E, S or W tells you which side to pass.\n3. Isolated danger: black with a red band and two black balls.\n4. Safe water: red and white vertical stripes and a red ball.\n5. Special mark: yellow, with a yellow X.\n6. New danger: blue and yellow stripes and a yellow upright cross.",
		correction:
			"Croatia is in IALA region A: when entering a harbour, the red mark is on the left (port) side and the green mark on the right (starboard) side.",
		ref: "I.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-008",
		area: "motoristika",
		level: "B",
		prompt: "How are mechanical propulsion units divided?",
		reworded: true,
		answer:
			"I classify the internal combustion engines of a boat:\n1. by position: inboard (in the hull) and outboard (on the stern)\n2. by fuel: petrol (Otto) and diesel\n3. by working cycle: two-stroke and four-stroke\n4. by number of cylinders: single-cylinder and multi-cylinder\nThe power is usually transmitted by a propeller, while a personal watercraft has a jet pump. Electric motors are also more and more common.",
		ref: "II.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-009",
		area: "motoristika",
		level: "B",
		prompt:
			"How do the Diesel and the Otto engine work and how does ignition happen in them?",
		reworded: true,
		answer:
			"Otto engine: a carburettor or injection prepares a mixture of petrol and air, the piston compresses it, and a spark from the spark plug ignites it near top dead centre.\nA diesel engine draws in only air and compresses it so much that it gets very hot. The high-pressure pump then injects fuel through the injector, it ignites by itself, so no spark plug is needed.\nA four-stroke engine works in four strokes: intake, compression, power (expansion) and exhaust, over two crankshaft revolutions. A two-stroke does it all in one revolution (gas exchange and compression, then combustion and expansion) and has ports instead of valves. Only the power stroke produces power.",
		ref: "II.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-010",
		area: "motoristika",
		level: "B",
		prompt:
			"What are the ways of starting an engine, and how do lubrication and cooling work?",
		reworded: true,
		answer:
			"Before starting I check the fuel and fuel supply, oil, cooling, battery and that the propeller is clear. I start a petrol engine in an enclosed space only after ventilating it with the fan, because petrol vapour is heavier than air and a spark can ignite it.\nStarting: a small outboard by pulling the cord or with an electric starter, a small diesel also by hand with the decompressor, larger engines with an electric starter fed by the battery, and very large ones with compressed air. The gear lever must be in neutral.\nLubrication: a two-stroke engine gets oil mixed with the fuel or doses it from a tank. A four-stroke keeps oil in the sump and a pump drives it through the oil ways.\nCooling:\n1. air cooling, with a fan and fins\n2. direct water cooling, with seawater passing through the engine\n3. indirect water cooling, with fresh water that seawater cools in a heat exchanger",
		ref: "II.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-011",
		area: "motoristika",
		level: "B",
		prompt:
			"How do you monitor how the engine is running and which instruments help you with that?",
		reworded: true,
		answer:
			"I watch the engine with the instruments and with my own senses.\n1. Pressure gauge: oil pressure.\n2. Thermometer: coolant temperature.\n3. Rev counter: revolutions per minute.\n4. Voltmeter: battery and charging voltage.\n5. Ammeter: charging or consumption current.\n6. Fuel gauge: amount of fuel.\nI listen for changes in sound, look at the smoke and the tell-tale water jet, and feel with my hand that the outlet water is not hot. If the oil pressure drops suddenly, I stop the engine at once.",
		ref: "II.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-012",
		area: "motoristika",
		level: "B",
		prompt: "How do you recognise and fix engine faults?",
		reworded: true,
		answer:
			"A fault is announced by a drop in oil pressure, voltage or revs, rising temperature, the loss of the water jet, an unusual sound, vibration or smoke.\n1. A petrol engine does not start: I check the fuel, the fuel line, the spark plugs and the kill cord.\n2. A diesel does not start or stalls: I clean or replace the filters and check the battery.\n3. Overheating with no water jet: I throttle back, stop the engine and check the seacock, the intake and the impeller.\n4. Oil pressure drops: I stop the engine at once.\n5. Strong vibration: I stop the engine and inspect the propeller.\nI touch the propeller or engine only when it is stopped and the key or cord is pulled out.",
		ref: "II.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-013",
		area: "motoristika",
		level: "B",
		prompt:
			"What do you have to know about batteries and fuel, and which precautions apply when refuelling?",
		reworded: true,
		answer:
			"A battery supplies direct current. One cell has 2 V, so six cells give 12 V. A series connection adds up voltage, a parallel one capacity. I keep the electrolyte about 1 cm above the plates and top up with distilled water. Charging produces an explosive gas, so the space must be ventilated and free of sparks.\nPetrol vapour is heavier than air and collects at the bottom. I carry enough fuel, with a reserve.\nWhen refuelling: I moor the boat firmly, stop the engine, nobody smokes, the extinguisher is ready, I close the openings and discharge static electricity. Afterwards I ventilate and only then start the engine. It is good practice for passengers to get off meanwhile. I wipe up or soak up spilled fuel and never rinse it away with water.",
		correction:
			"Put the passengers ashore before refuelling: that is good practice, not a regulation.",
		ref: "II.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-014",
		area: "motoristika",
		level: "B",
		prompt: "Which on-board installations are there and what are they for?",
		reworded: true,
		answer:
			"The boat's systems are all the lines and pipes on board:\n1. electrical installation: distributes power to the starter, lights and devices\n2. fuel supply: from the tank to the engine\n3. oil lines, for example hydraulic steering\n4. engine cooling water\n5. drinking and sanitary water\n6. bilge and waste (black water) tank piping\nI keep them clean and in working order, and I wipe up any oil or fuel stain at once.",
		ref: "II.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-015",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Which fire-fighting means are there on a boat?",
		reworded: true,
		answer:
			"The extinguishing means are:\n1. portable extinguishers and fixed systems with powder, foam or CO2\n2. improvised means: sand, a blanket or a wet cloth to cover the flames\nFor a small boat a powder extinguisher is usually the best. A boat with living quarters must have a portable extinguisher of at least 1 kg of powder, 3 kg of CO2 or 1.8 l of foam. I aim the jet at the base of the flames. I never use water on burning fuel or on live electrical installations.",
		ref: "II.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-016",
		area: "motoristika",
		level: "B",
		prompt: "How do you prevent oil from spilling into the sea?",
		reworded: true,
		answer:
			"Oil and fuel must not get into the sea. I keep the engine, tank and pipes leak-free and watch the oil pressure.\n1. I put used oil and filters into the used-oil container and hand them in ashore.\n2. I do not pump oily bilge water into the sea; I soak up the oil and hand it in at the harbour.\n3. I store spare oil so that it cannot leak out even if the packaging is damaged.\n4. When refuelling I avoid spilling, and I wipe up any spill and never rinse it away.\nIf a spill happens anyway, I stop the source, fence in the slick, collect it with absorbents and at once inform the harbour master's office (lučka kapetanija) or call 195.",
		ref: "II.9",
		source: "qa-doc-question",
	},
	{
		id: "qa-017",
		area: "motoristika",
		level: "B",
		prompt:
			"How do you dispose of waste water and household waste from the boat?",
		reworded: true,
		answer:
			"I collect sanitary waste water (black water) in a tank and empty it at a pump-out unit in a harbour or marina. I do not open the waste tank valve at sea.\nI collect rubbish, plastic and glass in a bag or bin and dispose of them ashore.\nThe Ordinance on Boats, Small Craft and Yachts (NN 13/20) forbids discharging oil, sanitary water and rubbish at any distance from the coast. In the Mediterranean MARPOL allows only comminuted food waste 12 NM or farther out.",
		ref: "II.10",
		source: "qa-doc-question",
	},
	{
		id: "qa-018",
		area: "propisi",
		level: "B",
		prompt: "Which rules apply to navigation and to order in harbours?",
		reworded: true,
		answer:
			"The main rules are the Maritime Code (Pomorski zakonik), the Regulation on the safety of maritime navigation (NN 52/25 and 40/26), the Regulation on order in harbours (NN 72/21) and the collision regulations. The body managing the harbour keeps order there, and the harbour master's office (lučka kapetanija) supervises.\nIn a harbour you must not swim or dive, light a fire, touch other people's moorings or moor to aids to navigation.\nA vessel under 15 m keeps at least 50 m from the shore, one of 15 m to under 30 m 150 m, and one of 30 m or longer 300 m.\nWithin 300 m of the coast the limit is 8 knots, and planing is allowed only beyond 300 m. A boat entering a harbour must not hinder one leaving, but a vessel of up to 20 m within 1 NM of the entrance gives way to a larger one.",
		correction:
			"Vessels shorter than 15 m sail at least 50 m from the shore, from 15 m to under 30 m 150 m, 30 m or longer 300 m, and planing is allowed only beyond 300 m. The bans in a harbour are now laid down by the Official Gazette (Narodne novine) NN 72/21 (Art. 45 and 49): bathing, swimming and diving, fire, touching other people's berths; planing and radio traffic are not on that list.",
		ref: "III.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-019",
		area: "propisi",
		level: "B",
		prompt:
			"What does the Ordinance on Boats and Yachts (Pravilnik o brodicama i jahtama) lay down?",
		reworded: true,
		answer:
			"Today the rules for boats are in two regulations.\nThe old Ordinance on Boats and Yachts (NN 27/05 with amendments) still governs the crew: categories A, B and C, the conditions and the exam syllabuses.\nThe technical rules moved to the Ordinance on Boats, Small Craft and Yachts (NN 13/20 and 52/20):\n1. construction and technical requirements\n2. navigation areas\n3. registration of boats\n4. surveys\n5. compulsory equipment\n6. prevention of pollution",
		correction:
			"Since 1 February 2020 the technical rules for boats are in the Pravilnik o brodicama, čamcima i jahtama (NN 13/20, Ordinance on Boats, Small Craft and Yachts). The old Ordinance on Boats and Yachts now applies only to crews and exams (categories A, B and C).",
		ref: "III.1.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-020",
		area: "propisi",
		level: "B",
		prompt:
			"Which documents must you have on the boat and what does the navigation permit (dozvola za plovidbu) contain?",
		reworded: true,
		answer:
			"A boat under way must carry the boat registration certificate (upisni list) and the skipper's certificate of competence. With a VHF set you also need the radio station licence, and a boat with an engine over 15 kW must have a valid compulsory third-party liability insurance policy.\nThe registration certificate states, among other things:\n1. the boat's mark and name\n2. the owner and the purpose\n3. length, engine and power\n4. the maximum number of persons\n5. the navigation area and restrictions\n6. until when the survey is valid",
		correction:
			"The document is now called the boat registration certificate (upisni list brodice), not the navigation permit. A regular survey is every 2 years for commercial and public boats, and every 5 years for boats for personal use that are longer than 7 m or more powerful than 15 kW, if they have at least one of the following: a toilet, an enclosed galley with a built-in gas appliance, a design for staying several days at sea, an engine installed below deck or a built-in petrol tank.",
		ref: "III.1.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-021",
		area: "propisi",
		level: "B",
		prompt: "What qualification must the crew of a boat have?",
		reworded: true,
		answer:
			"A boat may be operated by a person holding a certificate of competence.\nA, from age 15: a boat for personal use up to 7 m and 15 kW, in areas IIIa to IV.\nB, from age 16: a boat for personal use in areas III and IV, and a yacht up to 18 m for personal use or chartered without crew. An engine over 15 kW may be used only from age 18.\nC, from age 18, with a medical certificate and compulsory training: navigation beyond 12 NM and some commercial boats.\nAnyone over 12 may operate a rowing boat for personal use. A personal watercraft is allowed only in area IIIc.",
		correction:
			"Today category A covers boats for personal use up to 7 m and 15 kW (not 6 m and 8 kW), in areas IIIa, IIIb, IIIc and IV.",
		ref: "III.1.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-022",
		area: "propisi",
		level: "B",
		prompt:
			"What are the harbour master's offices (lučke kapetanije) responsible for with regard to the boat and the crew?",
		reworded: true,
		answer:
			"The harbour master's office (lučka kapetanija) and its branch offices, as regards the boat and crew:\n1. register the boat and issue the registration certificate\n2. carry out initial, regular and extraordinary surveys\n3. you take the exam at the harbour master's office and collect the skipper's certificate there\n4. certify the radio log\n5. receive reports of accidents and incidents\n6. check the boat, equipment, documents and crew at sea\nAn inspector may set a deadline for fixing defects, forbid navigation and take away the registration certificate, and may remove a skipper under the influence of alcohol from command.",
		ref: "III.1.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-023",
		area: "propisi",
		level: "B",
		prompt: "What are the categories of navigation?",
		reworded: true,
		answer:
			"The navigation areas set how far you may go, measured from the nearest coast of the mainland or an island:\nI: all seas\nII: up to 20 NM\nIII: up to 12 NM\nIIIa: up to 6 NM\nIIIb: up to 3 NM\nIIIc: up to 1 NM\nIV: harbours, bays, river mouths and rivers as far as they are navigable from the sea\nThe boat's area is written in the registration certificate. The design categories A, B, C and D are something else: they describe how the craft is built.",
		correction:
			"Areas II and III are now defined by distance: II up to 20 NM and III up to 12 NM from the nearest coast of the mainland or an island (NN 13/20, Art. 37). The document is called the boat registration certificate (upisni list brodice).",
		ref: "III.1.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-024",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"Which kinds and types of boats (brodica) and yachts do you tell apart?",
		reworded: true,
		answer:
			"By purpose: boats for personal, commercial and public use. By propulsion: oars, sails and engine. By hull shape: displacement, planing and catamaran.\nWell-known types are the pasara, gajeta, guc, leut and batana, and there are also speedboats, personal watercraft, inflatables and sailing boats.\nThe most common materials are GRP and wood, and there are also rubber, aluminium and steel.\nA boat (brodica) is longer than 2.5 m (or has an engine over 5 kW), at most 15 m long and carries no more than 12 passengers. A yacht (jahta) is longer than 15 m, is used for sport and leisure and carries no more than 12 passengers besides the crew.",
		ref: "III.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-025",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "How do traditional boats such as the gajeta and the leut differ?",
		reworded: true,
		answer:
			"They differ mostly in the shape of the bow, stern and bottom.\n1. Gajeta: pointed bow and pointed stern, wide and stable, a fishing boat.\n2. Guc: similar to the gajeta but narrower.\n3. Leut: pointed bow and stern, with a prominent beak (rilo) at the bow.\n4. Pasara: pointed bow and a flat transom stern (zrcalo).\n5. Batana: flat bottom and flat stern.",
		ref: "III.2.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-026",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "What equipment must you have on the boat?",
		reworded: true,
		answer:
			"The equipment depends on the purpose and the navigation area. For a boat for personal use:\nEverywhere: anchor with warp or chain and a spare line, bitts, 3 mooring lines, a towline, a torch, matches or a lighter, a bucket with bailer, a rubbish bin, navigation lights at night and a lifejacket for every person.\nFrom IIIc: first aid box.\nFrom IIIb: spare anchor and sound signalling device.\nFrom IIIa: emergency steering (sailing boat or a single inboard engine).\nFrom III: lifebuoy, GNSS, lit compass, binoculars, charts and plotting tools, pilot book and list of lights.\nIn II and I: liferaft or tender, VHF DSC, rockets, hand flares and smoke signal, and only in I also an EPIRB.\nA boat with a maximum speed above 20 knots needs a radar reflector in areas IIIc through I. For safety, carry one in any area when navigating at night or in reduced visibility. The extinguisher depends on living quarters and engine, and a used-oil container is needed with an inboard engine.",
		correction:
			"According to the equipment table in the Ordinance (NN 13/20), a first-aid kit is needed from area IIIc to III, and a sound signalling device from IIIb onwards.",
		ref: "III.2.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-027",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt: "What is the stability of a boat?",
		reworded: true,
		answer:
			"Stability is a boat's ability to return to the upright position by itself after a wave, wind or a sharp turn has heeled it.\nIt suffers most from people crowding on one side and from shifting cargo. That is why I put heavy things low and in the middle, spread the load evenly and secure it, place people so that the boat sits level and never load more than the registration certificate allows.",
		ref: "III.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-028",
		area: "pomorstvo-manevriranje",
		level: "common",
		prompt:
			"What do you have to know about ropes, anchors and knots, and what is a knot (uzao)?",
		reworded: true,
		answer:
			"Ropes are used for mooring, anchoring, towing and rescue. Today they are mostly made of synthetic fibres. I protect them from sun and sharp edges, rinse and dry them and replace them when strands break.\nAn anchor must dig in well, hold well and come out easily. Well-known types are the Danforth, Hall and grapnel, and the Regulation sets the minimum mass by hull length.\nA knot (uzao) is a way of tying a rope that holds under load but is easy to undo.\n1. Bowline: a loop that does not tighten.\n2. Reef knot: joins equal ropes.\n3. Sheet bend: joins ropes of different thickness.\n4. Clove hitch: a quick hitch on a post.\n5. Figure of eight: a stopper at the end.\n6. Anchor hitch: rope to anchor.",
		ref: "III.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-029",
		area: "meteorologija",
		level: "B",
		prompt: "What do you have to know about meteorology?",
		reworded: true,
		answer:
			"The weather is described by temperature, pressure, humidity, visibility, clouds, precipitation, wind and sea state. I measure them with a thermometer, barometer (hPa), hygrometer and anemometer.\nWind blows from higher to lower pressure. An anticyclone means high pressure and mostly fine weather, a cyclone low pressure, clouds and wind. A sharp fall in pressure announces bad weather.\nI have to know the Adriatic winds, especially bora, jugo and nevera, the signs that announce them, the Beaufort scale, fog, tides and currents, and where to get the forecast. I always check it before setting out.",
		correction:
			"When air cools, relative humidity rises (that is why dew and fog form), it does not fall.",
		ref: "III.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-030",
		area: "meteorologija",
		level: "common",
		prompt: "What do you have to know about winds, sea currents and waves?",
		reworded: true,
		answer:
			"A wind is named after the direction it blows from: N tramontana, NE bora, E levanter, SE jugo, S ostro, SW libeccio (lebić), W ponente, NW maestral. The bora is cold, dry and gusty, the most dangerous. The jugo is warm and humid and builds gradually. The maestral is a summer daytime wind, and the nevera a short, violent storm. Strength is given in knots or on the Beaufort scale from 0 to 12.\nThe Adriatic current enters along our coast towards the north-west and returns along the Italian one. It is usually weak, stronger in straits.\nA wave has height, length and period. A wind sea is raised by the wind that is blowing, a swell is long waves without wind.",
		ref: "III.5.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-031",
		area: "meteorologija",
		level: "B",
		prompt: "What are flood tide and ebb tide?",
		reworded: true,
		answer:
			"High water (plima) is the periodic rise of the sea level and low water (oseka) its fall. They are caused by the pull of the Moon and the Sun, the Moon's being stronger.\nIn the Adriatic the tides are small and mixed: usually two high and two low waters a day, sometimes only one of each. The range is about 20 to 30 cm in the south and 30 to 50 cm in the north, at most about a metre.\nPressure and wind also affect the level: with jugo and low pressure the sea is higher, with bora and high pressure lower. I find the times and heights in the Tide Tables.",
		ref: "III.5.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-032",
		area: "meteorologija",
		level: "B",
		prompt:
			"Which weather reports and warnings are there and where do you hear them?",
		reworded: true,
		answer:
			"The marine forecast with warnings of strong wind and storms is prepared by DHMZ, the Marine Meteorological Centre in Split.\nBefore setting out I read it on the notice board of the harbour master's office (lučka kapetanija) or on meteo.hr.\nAt sea, Rijeka Radio, Split Radio and Dubrovnik Radio broadcast it four times a day in Croatian and English on their VHF channels, at published times in UTC.\nFor the central Adriatic a recorded report repeats continuously on channel 67 in Croatian, English, German and Italian.\nVessels warn others of a danger, for example weather worse than forecast, with a SECURITE message.",
		correction:
			"Today the coast stations broadcast the forecast (in UTC): Rijeka radio 05:30, 12:30, 19:30 and 00:30, Split radio 05:45, 12:45, 19:45 and 00:45, Dubrovnik radio 06:20, 13:20, 20:20 and 01:20. Split radio broadcasts on channels 07, 21, 23, 28, 81 and 84.",
		ref: "III.5.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-033",
		area: "izbjegavanje-sudara",
		level: "common",
		prompt: "Which rules are there for avoiding collisions at sea?",
		reworded: true,
		answer:
			"Every vessel must keep a constant lookout, proceed at a safe speed and assess the risk of collision. The risk exists when the bearing of the other vessel does not change while the distance closes. Action must be taken in good time and clearly.\n1. Head-on: both power-driven vessels turn to starboard.\n2. Crossing power-driven vessels: the one with the other on her starboard side gives way.\n3. Overtaking: the overtaking vessel gives way.\n4. Sailing vessels: the one with the wind on the port side gives way, on the same tack the windward one.\n5. A power-driven vessel gives way to a sailing vessel, a vessel engaged in fishing and one not under command or restricted in manoeuvring.\nIn a narrow channel keep to the starboard edge. In fog nobody has priority: slow down and sound signals.",
		correction:
			"Today: there is no prescribed minimum number of degrees. A change of course must be large enough and made in good time, so that the other vessel clearly notices it.",
		ref: "IV.1",
		source: "qa-doc-question",
	},
	{
		id: "qa-034",
		area: "svjetla-znakovi",
		level: "common",
		prompt: "Which lights and day shapes do vessels show?",
		reworded: true,
		answer:
			"Lights are shown from sunset to sunrise and in poor visibility: white masthead light (225°), sidelights (112.5° each) green to starboard and red to port, white sternlight (135°).\nPower-driven: sidelights, sternlight and masthead light, from 50 m two masthead lights. Under 12 m sidelights and an all-round white light are enough.\nSailing: sidelights and sternlight, no masthead light.\nAll-round lights and black day shapes:\n1. at anchor: white (two from 50 m); ball\n2. not under command: two red; two balls\n3. aground: anchor lights and two red; three balls\n4. restricted in manoeuvring: red-white-red; ball, diamond, ball\n5. constrained by draught: three red; cylinder\n6. trawler green-white, other fishing red-white; two cones apexes together\n7. pilot: white-red; flag H\nA tug has two masthead lights (three if the tow exceeds 200 m) and a yellow light above the sternlight. A sailing boat under engine shows a cone apex down by day.\nAground vessels under 12 m need not show the two extra red lights or three balls.",
		correction:
			"A sailing vessel of any length has sidelights and a sternlight (under 20 m they may be combined in one lantern at the top of the mast). If wanted, it may carry two all-round lights at the top of the mast, red above and green below, but not together with the combined lantern (COLREG Rule 25).",
		ref: "IV.2",
		source: "qa-doc-question",
	},
	{
		id: "qa-035",
		area: "pomorstvo-manevriranje",
		level: "B",
		prompt:
			"How do you manoeuvre the boat when under way, berthing, anchoring and mooring?",
		reworded: true,
		answer:
			"Under way: I watch wind, current and waves; going astern the rudder has little effect, and a right-handed propeller then pulls the stern to port. I take waves on the bow at a small angle.\nComing alongside: I hang the fenders and get the lines ready in advance. I approach slowly, if possible bow into the wind or current.\nMooring: alongside with a bow line, stern line and spring, or stern-to, stern to the shore and bow on an anchor or mooring.\nAnchoring: I check depth, seabed and bans, approach into the wind, lower the anchor, pay out chain and go gently astern so it digs in. In fair weather I give 3 to 4 times the vertical distance from the seabed to the bow roller, more when it blows. Then I check against marks ashore that it holds.",
		correction:
			"For anchoring in fine weather use 3 to 4 times the vertical distance from the seabed to the bow roller, and when it blows, give more.",
		ref: "IV.3",
		source: "qa-doc-question",
	},
	{
		id: "qa-036",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"How do you work with the search and rescue service (MRCC) in danger and in case of pollution?",
		reworded: true,
		answer:
			"Search and rescue at sea is run by MRCC Rijeka, with the harbour master's offices and branch offices helping.\nIn distress I call it on 195 or 112, or send MAYDAY on VHF channel 16, with a DSC set first pressing the DISTRESS button. I say who I am, my exact position, what is happening, what help I need and how many we are. Then I stay on the radio and follow instructions.\nIf I hear someone else's distress call, I help as far as I can without endangering my own people and inform the centre.\nI report pollution as soon as possible, with the exact position, to the harbour master's office (lučka kapetanija) or on 195, and await instructions.",
		correction:
			"You call MRCC Rijeka on 195, as well as 112 and VHF channel 16 (the older number 9155 is no longer valid).",
		ref: "IV.4",
		source: "qa-doc-question",
	},
	{
		id: "qa-037",
		area: "sigurnost-prva-pomoc",
		level: "common",
		prompt: "Which distress signals (signali pogibelji) do you know?",
		reworded: true,
		answer:
			"Radio and electronics: MAYDAY by voice (channel 16), DSC alert, EPIRB and radar transponder (SART).\nVisual: red parachute flare or hand flare, rockets throwing red stars, orange smoke, flames on the boat, slowly raising and lowering outstretched arms, flags N and C, and a square flag with a ball or ball-like object above or below it.\nSound: continuous sounding of a horn and gunfire at intervals of about a minute.\nSOS (three short, three long, three short) by light or sound.\nFor identification from the air there is orange canvas with a black square and circle, and a dye marker in the water. I use these signals only in real distress.",
		correction:
			"Crossed oars are not on the international list of distress signals (COLREG, Annex IV), so they are left out of the answer.",
		ref: "IV.5",
		source: "qa-doc-question",
	},
	{
		id: "qa-038",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "How do you survive at sea?",
		reworded: true,
		answer:
			"In the sea I have to stay afloat and keep warm.\n1. I put on and inflate the lifejacket at once.\n2. In cold water I breathe slowly and do not panic.\n3. I keep my clothes on and cover my head if I can.\n4. I do not swim aimlessly, because it uses up strength and cools me.\n5. I stay with the boat if it floats and hold on to whatever floats.\n6. I draw my knees to my chest and cross my arms, and in a group we huddle together.\nHypothermia starts with shivering, then come confusion and drowsiness, so help must be called as soon as possible.",
		ref: "IV.6",
		source: "qa-doc-question",
	},
	{
		id: "qa-039",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt: "Which life-saving appliances must be on a boat?",
		reworded: true,
		answer:
			"The life-saving appliances depend on the purpose and the navigation area. On a boat for personal use:\n1. a lifejacket for every person, approved and of the right size, children included\n2. a lifebuoy from area III onwards\n3. a liferaft or tender in areas II and I\nIn II and I the lifejacket has a whistle and a self-igniting light, and the same applies to boats faster than 20 knots sailing at night.\nPersonal appliances are the lifejacket, lifebuoy, immersion suit and thermal protection, collective ones the lifeboat and liferaft.",
		correction:
			"According to the equipment table, a whistle and a self-igniting light on the lifejacket are mandatory in areas II and I and on boats faster than 20 kn that sail at night.",
		ref: "IV.7",
		source: "qa-doc-question",
	},
	{
		id: "qa-040",
		area: "sigurnost-prva-pomoc",
		level: "B",
		prompt:
			"What are the sources of injuries on a boat and what do you use for first aid?",
		reworded: true,
		answer:
			"Sources of injury:\n1. heat: hot exhaust manifold, fire, sun\n2. mechanical: a fall on a wet deck, a blow against equipment, fingers caught in a rope, the propeller\n3. chemical: battery acid, exhaust gases, fuel\nFor first aid I have a first aid box (a medical cabinet in I and II), kept dry, in a known place and with contents in date. I cool burns with water for a long time and cover them with clean gauze, rinse off acid with plenty of water and wrap a hypothermic person in blankets or a thermal foil. When needed I call 112 or 195, or use channel 16, and PAN PAN MEDICO for medical advice.",
		ref: "IV.8",
		source: "qa-doc-question",
	},
	{
		id: "qa-041",
		area: "vhf-radio",
		level: "B",
		prompt: "What is GMDSS and how does it work?",
		reworded: true,
		answer:
			"GMDSS is the worldwide maritime distress and safety system, fully in force since 1999. It links terrestrial and satellite communications, so a distress call always reaches someone.\nDSC sends a digital message on VHF channel 70 with the MMSI number and position. After the DISTRESS button comes a voice MAYDAY on channel 16. An EPIRB reports distress via satellite, and a SART shows up on the rescuer's radar.\nThe sea areas:\nA1: range of a VHF coast station with DSC\nA2: beyond A1, range of an MF coast station\nA3: beyond A1 and A2, within the coverage of the satellite service the ship has\nA4: everything outside A1, A2 and A3\nCroatian waters are A1.",
		correction:
			"Today: A3 is the area outside A1 and A2 within the coverage of a recognised satellite service that the ship has (Inmarsat roughly from 70° north to 70° south), and A4 is everything outside A1, A2 and A3 (the polar areas above 70° N and S). A ship with a recognised satellite service that covers the polar area (e.g. Iridium) is in A3 there.",
		ref: "D.1",
		source: "qa-doc-question",
	},
];

export default studyCards;
