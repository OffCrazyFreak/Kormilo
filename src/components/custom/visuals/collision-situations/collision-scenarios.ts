import type { IVesselState } from "@/components/custom/visuals/collision-situations/collision-rules";

export const SCENARIO_IDS = [
	"head-on",
	"crossing",
	"overtaking",
	"sail-opposite-tacks",
	"sail-same-tack",
	"power-vs-sail",
] as const;

export type ScenarioId = (typeof SCENARIO_IDS)[number];

export interface IScenario {
	id: ScenarioId;
	explanationId: ScenarioId | "crossing-stand-on";
	/** Your vessel. */
	own: IVesselState;
	other: IVesselState;
	/** Degrees the wind blows from, for sailing scenarios. */
	windFrom?: number;
	speeds: [number, number];
}

function power(x: number, y: number, heading: number): IVesselState {
	return { x, y, heading, kind: "power" };
}

function sail(x: number, y: number, heading: number): IVesselState {
	return { x, y, heading, kind: "sail" };
}

export const SCENARIOS: Record<ScenarioId, IScenario> = {
	"head-on": {
		id: "head-on",
		explanationId: "head-on",
		own: power(150, 250, 0),
		other: power(150, 50, 180),
		speeds: [90, 90],
	},
	crossing: {
		id: "crossing",
		explanationId: "crossing",
		own: power(150, 250, 0),
		other: power(262, 140, 270),
		speeds: [90, 90],
	},
	overtaking: {
		id: "overtaking",
		explanationId: "overtaking",
		own: power(150, 262, 0),
		other: sail(150, 150, 0),
		windFrom: 270,
		speeds: [150, 50],
	},
	"sail-opposite-tacks": {
		id: "sail-opposite-tacks",
		explanationId: "sail-opposite-tacks",
		own: sail(80, 230, 45),
		other: sail(220, 230, 315),
		windFrom: 0,
		speeds: [80, 80],
	},
	"sail-same-tack": {
		id: "sail-same-tack",
		explanationId: "sail-same-tack",
		own: sail(215, 250, 340),
		other: sail(105, 240, 20),
		windFrom: 90,
		speeds: [80, 80],
	},
	"power-vs-sail": {
		id: "power-vs-sail",
		explanationId: "power-vs-sail",
		own: power(150, 250, 0),
		other: sail(262, 140, 270),
		windFrom: 0,
		speeds: [90, 70],
	},
};

/** Swaps who "you" are, so the same crossing can be shown from the stand-on vessel. */
export function crossingAsStandOn(): IScenario {
	return {
		...SCENARIOS.crossing,
		own: power(150, 250, 0),
		other: power(38, 140, 90),
		explanationId: "crossing-stand-on",
	};
}
