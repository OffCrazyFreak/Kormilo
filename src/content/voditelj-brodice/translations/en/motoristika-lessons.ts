import type { ILesson } from "@/content/types";

const lessons: ILesson[] = [
	{
		slug: "vrste-motora-i-taktovi",
		area: "motoristika",
		order: 1,
		title: "Engine types and strokes",
		summary:
			"Petrol and diesel, two-stroke and four-stroke, inboard and outboard: how they differ and how they work.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Boat engines can be divided in several ways:\n\n- by position: **inboard** (inside the hull) and **outboard** (hangs on the stern)\n- by fuel: **petrol** (Otto) and **diesel**\n- by operation: **two-stroke** and **four-stroke**\n- by number of cylinders: single-cylinder and multi-cylinder\n\nYou see electric motors more and more often, but the exam asks about internal combustion engines.",
			},
			{
				type: "table",
				level: "B",
				caption: "Petrol and diesel engine",
				columns: ["", "Petrol (Otto)", "Diesel"],
				rows: [
					[
						"Fuel",
						"Petrol (two-stroke: a mixture of petrol and oil)",
						"Diesel fuel (gas oil)",
					],
					[
						"How the mixture forms",
						"A carburettor or injection mixes air and fuel",
						"Only air is drawn in, the fuel is injected later",
					],
					[
						"Ignition",
						"A spark from the spark plug near top dead centre",
						"Self-ignition in strongly heated compressed air",
					],
					[
						"Key parts",
						"Spark plug, carburettor or injectors",
						"High-pressure pump and injector nozzle, no spark plug",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"In a diesel engine the piston compresses clean air so much that it heats up to several hundred degrees (about 700 °C). The pump then injects fuel through the injector nozzle as a fine mist and it ignites by itself. That is why a diesel needs no spark plug.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption:
					"Start the animation and follow the valves and the piston through the four strokes.",
				props: { mode: "four-stroke" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **four-stroke engine** has four strokes:\n\n1. **Intake**: the piston moves down, the intake valve is open and the mixture (or air in a diesel) enters.\n2. **Compression**: both valves are closed, the piston moves up and compresses.\n3. **Expansion (power stroke)**: the mixture burns and the gases push the piston down. Only this stroke produces power.\n4. **Exhaust**: the exhaust valve opens, the piston moves up and pushes the gases out.\n\nFor the whole cycle the crankshaft makes two turns.",
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Switch to the two-stroke engine and compare.",
				props: { mode: "two-stroke" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **two-stroke engine** does everything in two strokes, that is, in one turn:\n\n1. **Gas exchange and compression**: fresh mixture enters, old gases leave, the piston compresses.\n2. **Combustion and expansion**: the power stroke.\n\nThere are no valves. The mixture enters and leaves through **ports** in the cylinder wall, which the piston opens and closes.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Four strokes: intake, compression, expansion, exhaust.",
					"Two-stroke: gas exchange and compression, then combustion and expansion. No valves, it has ports.",
					"A petrol engine is ignited by a spark plug, a diesel ignites by itself from hot compressed air.",
					"The only stroke that produces power is expansion (the power stroke).",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-001" },
			{ type: "check", level: "B", questionId: "motoristika-004" },
		],
		cheatSheet: [
			"Four-stroke: intake, compression, expansion, exhaust (two turns of the shaft).",
			"Two-stroke: two strokes, one turn, ports instead of valves.",
			"Otto: spark plug and spark. Diesel: injector nozzle and self-ignition.",
			"A diesel has no carburettor and no spark plug.",
		],
		source: "original",
	},
	{
		slug: "podmazivanje-i-hladenje",
		area: "motoristika",
		order: 2,
		title: "Lubrication and cooling",
		summary:
			"How oil and water protect the engine, and why the seawater valve is so important.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Oil reduces friction between moving parts and carries away some of the heat. Without oil an engine seizes quickly.\n\n- **Two-stroke petrol**: the oil goes in together with the fuel as a **mixture**. The ratio depends on the engine. Newer engines have a separate oil tank and meter the oil themselves.\n- **Four-stroke**: the oil stays in the **crankcase** at the bottom of the engine and an oil pump drives it through channels. You check the level with the **dipstick**.\n\nThe oil is changed after the number of running hours the manufacturer specifies.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"If the oil pressure suddenly drops, **stop the engine at once**. An engine without lubrication is damaged in a short time, and oil that leaks somewhere can end up in the sea.",
			},
			{
				type: "table",
				level: "B",
				caption: "Ways of cooling",
				columns: ["Type", "How it works", "Note"],
				rows: [
					[
						"Air",
						"A fan and fins on the engine carry the heat away",
						"Check that the fan is free",
					],
					[
						"Direct water",
						"Seawater passes through the engine and flows out",
						"Cheaper and more common",
					],
					[
						"Indirect water",
						"Fresh water circulates through the engine and is cooled in a heat exchanger by seawater",
						"The engine is protected from salt",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "cooling-circuit",
				caption:
					"Switch between direct and indirect cooling and follow where each water goes.",
				props: { mode: "direct" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"With water cooling, seawater enters through the **seawater valve** on the hull. **Open** it before starting, otherwise the engine has no cooling. After stopping the engine it is advisable to **close** it, because seals can fail and the boat can flood.\n\nOn an outboard engine, look at the **check jet** (tell-tale) of water on the side of the housing. If there is no jet, the cooling is not working.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"A two-stroke petrol engine is lubricated by a mixture of oil and fuel.",
					"A four-stroke has a crankcase and an oil pump, the level is measured with a dipstick.",
					"Seawater valve: open before starting, close after stopping.",
					"No check jet on an outboard engine: the cooling is not working.",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-008" },
			{ type: "check", level: "B", questionId: "motoristika-011" },
		],
		cheatSheet: [
			"Two-stroke: oil in the fuel (mixture). Four-stroke: crankcase, pump, dipstick.",
			"Sudden drop in oil pressure: stop the engine at once.",
			"Cooling: air, direct water (seawater), indirect water (fresh water and heat exchanger).",
			"Open the seawater valve before starting, close it after stopping.",
		],
		source: "original",
	},
	{
		slug: "priprema-upucivanje-i-nadzor",
		area: "motoristika",
		order: 3,
		title: "Preparing, starting and monitoring the engine",
		summary:
			"What to check before starting, how to start and stop the engine, and what the instruments tell you.",
		level: "B",
		minutes: 7,
		blocks: [
			{
				type: "remember",
				level: "B",
				title: "Check before starting",
				items: [
					"Whether there is enough fuel, with a reserve.",
					"Whether the fuel supply from the tank to the engine is open and intact.",
					"The oil level (with the dipstick) or the mixture for a two-stroke.",
					"Cooling: the seawater valve is open or the fan is free.",
					"The battery, if the engine is started with an electric starter.",
					"Whether the propeller is free (no rope or net around it).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"You may start a petrol engine in an enclosed space only after you have **ventilated the space with the blower**. Petrol vapour is heavier than air, collects at the bottom and a spark can ignite it. The installation must be such that the engine cannot be started before ventilation.",
			},
			{
				type: "visual",
				level: "B",
				visual: "bilge-ventilation",
				caption:
					"Go through the steps before starting and see where the vapour goes.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**How an engine is started:**\n\n- small outboard: by pulling the rope or with an electric starter\n- small diesel: by hand, using the decompression lever and flywheel\n- larger engines: with an electric starter (from the battery)\n- very large: with compressed air\n\nBefore starting, the gear lever must be in the **neutral position**. On an outboard engine, attach the **kill cord** (switch) to yourself: if you fall, the engine stops.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Until the engine reaches its working temperature, drive gently, without high revs and full load. When stopping, reduce the throttle to idle speed, let the engine run briefly in neutral, then stop it.",
			},
			{
				type: "table",
				level: "B",
				caption: "Instruments for monitoring the engine",
				columns: ["Instrument", "What it shows"],
				rows: [
					["Pressure gauge", "Oil pressure"],
					["Thermometer", "Temperature of the coolant (and the oil)"],
					["Rev counter", "Engine revolutions per minute"],
					["Voltmeter", "Battery and charging voltage"],
					["Ammeter", "Charging or consumption current"],
					["Fuel gauge", "How much fuel is in the tank"],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "four-stroke-engine",
				caption: "Look at the instrument panel and which readings are normal.",
				props: { mode: "instruments" },
			},
			{
				type: "text",
				level: "B",
				markdown:
					"You also monitor the engine without instruments: by **hearing** (a change in sound), by **sight** (smoke, the check jet) and by **touch** of the outlet water (it must not be hot).",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"Normal is about 60 to 80 °C and an oil pressure of about 3 bar, depending on the engine. For the exam it is useful to know what each instrument shows and what a sudden change means.",
			},
			{ type: "check", level: "B", questionId: "motoristika-013" },
			{ type: "check", level: "B", questionId: "motoristika-016" },
		],
		cheatSheet: [
			"Before starting: fuel, supply, oil, cooling, battery, free propeller.",
			"Petrol engine in an enclosed space: ventilate with the blower first.",
			"Start in neutral, with the kill cord attached.",
			"The pressure gauge is oil pressure, the thermometer temperature, the voltmeter voltage.",
			"Drive gently until working temperature.",
		],
		source: "original",
	},
	{
		slug: "kvarovi-i-dijagnostika",
		area: "motoristika",
		order: 4,
		title: "Faults and diagnostics",
		summary:
			"How to recognise a fault from its signs, what you can do yourself at sea and how to react to overheating or fire.",
		level: "B",
		minutes: 8,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A fault usually announces itself. Watch for:\n\n- a drop in voltage, revs or **oil pressure**\n- a rise in **temperature**\n- the check jet of water disappearing\n- a change in sound, strong vibrations or unusual smoke",
			},
			{
				type: "table",
				level: "B",
				caption: "Sign, possible cause and what to do",
				columns: ["Sign", "Possible cause", "What to do"],
				rows: [
					[
						"Petrol engine does not start",
						"No fuel, fuel supply closed, oiled-up spark plug, kill cord pulled out",
						"Check the fuel and supply, clean or replace the spark plug, put the cord back",
					],
					[
						"Diesel does not start or stalls",
						"Dirty fuel or air filter, air in the fuel, weak battery",
						"Clean or replace the filters, check the battery",
					],
					[
						"Temperature rises, no check jet",
						"Worn impeller (the rubber wheel of the pump), blocked intake (bag, algae), closed valve",
						"Reduce to idle speed; if there is no jet, stop the engine and check the intake and impeller",
					],
					[
						"Oil pressure drops suddenly",
						"Low oil or pump fault",
						"Stop the engine at once",
					],
					[
						"Strong vibrations",
						"Something wound round the propeller or a damaged propeller",
						"Stop the engine and inspect the propeller",
					],
				],
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Overheating:** if the temperature keeps rising even after you reduce the throttle, stop the engine and look for the cause.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"Before you touch the propeller or the engine with your hand, **stop the engine** and remove the key or the kill cord. A propeller that starts by accident causes serious injury.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**The engine has stopped and will not start:** first make sure that wind or current is not carrying you onto the shore or a rock. If it is shallow enough, **anchor**. Then look calmly for the fault. If you need help, call on the VHF radio with a **PAN PAN** message (urgency). If people are in immediate danger to life, it is **MAYDAY**.",
			},
			{
				type: "remember",
				level: "B",
				title: "Spare parts and tools",
				items: [
					"Petrol: spark plugs, propeller shear pin and tools.",
					"Diesel: injector nozzles, air, oil and fuel filters and tools.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Fire in the engine space:** stop the engine and close the fuel supply, and do not open the cover wide. The other steps and the extinguishing agents are in the lesson Fire on a boat.",
			},
			{ type: "check", level: "B", questionId: "motoristika-019" },
			{ type: "check", level: "B", questionId: "motoristika-022" },
		],
		cheatSheet: [
			"Signs of a fault: drop in oil pressure, voltage or revs, rising temperature, no jet.",
			"Overheating: reduce the throttle, watch the temperature, check the seawater intake.",
			"Oil pressure drops: stop the engine at once.",
			"Engine stopped: do not let it carry you onto the shore, anchor, PAN PAN if needed.",
			"Burning fuel is not put out with water.",
		],
		source: "original",
	},
	{
		slug: "akumulator-i-instalacije",
		area: "motoristika",
		order: 5,
		title: "Battery and boat installations",
		summary:
			"Types of battery, series and parallel connection, maintenance and dangers, and which installations a boat has.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"A battery gives only **direct current**. On a boat it starts the engine and powers the VHF radio, the lights and other devices. A cell has a voltage of **2 V**: six cells give **12 V**, twelve cells **24 V**.",
			},
			{
				type: "table",
				level: "B",
				caption: "Types of battery",
				columns: ["Type", "Electrolyte", "Maintenance"],
				rows: [
					[
						"Lead-acid (most common)",
						"Diluted sulphuric acid",
						"Check the electrolyte level, top up with distilled water",
					],
					[
						"Steel (more expensive)",
						"Diluted potassium hydroxide solution",
						"Similar to lead-acid",
					],
					[
						"Sealed dry and gel",
						"Bound, cannot leak out",
						"Only keep the connections clean",
					],
				],
			},
			{
				type: "table",
				level: "B",
				caption: "Example: two batteries of 12 V and 100 Ah",
				columns: ["Connection", "What adds up", "Result"],
				rows: [
					["Series (plus to minus)", "Voltage", "24 V, 100 Ah"],
					[
						"Parallel (plus to plus, minus to minus)",
						"Capacity and current",
						"12 V, 200 Ah",
					],
				],
			},
			{
				type: "visual",
				level: "B",
				visual: "battery-wiring",
				caption: "Switch between series and parallel connection.",
			},
			{
				type: "remember",
				level: "B",
				title: "Maintenance",
				items: [
					"The electrolyte must be about 1 cm above the plates. If it drops, top up with distilled water.",
					"Keep the connections (terminals) clean and coat them with protective grease.",
					"Fix the battery firmly so that it does not move in waves.",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"A lead-acid battery gives off **explosive gas** (hydrogen) while charging. Keep it in a ventilated space, with no sparks or flames. The electrolyte corrodes skin, clothing and the hull. When removing a battery, disconnect the **negative** first, and when connecting, connect it last, so that you do not short-circuit with a spanner.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"**Boat installations** are all the pipes and lines on the boat:\n\n- electric cables\n- fuel supply\n- oil lines (e.g. steering hydraulics)\n- engine cooling water\n- drinking and sanitary water\n- pipes of the waste (black) tanks and bilge\n\nThe floor in the engine space should be made of non-slip plate. Wipe up any stain of oil or fuel at once.",
			},
			{ type: "check", level: "B", questionId: "motoristika-025" },
			{ type: "check", level: "B", questionId: "motoristika-027" },
		],
		cheatSheet: [
			"A battery gives direct current; a cell is 2 V, 6 cells are 12 V.",
			"Series connection adds voltage, parallel adds capacity (current).",
			"Electrolyte about 1 cm above the plates, top up with distilled water.",
			"Charging produces explosive gas: ventilation, no sparks.",
		],
		source: "original",
	},
	{
		slug: "tocenje-goriva",
		area: "motoristika",
		order: 6,
		title: "Fuelling safely",
		summary:
			"The order of steps at a fuel station for boats and what to do with spilled fuel.",
		level: "B",
		minutes: 5,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"Fuelling is one of the most dangerous moments on a boat: fuel vapour, static electricity and a single spark can cause a fire or an explosion. That is why there is a clear order.",
			},
			{
				type: "example",
				level: "B",
				title: "Order at the station",
				markdown:
					"1. Come alongside and **moor the boat firmly**.\n2. **Stop the engine** and all devices that can spark.\n3. **Disembark the passengers**, only the crew stays on the boat.\n4. **No smoking** and no open flame.\n5. Have the **fire extinguisher** ready.\n6. **Close the openings** on the deck so that vapour does not get inside.\n7. Discharge the **static electricity** (earthing clamp or the nozzle in constant contact with the tank filler neck).\n8. Fuel. The skipper (voditelj brodice) stays **at the fuelling point** the whole time.\n9. After fuelling, **ventilate** the engine space and the tank space with the blower.\n10. Only then **start the engine** and **embark the passengers**.",
			},
			{
				type: "visual",
				level: "B",
				visual: "fuelling-order",
				caption:
					"Put the steps in order at the station: the engine and the passengers change state only at their own step.",
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Never wash** spilled fuel into the sea with water. Wipe it up with a dry cloth or an absorbent (e.g. sawdust) and put it in the place marked for it.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"Always set out with **enough fuel and a reserve**, in a tank of an approved type. A practical rule of many boaters: a third of the fuel for the trip out, a third for the return and a third in reserve.",
			},
			{
				type: "remember",
				level: "B",
				items: [
					"Passengers get off before fuelling and get on again only when the engine has been started after ventilation.",
					"Engine stopped, no smoking, extinguisher ready, openings closed.",
					"The skipper is always at the fuelling point.",
					"Spilled fuel is wiped up, not washed away.",
				],
			},
			{ type: "check", level: "B", questionId: "motoristika-029" },
			{ type: "check", level: "B", questionId: "motoristika-031" },
		],
		cheatSheet: [
			"Moor, stop the engine, disembark passengers, no smoking, extinguisher ready, close the openings.",
			"Discharge static electricity before and during fuelling.",
			"After fuelling ventilate, then start the engine, then embark the passengers.",
			"Spilled fuel: dry cloth or absorbent, never water.",
		],
		source: "original",
	},
	{
		slug: "zastita-mora",
		area: "motoristika",
		order: 7,
		title: "Protecting the sea from pollution",
		summary:
			"What may and may not go into the sea, where to put oil, rubbish and waste water, and how to react to a spill.",
		level: "B",
		minutes: 6,
		blocks: [
			{
				type: "text",
				level: "B",
				markdown:
					"The rules on pollution from vessels come from the international convention **MARPOL** and from Croatian regulations. The basic rule is simple: **oil, fuel and rubbish do not go into the sea**. “Oil” is the collective name for petroleum and all its products, so fuel as well.",
			},
			{
				type: "table",
				level: "B",
				caption: "Where to put waste",
				columns: ["Waste", "What to do with it"],
				rows: [
					[
						"Waste oil, filters",
						"Into a waste oil container, hand it in ashore",
					],
					[
						"Oily bilge water",
						"Do not pump it into the sea; soak up the oil with an absorbent, hand it in at the harbour",
					],
					[
						"Sewage (black water)",
						"Collected in a tank and emptied at a facility in the harbour or marina",
					],
					["Rubbish, plastic, glass", "In a bag or bin, put it ashore"],
				],
			},
			{
				type: "remember",
				level: "B",
				items: [
					"There must be a waste oil container on the boat.",
					"Keep oil supplies so that they cannot leak into the sea even if the packaging is damaged.",
					"Plastic and glass take hundreds of years to break down in the sea.",
					"Report any pollution you see to the harbour master's office (lučka kapetanija).",
				],
			},
			{
				type: "warning",
				level: "B",
				markdown:
					"**Oil spill from your boat:** stop the source, fence off the slick (e.g. with a rope or a floating boom) and pick up what you can with absorbents. Notify the nearest **harbour master's office** or its branch office (ispostava), or call **195**, at once. Misdemeanour proceedings follow, and the fines are high.",
			},
			{
				type: "text",
				level: "B",
				markdown:
					"The **ballast tanks** of large ships take in seawater in one port and discharge it in another. Foreign species of organisms travel with that water, so ballast water may be exchanged and discharged only according to the rules. On a boat it matters more that you know the **waste tanks** have their own valve, which you do not open at sea.",
			},
			{
				type: "source-note",
				level: "B",
				markdown:
					"For boats the following applies: the Ordinance on Boats (Pravilnik o brodicama, NN 13/20, 4.1.15, 4.1.16 and 4.1.18) bans discharging oil, sanitary waste water and rubbish into the sea at any distance. MARPOL Annex V (the Mediterranean Sea is a special area) allows only comminuted food waste at 12 NM or further.",
			},
			{ type: "check", level: "B", questionId: "motoristika-033" },
			{ type: "check", level: "B", questionId: "motoristika-035" },
		],
		cheatSheet: [
			"Oil, fuel and rubbish do not go into the sea (MARPOL).",
			"A waste oil container is mandatory.",
			"Sewage goes into the tank and is emptied in the harbour.",
			"Spill: stop it, fence it off, soak it up, report it to the harbour master's office (lučka kapetanija) or on 195.",
		],
		source: "original",
	},
];

export default lessons;
