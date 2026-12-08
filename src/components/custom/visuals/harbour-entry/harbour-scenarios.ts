export const SCENARIO_IDS = ["larger-vessel", "both-small"] as const;

export type ScenarioId = (typeof SCENARIO_IDS)[number];

interface IKeyframe {
	/** Share of the animation, 0 to 1. */
	t: number;
	x: number;
	y: number;
	/** Degrees clockwise from up. */
	heading: number;
}

interface IHarbourVessel {
	id: "boat" | "ship" | "boatA" | "boatB";
	large: boolean;
	givesWay: boolean;
	keys: readonly IKeyframe[];
}

export interface IHarbourScenario {
	id: ScenarioId;

	/** Frame shown as question media, before anything has moved aside. */
	questionFrame: number;
	vessels: readonly [IHarbourVessel, IHarbourVessel];
}

/** From this share of the animation on, the scene marks who gives way. */
export const ROLES_SHOWN_AT = 0.3;

export const SCENARIOS: Record<ScenarioId, IHarbourScenario> = {
	"larger-vessel": {
		id: "larger-vessel",
		questionFrame: 0.42,
		vessels: [
			{
				id: "boat",
				large: false,
				givesWay: true,
				keys: [
					{ t: 0, x: 150, y: 70, heading: 180 },
					{ t: 0.3, x: 150, y: 150, heading: 180 },
					{ t: 0.55, x: 112, y: 182, heading: 215 },
					{ t: 1, x: 100, y: 192, heading: 200 },
				],
			},
			{
				id: "ship",
				large: true,
				givesWay: false,
				keys: [
					{ t: 0, x: 150, y: 320, heading: 0 },
					{ t: 0.35, x: 150, y: 250, heading: 0 },
					{ t: 0.6, x: 150, y: 165, heading: 0 },
					{ t: 1, x: 150, y: 62, heading: 0 },
				],
			},
		],
	},
	"both-small": {
		id: "both-small",
		questionFrame: 0.3,
		vessels: [
			{
				id: "boatA",
				large: false,
				givesWay: false,
				keys: [
					{ t: 0, x: 150, y: 70, heading: 180 },
					{ t: 0.5, x: 150, y: 170, heading: 180 },
					{ t: 1, x: 150, y: 238, heading: 180 },
				],
			},
			{
				id: "boatB",
				large: false,
				givesWay: true,
				keys: [
					{ t: 0, x: 150, y: 320, heading: 0 },
					{ t: 0.3, x: 150, y: 255, heading: 0 },
					{ t: 0.5, x: 198, y: 208, heading: 25 },
					{ t: 1, x: 206, y: 200, heading: 0 },
				],
			},
		],
	},
};

export function poseAt(keys: readonly IKeyframe[], t: number): IKeyframe {
	const first = keys[0];
	const last = keys[keys.length - 1];

	if (!first || !last) {
		return { t, x: 0, y: 0, heading: 0 };
	}

	if (t <= first.t) {
		return first;
	}

	const nextIndex = keys.findIndex((key) => key.t >= t);
	const next = keys[nextIndex];
	const previous = keys[nextIndex - 1];

	if (!next || !previous) {
		return last;
	}

	const share = (t - previous.t) / (next.t - previous.t);

	return {
		t,
		x: previous.x + (next.x - previous.x) * share,
		y: previous.y + (next.y - previous.y) * share,
		heading: previous.heading + (next.heading - previous.heading) * share,
	};
}

export function trackPath(keys: readonly IKeyframe[]): string {
	return keys
		.map((key, index) => `${index === 0 ? "M" : "L"}${key.x} ${key.y}`)
		.join(" ");
}
