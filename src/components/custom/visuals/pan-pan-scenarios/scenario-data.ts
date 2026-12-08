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

interface IScenario {
	answer: SignalId;
	icon: LucideIcon;
}

/** Only situations the lesson "PAN PAN i SECURITE", the MAYDAY lesson and the questions vhf-radio-019, 025 and 027 name. */
export const SCENARIOS = {
	fire: {
		answer: "mayday",
		icon: Flame,
	},
	flooding: {
		answer: "mayday",
		icon: Droplets,
	},
	"man-overboard": {
		answer: "mayday",
		icon: LifeBuoy,
	},
	rudder: {
		answer: "pan-pan",
		icon: Ship,
	},
	propeller: {
		answer: "pan-pan",
		icon: Fan,
	},
	engine: {
		answer: "pan-pan",
		icon: Anchor,
	},
	"minor-fire": {
		answer: "pan-pan",
		icon: Flame,
	},
	medico: {
		answer: "pan-pan",
		icon: HeartPulse,
	},
	log: {
		answer: "securite",
		icon: TreePine,
	},
	buoy: {
		answer: "securite",
		icon: CircleDot,
	},
	"loose-boat": {
		answer: "securite",
		icon: Unlink,
	},
	storm: {
		answer: "securite",
		icon: CloudLightning,
	},
} as const satisfies Record<string, IScenario>;

export type ScenarioId = keyof typeof SCENARIOS;

export const SCENARIO_IDS = Object.keys(SCENARIOS) as ScenarioId[];
