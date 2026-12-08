import type messages from "@/messages/hr/visuals/four-stroke-engine.json";

export const ENGINE_MODES = ["four-stroke", "two-stroke", "diesel"] as const;

export type EngineMode = (typeof ENGINE_MODES)[number];

export const STROKE_IDS = [
	"intake",
	"compression",
	"power",
	"exhaust",
] as const;

export type StrokeId = (typeof STROKE_IDS)[number];

interface IStroke {
	id: StrokeId;
	/** Message key under `strokeNames`. */
	name: keyof typeof messages.strokeNames;
	/** Message key under `strokeTexts`. */
	text: keyof typeof messages.strokeTexts;
}

export const CYCLES: Record<EngineMode, IStroke[]> = {
	"four-stroke": [
		{ id: "intake", name: "intake", text: "petrolIntake" },
		{ id: "compression", name: "compression", text: "petrolCompression" },
		{ id: "power", name: "power", text: "petrolPower" },
		{ id: "exhaust", name: "exhaust", text: "exhaust" },
	],
	diesel: [
		{ id: "intake", name: "intake", text: "dieselIntake" },
		{ id: "compression", name: "compression", text: "dieselCompression" },
		{ id: "power", name: "power", text: "dieselPower" },
		{ id: "exhaust", name: "exhaust", text: "exhaust" },
	],
	"two-stroke": [
		{
			id: "compression",
			name: "twoStrokeCompression",
			text: "twoStrokeCompression",
		},
		{ id: "power", name: "twoStrokePower", text: "twoStrokePower" },
	],
};

/** Degrees of crank rotation per full cycle: two turns for four strokes, one for two. */
export function cycleDegrees(mode: EngineMode): number {
	return mode === "two-stroke" ? 360 : 720;
}

/** Each stroke is half a crank turn; two-stroke starts at bottom dead centre going up. */
export function strokeIndexAt(mode: EngineMode, angle: number): number {
	const turn =
		((angle % cycleDegrees(mode)) + cycleDegrees(mode)) % cycleDegrees(mode);

	return Math.floor(turn / 180);
}

/** Crank angle in the middle of a stroke, for a frozen picture. */
export function middleOf(mode: EngineMode, stroke: StrokeId): number {
	const index = CYCLES[mode].findIndex((item) => item.id === stroke);

	return Math.max(0, index) * 180 + 90;
}

/** Piston height above bottom dead centre (0 to 1). Four-stroke angle 0 is top dead centre; two-stroke 0 is bottom. */
export function pistonLift(mode: EngineMode, angle: number): number {
	const radians =
		((mode === "two-stroke" ? angle + 180 : angle) * Math.PI) / 180;
	const crank = 1;
	const rod = 3.2;
	const height =
		crank * Math.cos(radians) +
		Math.sqrt(rod ** 2 - (crank * Math.sin(radians)) ** 2);

	return (height - (rod - crank)) / (2 * crank);
}
