import type { IStudyCard } from "@/content/types";

// Page 8 of the Q&A doc: the radio communication list. Questions are the doc's words, answers are written from our lessons.
const studyCards: IStudyCard[] = [
	{
		id: "qa-108",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you work a VHF set?",
		reworded: true,
		answer:
			"Switch the set on with the Volume knob; after switching on it is on channel 16. Turn the squelch only until the noise disappears, never all the way, because you lose weak and distant calls.\nHold the PTT button on the microphone while you speak; when you release it, you listen. Before a call, listen to check that the channel is free, and speak slowly, clearly and briefly.\nFor close-range talk use 1 W, and for distress, urgency and safety use full power (25 W). While underway keep the VHF on and listen to channel 16 (156.8 MHz). In a harbour you may use the VHF only for port operations, manoeuvring, and for distress, urgency and safety.",
		ref: "Radio 1",
		source: "qa-doc-question",
	},
	{
		id: "qa-109",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you send a MAYDAY message?",
		reworded: true,
		answer:
			"You send MAYDAY only when people or the vessel are in immediate danger to life, for example when a person falls into the sea and you cannot pull them out at once. Channel 16, power 25 W, the skipper decides.\nIn order: 1. MAYDAY three times. 2. THIS IS and the boat's name three times, then the call sign. 3. MAYDAY and the name and call sign once. 4. Position. 5. Kind of danger. 6. Kind of help you need. 7. Number of people and other important information. 8. OVER.\nYou can also report it by phone: MRCC Rijeka 195 or 112. If you have DSC, first press the red DISTRESS button, then straight away MAYDAY by voice on channel 16.\nYou send MAYDAY RELAY when you notice someone else's distress and the vessel in trouble cannot report it herself. If you hear a MAYDAY that nobody acknowledges within about 5 minutes, pass it on with a MAYDAY RELAY message. While the operation lasts, the station running it asks for silence with SEELONCE MAYDAY and lifts it with SEELONCE FEENEE.",
		correction:
			"Person overboard: if you lose sight of them or cannot pull them out, send MAYDAY on channel 16 at once or call 195 (MRCC Rijeka).",
		ref: "Radio 2",
		source: "qa-doc-question",
	},
	{
		id: "qa-110",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you send a PAN PAN message?",
		reworded: true,
		answer:
			"PAN PAN is urgency: a serious problem, but no immediate danger to life, for example an engine failure, the loss of a propeller or rudder, a small fire, a serious injury or illness.\nIt goes out on channel 16 in the same order as MAYDAY: PAN PAN three times, ALL STATIONS three times, THIS IS and the boat's name three times, call sign, position, the problem and the help you need. When someone answers, you switch to a working channel.\nIf you need medical advice, add MEDICO and describe the person and the condition.",
		ref: "Radio 3",
		source: "qa-doc-question",
	},
	{
		id: "qa-111",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you send a SECURITE message?",
		reworded: true,
		answer:
			"SECURITE is a warning about a danger to navigation, for example a floating log or an unlit light.\nThe announcement goes out on channel 16: SECURITE three times, ALL STATIONS three times, THIS IS and the boat's name three times, then you say on which working channel you will give the information.\nYou give the information itself on that working channel: what was seen, where (position) and when, then OUT.",
		ref: "Radio 4",
		source: "qa-doc-question",
	},
	{
		id: "qa-112",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you call another ship in routine communication?",
		reworded: true,
		answer:
			"First listen to check that the channel is free. Say the name of the station you call up to three times, then THIS IS and your own name, then OVER.\nA call on channel 16 may last one minute at most, and the conversation goes on the agreed working channel. Calling for longer is a maritime offence: a fine, and your certificate may also be taken away. For a marina use channel 17.\nOVER hands the word to the other side, and OUT ends the conversation. For close stations use low power (1 W).\nExample: Luna, Luna, Luna, THIS IS Galeb, Galeb. OVER. Luna replies: Galeb, THIS IS Luna. Switch to channel 72. OVER.",
		ref: "Radio 5",
		source: "qa-doc-question",
	},
	{
		id: "qa-113",
		area: "vhf-radio",
		level: "B",
		prompt: "How do you spell letters and figures (spelling out)?",
		reworded: true,
		answer:
			"Spelling out means saying letters and figures with the international table, when the link is poor or the word is hard (the name of a boat or an island, a call sign).\nLetters: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.\nFigures: Nadazero, Unaone, Bissotwo, Terrathree, Kartefour, Pantafive, Soxisix, Setteseven, Oktoeight, Novenine (exam questions often write only the first half, for example nada, una, biso). Example: 9A2817 is Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.",
		ref: "Radio 6",
		source: "qa-doc-question",
	},
	{
		id: "qa-114",
		area: "vhf-radio",
		level: "B",
		prompt: "What is GMDSS and which areas does it have?",
		reworded: true,
		answer:
			"GMDSS is the worldwide maritime system for distress and safety, in full operation since 1 February 1999. It links satellite and terrestrial communications.\nAreas: A1 is the range of a VHF coast station with which continuous DSC alerting is possible, A2 is the range of an MF coast station, A3 is the area outside A1 and A2 within range of a recognised satellite service that the ship has (Inmarsat, roughly from 70° north to 70° south), A4 is everything outside A1, A2 and A3 (the polar areas above 70° N and S). A ship with a recognised satellite service that covers the polar area (for example Iridium) is in A3 there. The Croatian sea is area A1.\nBesides DSC on channel 70 there are EPIRB and SART.",
		ref: "Radio 7",
		source: "qa-doc-question",
	},
	{
		id: "qa-115",
		area: "vhf-radio",
		level: "B",
		prompt: "What is an EPIRB?",
		reworded: true,
		answer:
			"An EPIRB is a floating radio beacon that reports distress and position through a satellite (406 MHz). It is part of GMDSS.",
		ref: "Radio 8",
		source: "qa-doc-question",
	},
	{
		id: "qa-116",
		area: "vhf-radio",
		level: "B",
		prompt: "What is a SART?",
		reworded: true,
		answer:
			"A SART is a radar transponder. On the rescuer's radar it shows a row of dots that leads to you. It is part of GMDSS.",
		ref: "Radio 9",
		source: "qa-doc-question",
	},
];

export default studyCards;
