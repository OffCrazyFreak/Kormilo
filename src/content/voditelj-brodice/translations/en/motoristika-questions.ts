import type { IQuestion } from "@/content/types";

const DODATAK_7 =
	"Pravilnik o brodicama i jahtama (Ordinance on Boats and Yachts), Annex 7, area 2";

const questions: IQuestion[] = [
	{
		id: "motoristika-001",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "In what order do the strokes of a four-stroke engine follow?",
		options: [
			{
				id: "a",
				text: "Intake, compression, expansion, exhaust",
				correct: true,
			},
			{
				id: "b",
				text: "Compression, intake, exhaust, expansion",
				correct: false,
			},
			{
				id: "c",
				text: "Intake, expansion, compression, exhaust",
				correct: false,
			},
			{
				id: "d",
				text: "Exhaust, intake, expansion, compression",
				correct: false,
			},
		],
		explanation:
			"The engine first draws in the mixture (or air) and compresses it. After combustion the gases push the piston down (the power stroke), and then they are expelled through the exhaust.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-002",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "How is the fuel ignited in a diesel engine?",
		options: [
			{ id: "a", text: "By the spark of a spark plug", correct: false },
			{
				id: "b",
				text: "It ignites by itself in the very hot compressed air",
				correct: true,
			},
			{
				id: "c",
				text: "By a flame from a heater that burns all the time",
				correct: false,
			},
			{
				id: "d",
				text: "The carburettor ignites it before it enters the cylinder",
				correct: false,
			},
		],
		explanation:
			"A diesel compresses pure air until it gets very hot. The injector sprays fuel into that hot air and it ignites by itself, which is why a diesel has no spark plug.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-003",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "true-false",
		prompt:
			"A diesel engine has a spark plug and a carburettor, just like a petrol engine.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"A diesel has neither a carburettor nor a spark plug. Instead it has a high-pressure pump and an injector.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-004",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt: "How does a two-stroke engine differ from a four-stroke engine?",
		options: [
			{ id: "a", text: "It has two cylinders instead of four", correct: false },
			{
				id: "b",
				text: "It completes its cycle in one revolution and has ports instead of valves",
				correct: true,
			},
			{ id: "c", text: "It runs only on diesel fuel", correct: false },
			{ id: "d", text: "It has twice as many valves", correct: false },
		],
		explanation:
			"The number of strokes has nothing to do with the number of cylinders. A two-stroke engine does everything in two strokes, and the mixture enters and leaves through ports in the cylinder that the piston opens.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-005",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"The animation shows the piston moving up with both valves closed before combustion. Which stroke is this?",
		media: {
			visual: "four-stroke-engine",
			props: { mode: "four-stroke", stroke: "compression", paused: true },
		},
		options: [
			{ id: "a", text: "Intake", correct: false },
			{ id: "b", text: "Compression", correct: true },
			{ id: "c", text: "Expansion", correct: false },
			{ id: "d", text: "Exhaust", correct: false },
		],
		explanation:
			"In compression both valves are closed and the piston moves up, compressing the mixture or the air. In exhaust the piston also moves up, but the exhaust valve is open.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-006",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "single",
		prompt:
			"Which stroke of a four-stroke engine is the only one that produces power?",
		options: [
			{ id: "a", text: "Intake", correct: false },
			{ id: "b", text: "Compression", correct: false },
			{ id: "c", text: "Expansion", correct: true },
			{ id: "d", text: "Exhaust", correct: false },
		],
		explanation:
			"In expansion the combustion gases push the piston down and so turn the shaft. The other three strokes use up part of that energy.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-007",
		area: "motoristika",
		lesson: "vrste-motora-i-taktovi",
		level: "B",
		type: "multi",
		prompt: "Which parts belong to a diesel engine? Mark all correct answers.",
		options: [
			{ id: "a", text: "High-pressure fuel pump", correct: true },
			{ id: "b", text: "Injector", correct: true },
			{ id: "c", text: "Spark plug", correct: false },
			{ id: "d", text: "Carburettor", correct: false },
		],
		explanation:
			"A diesel gets its fuel from a high-pressure pump through an injector. A spark plug and a carburettor belong to a petrol engine.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-008",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "How is a classic two-stroke petrol outboard engine lubricated?",
		options: [
			{
				id: "a",
				text: "With oil from the crankcase, driven by an oil pump",
				correct: false,
			},
			{
				id: "b",
				text: "With oil mixed into the fuel in the ratio set by the manufacturer",
				correct: true,
			},
			{
				id: "c",
				text: "With seawater that passes through the engine",
				correct: false,
			},
			{ id: "d", text: "With grease applied once a year", correct: false },
		],
		explanation:
			"A two-stroke petrol engine burns a mixture of petrol and oil, so the oil lubricates it as the fuel passes through the engine. A crankcase with a pump is found on a four-stroke engine.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-009",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "What do you use to check the oil level in a four-stroke engine?",
		options: [
			{ id: "a", text: "A dipstick", correct: true },
			{ id: "b", text: "An ammeter", correct: false },
			{ id: "c", text: "A fuel gauge", correct: false },
		],
		explanation:
			"The oil sits in the crankcase, and the dipstick shows the level with marks for the minimum and maximum.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-010",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt: "What is indirect water cooling?",
		options: [
			{
				id: "a",
				text: "Seawater passes through the engine and flows out",
				correct: false,
			},
			{
				id: "b",
				text: "Fresh water circulates through the engine and is cooled by seawater in a heat exchanger",
				correct: true,
			},
			{ id: "c", text: "A fan and fins cool the engine", correct: false },
			{
				id: "d",
				text: "The engine cools the oil from the crankcase",
				correct: false,
			},
		],
		explanation:
			"With indirect cooling the engine has a closed circuit of fresh water. Seawater only cools that circuit in the heat exchanger, so salt does not get into the engine.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-011",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "single",
		prompt:
			"What do you do with the seawater cooling valve of an inboard engine?",
		options: [
			{
				id: "a",
				text: "Open it before starting; after shutting down it is advisable to close it",
				correct: true,
			},
			{
				id: "b",
				text: "Keep it closed all the time, the engine opens the way for the water itself",
				correct: false,
			},
			{
				id: "c",
				text: "Open it only once the engine has warmed up",
				correct: false,
			},
			{ id: "d", text: "Open it only during a service", correct: false },
		],
		explanation:
			"Without an open valve the engine has no cooling and will overheat. Closing it after shutting down reduces the risk of the sea getting into the boat if a hose or seal fails.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-012",
		area: "motoristika",
		lesson: "podmazivanje-i-hladenje",
		level: "B",
		type: "true-false",
		prompt:
			"If no cooling-water check jet comes out of an outboard engine, the cooling is probably not working.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"The check jet shows that the pump is moving water through the engine. If there is none, reduce the throttle and check the intake before the engine overheats.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-013",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "multi",
		prompt:
			"What do you check before starting the engine? Mark all correct answers.",
		options: [
			{
				id: "a",
				text: "The amount of fuel and the fuel supply to the engine",
				correct: true,
			},
			{ id: "b", text: "The oil level and the cooling system", correct: true },
			{ id: "c", text: "That the propeller is free", correct: true },
			{
				id: "d",
				text: "That the gearbox is in the position for going ahead",
				correct: false,
			},
		],
		explanation:
			"Before starting you check the fuel, oil, cooling, battery and that the propeller is free. The gearbox must be in neutral, not in gear.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-014",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"A petrol engine is installed in an enclosed space. What must you do before starting it?",
		options: [
			{
				id: "a",
				text: "Ventilate the engine space with the blower",
				correct: true,
			},
			{ id: "b", text: "Close the seawater valve", correct: false },
			{ id: "c", text: "Pour a little fuel into the intake", correct: false },
			{
				id: "d",
				text: "Nothing special, turning the key is enough",
				correct: false,
			},
		],
		explanation:
			"Petrol vapour is heavier than air and collects at the bottom. A spark when starting can ignite it, so the space is ventilated with the blower first.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-015",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "What does the pressure gauge on the engine panel show?",
		options: [
			{ id: "a", text: "The cooling water temperature", correct: false },
			{ id: "b", text: "The oil pressure", correct: true },
			{ id: "c", text: "The battery voltage", correct: false },
			{ id: "d", text: "The number of revolutions", correct: false },
		],
		explanation:
			"The pressure gauge measures the pressure of the lubricating oil. Temperature is shown by the thermometer, voltage by the voltmeter and revolutions by the rev counter.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-016",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt:
			"A cold engine has just been started. How do you drive until it warms up?",
		options: [
			{
				id: "a",
				text: "At full throttle, so it warms up faster",
				correct: false,
			},
			{
				id: "b",
				text: "Gently, without high revs and full load",
				correct: true,
			},
			{
				id: "c",
				text: "You must not set off at all until half an hour has passed",
				correct: false,
			},
		],
		explanation:
			"A cold engine is not yet well lubricated and its parts are not at working temperature. Gentle driving warms it up without unnecessary wear.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-017",
		area: "motoristika",
		lesson: "priprema-upucivanje-i-nadzor",
		level: "B",
		type: "single",
		prompt: "What is the kill cord (switch) on an outboard engine for?",
		options: [
			{
				id: "a",
				text: "It stops the engine if the driver falls or moves away from the helm",
				correct: true,
			},
			{
				id: "b",
				text: "It keeps the engine tilted up when sailing in shallow water",
				correct: false,
			},
			{ id: "c", text: "It earths the engine when refuelling", correct: false },
			{
				id: "d",
				text: "It serves as a spare pull cord for starting",
				correct: false,
			},
		],
		explanation:
			"The cord is attached to the driver. If they fall into the sea or away from the helm, the cord pulls out the switch and the engine stops, so the boat does not speed off with nobody on board.",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-018",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "multi",
		prompt: "Which signs point to an engine fault? Mark all correct answers.",
		options: [
			{ id: "a", text: "A sudden drop in oil pressure", correct: true },
			{ id: "b", text: "A steady rise in temperature", correct: true },
			{ id: "c", text: "A drop in voltage on the voltmeter", correct: true },
			{
				id: "d",
				text: "An even sound and a steady check jet",
				correct: false,
			},
		],
		explanation:
			"A drop in oil pressure, voltage or revolutions and a rise in temperature mean that something is not working as it should. An even sound and a steady jet are a sign that everything is fine.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-019",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "The engine temperature is rising. What is the first correct step?",
		options: [
			{
				id: "a",
				text: "Open the throttle so the wind cools the engine better",
				correct: false,
			},
			{
				id: "b",
				text: "Reduce the throttle and watch the temperature, then check the seawater intake",
				correct: true,
			},
			{ id: "c", text: "Pour cold seawater over the engine", correct: false },
			{
				id: "d",
				text: "Do nothing until an alarm sounds",
				correct: false,
			},
		],
		explanation:
			"A lower load means less heat. Common causes of overheating are a worn impeller, a blocked seawater intake (a plastic bag, algae) or a closed valve.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-020",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "The oil pressure suddenly drops almost to zero. What do you do?",
		options: [
			{ id: "a", text: "Stop the engine immediately", correct: true },
			{
				id: "b",
				text: "Carry on to the harbour and check there",
				correct: false,
			},
			{
				id: "c",
				text: "Open the throttle so the pump pushes the oil harder",
				correct: false,
			},
		],
		explanation:
			"Without oil pressure the engine parts run unlubricated and are quickly damaged. Stop the engine, check the oil level and look for a leak.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-021",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"An older two-stroke petrol engine is hard to start and misfires. What do you check first?",
		options: [
			{
				id: "a",
				text: "The spark plug, because on a two-stroke it easily gets oily and sooted up",
				correct: true,
			},
			{ id: "b", text: "The injector", correct: false },
			{
				id: "c",
				text: "The electrolyte level in the battery",
				correct: false,
			},
			{ id: "d", text: "The ballast tank filter", correct: false },
		],
		explanation:
			"On a two-stroke engine the oil in the mixture can foul the spark plug, so it does not give a good spark. An injector is found on a diesel, not on a petrol engine.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-022",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt:
			"Your engine has stopped near the shore and you cannot start it, and the wind is carrying you towards rocks. The depth is 6 m. What comes first?",
		options: [
			{
				id: "a",
				text: "Drop the anchor so you are not carried onto the shore, then look for the fault or for help",
				correct: true,
			},
			{
				id: "b",
				text: "Take the engine apart until you find the fault",
				correct: false,
			},
			{ id: "c", text: "Jump into the sea and push the boat", correct: false },
			{ id: "d", text: "Wait for the wind to drop by itself", correct: false },
		],
		explanation:
			"The greatest danger is running aground, so you first stop the boat with the anchor. Only then do you calmly look for the fault and, if needed, call for help on the VHF radio (PAN PAN).",
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-023",
		area: "motoristika",
		lesson: "kvarovi-i-dijagnostika",
		level: "B",
		type: "single",
		prompt: "Fuel is burning in the engine space. What must you not do?",
		options: [
			{ id: "a", text: "Close the fuel supply", correct: false },
			{ id: "b", text: "Put out the fire with water", correct: true },
			{
				id: "c",
				text: "Use a CO₂ or powder extinguisher",
				correct: false,
			},
			{ id: "d", text: "Stop the engine", correct: false },
		],
		explanation:
			"Fuel floats on water, so the water spreads it and the fire spreads too. Stop the engine, close the fuel and the openings, then fight the fire with a CO₂ or powder extinguisher.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-024",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt: "What kind of electric current does a battery supply?",
		options: [
			{ id: "a", text: "Direct current only", correct: true },
			{ id: "b", text: "Alternating current only", correct: false },
			{
				id: "c",
				text: "Direct or alternating current, depending on a switch",
				correct: false,
			},
		],
		explanation:
			"A battery supplies only direct current. That is why the VHF radio and the other devices on the boat run on direct current.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-025",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"You connect two 12 V batteries in series (the plus of one to the minus of the other). What is the voltage?",
		options: [
			{ id: "a", text: "12 V", correct: false },
			{ id: "b", text: "24 V", correct: true },
			{ id: "c", text: "6 V", correct: false },
			{ id: "d", text: "48 V", correct: false },
		],
		explanation:
			"A series connection adds the voltages: 12 V + 12 V = 24 V. A parallel connection keeps 12 V and adds the capacity.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-026",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "single",
		prompt:
			"The electrolyte level in a lead-acid battery has dropped. What do you top it up with?",
		options: [
			{ id: "a", text: "Distilled water", correct: true },
			{ id: "b", text: "Seawater", correct: false },
			{ id: "c", text: "Tap water", correct: false },
			{ id: "d", text: "New sulphuric acid", correct: false },
		],
		explanation:
			"Water evaporates from the electrolyte, but the acid stays. That is why distilled water is added until the level is about 1 cm above the plates.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-027",
		area: "motoristika",
		lesson: "akumulator-i-instalacije",
		level: "B",
		type: "true-false",
		prompt:
			"A lead-acid battery can release an explosive gas while charging, so it should be kept in a ventilated space.",
		options: [
			{ id: "t", text: "True", correct: true },
			{ id: "f", text: "False", correct: false },
		],
		explanation:
			"Charging produces hydrogen, which forms an explosive mixture with air. Ventilation and avoiding sparks prevent an explosion.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-028",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "Where are the passengers while you refuel?",
		options: [
			{
				id: "a",
				text: "They go ashore, and only the crew stays on the boat",
				correct: true,
			},
			{
				id: "b",
				text: "They stay on the boat, but must not smoke",
				correct: false,
			},
			{
				id: "c",
				text: "They stay in the cabin with the doors closed",
				correct: false,
			},
		],
		explanation:
			"If a fire or an explosion happens, as few people as possible should be on the boat. Passengers come back only when refuelling is finished and the engine space is ventilated.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-029",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "multi",
		prompt: "What must you do before refuelling? Mark all correct answers.",
		options: [
			{ id: "a", text: "Stop the engine", correct: true },
			{ id: "b", text: "Have the extinguisher ready", correct: true },
			{ id: "c", text: "Close the openings on the deck", correct: true },
			{
				id: "d",
				text: "Switch on the blower in the engine space and leave the engine in neutral",
				correct: false,
			},
		],
		explanation:
			"The engine must be off, the extinguisher ready and the openings closed so that vapour does not get inside. The engine is started only after refuelling and ventilation.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-030",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "A little fuel has been spilt on the deck. What do you do?",
		options: [
			{ id: "a", text: "I wash it into the sea with water", correct: false },
			{
				id: "b",
				text: "I wipe it up with a dry cloth or an absorbent and put it in a marked place",
				correct: true,
			},
			{ id: "c", text: "I leave it to evaporate", correct: false },
			{
				id: "d",
				text: "I sprinkle it with detergent and rinse it off",
				correct: false,
			},
		],
		explanation:
			"Washing it off would only move the fuel into the sea. You soak it up and dispose of it as waste, and the vapour disperses with ventilation.",
		ruleRef: DODATAK_7,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-031",
		area: "motoristika",
		lesson: "tocenje-goriva",
		level: "B",
		type: "single",
		prompt: "The fuel has been filled. In what order do you carry on?",
		options: [
			{
				id: "a",
				text: "Ventilate the engine space, start the engine, board the passengers",
				correct: true,
			},
			{
				id: "b",
				text: "Board the passengers, start the engine, ventilate along the way",
				correct: false,
			},
			{
				id: "c",
				text: "Start the engine, board the passengers, no ventilation is needed",
				correct: false,
			},
		],
		explanation:
			"The vapour must be removed before the first spark when starting. Passengers get on last, when it is certain that the engine runs without problems.",
		ruleRef: DODATAK_7,
		difficulty: 3,
		source: "original",
	},
	{
		id: "motoristika-032",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "What do you do with waste oil from the engine on a boat?",
		options: [
			{
				id: "a",
				text: "Collect it in a container and hand it over ashore",
				correct: true,
			},
			{
				id: "b",
				text: "Pour it into the sea far from the shore",
				correct: false,
			},
			{ id: "c", text: "Mix it with fuel and burn it", correct: false },
			{ id: "d", text: "Pour it into the bilge", correct: false },
		],
		explanation:
			"There must be a container for waste oil on the boat. Oil and all petroleum products must not go into the sea, neither near nor far from the shore.",
		ruleRef: `MARPOL Annex I; ${DODATAK_7}`,
		difficulty: 1,
		source: "original",
	},
	{
		id: "motoristika-033",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Oil has leaked from your boat into the sea. What is correct?",
		options: [
			{
				id: "a",
				text: "Sail away before anyone notices",
				correct: false,
			},
			{
				id: "b",
				text: "Stop the source, contain and soak up the slick, and notify the harbour master's office (lučka kapetanija)",
				correct: true,
			},
			{
				id: "c",
				text: "Sprinkle the slick with detergent so that it sinks",
				correct: false,
			},
			{
				id: "d",
				text: "Break up the slick by driving the engine through it",
				correct: false,
			},
		],
		explanation:
			"The skipper must immediately stop the spill from spreading and report it to the harbour master's office, which organises the clean-up. Detergent does not remove oil, it only scatters it across the sea.",
		ruleRef: DODATAK_7,
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-034",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "true-false",
		prompt:
			"You may pump oily water from the bilge into the sea if you are far enough from the shore.",
		options: [
			{ id: "t", text: "True", correct: false },
			{ id: "f", text: "False", correct: true },
		],
		explanation:
			"Oil must not go into the sea, whatever the distance. Soak up the oil from the bilge with an absorbent and hand it over in the harbour.",
		ruleRef: "MARPOL Annex I",
		difficulty: 2,
		source: "original",
	},
	{
		id: "motoristika-035",
		area: "motoristika",
		lesson: "zastita-mora",
		level: "B",
		type: "single",
		prompt: "Where does the sewage (black water) from a boat with a tank go?",
		options: [
			{
				id: "a",
				text: "It is collected in the tank and emptied at a pump-out facility in a harbour or marina",
				correct: true,
			},
			{
				id: "b",
				text: "It is discharged into the sea as soon as the tank is half full",
				correct: false,
			},
			{
				id: "c",
				text: "It is mixed with fuel and burnt in the engine",
				correct: false,
			},
		],
		explanation:
			"The tank holds the sewage until you hand it over ashore. Discharging sanitary waste water into the sea is not allowed.",
		ruleRef:
			"Pravilnik o brodicama, čamcima i jahtama (Ordinance on Boats, Small Craft and Yachts, NN 13/20), 4.1.16",
		difficulty: 3,
		source: "original",
	},
];

export default questions;
