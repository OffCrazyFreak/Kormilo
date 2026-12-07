import {
	Anchor,
	CircleDot,
	CloudLightning,
	Droplets,
	Fan,
	Flame,
	HeartPulse,
	LifeBuoy,
	type LucideIcon,
	Ship,
	TreePine,
	Unlink,
} from "lucide-react";
import type { SignalId } from "@/components/custom/visuals/pan-pan-scenarios/signal-levels";

export interface IScenario {
	text: string;
	answer: SignalId;
	reason: string;
	icon: LucideIcon;
}

/** Only situations the lesson "PAN PAN i SECURITE", the MAYDAY lesson and the questions vhf-radio-019, 025 and 027 name. */
export const SCENARIOS = {
	fire: {
		text: "Požar se širi po brodici i spremaš se napustiti je.",
		answer: "mayday",
		reason:
			"Požar koji se širi i napuštanje plovila su neposredna životna opasnost.",
		icon: Flame,
	},
	flooding: {
		text: "More prodire u brodicu.",
		answer: "mayday",
		reason: "Prodor mora ugrožava plovilo i ljude, to je neposredna opasnost.",
		icon: Droplets,
	},
	"man-overboard": {
		text: "Osoba je pala u more.",
		answer: "mayday",
		reason:
			"Osoba u moru je u neposrednoj životnoj opasnosti, pa je to MAYDAY.",
		icon: LifeBuoy,
	},
	rudder: {
		text: "Kormilo ti je otpalo, ali je brodica stabilna i nitko nije ozlijeđen.",
		answer: "pan-pan",
		reason:
			"Gubitak kormila je ozbiljan problem za koji trebaš pomoć, ali ljudi nisu u neposrednoj životnoj opasnosti.",
		icon: Ship,
	},
	propeller: {
		text: "Vijak ti je otpao, ali je brodica stabilna i nitko nije ozlijeđen.",
		answer: "pan-pan",
		reason:
			"Gubitak vijka je ozbiljan problem, ali nitko nije u neposrednoj životnoj opasnosti.",
		icon: Fan,
	},
	engine: {
		text: "Motor ti se pokvario, a brodica je usidrena na sigurnom.",
		answer: "pan-pan",
		reason:
			"Kvar motora na sigurnom je ozbiljan problem, ali nema neposredne opasnosti za život.",
		icon: Anchor,
	},
	"minor-fire": {
		text: "Na brodici je manji požar.",
		answer: "pan-pan",
		reason:
			"Manji požar je žurnost. Požar koji se širi ili ga ne možeš ugasiti bio bi MAYDAY.",
		icon: Flame,
	},
	medico: {
		text: "Član posade ima jaku bol u prsima i otežano disanje. Pri svijesti je, a treba ti liječnički savjet.",
		answer: "pan-pan",
		reason:
			"Teška bolest je žurnost. Uz PAN PAN dodaš MEDICO i opišeš osobu i stanje.",
		icon: HeartPulse,
	},
	log: {
		text: "Vidiš plutajući balvan u plovnom putu.",
		answer: "securite",
		reason:
			"Balvan je opasnost za druge, ali nitko nije u nevolji. To je upozorenje.",
		icon: TreePine,
	},
	buoy: {
		text: "Vidiš otkinutu plutaču koja pluta u plovnom putu.",
		answer: "securite",
		reason:
			"Predmet koji pluta je opasnost za druge, ali nitko nije u nevolji. To je upozorenje za sigurnost plovidbe.",
		icon: CircleDot,
	},
	"loose-boat": {
		text: "Vidiš odvezanu brodicu u kanalu.",
		answer: "securite",
		reason: "Odvezana brodica je opasnost za druge, pa je to upozorenje.",
		icon: Unlink,
	},
	storm: {
		text: "Stiže nevrijeme jače od prognoze.",
		answer: "securite",
		reason: "Nevrijeme jače od prognoze je upozorenje drugima.",
		icon: CloudLightning,
	},
} as const satisfies Record<string, IScenario>;

export type ScenarioId = keyof typeof SCENARIOS;

export const SCENARIO_IDS = Object.keys(SCENARIOS) as ScenarioId[];
