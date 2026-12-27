export const WEATHERS = ["calm", "wind"] as const;

export type Weather = (typeof WEATHERS)[number];

export const DEPTH_RANGE = { min: 2, max: 12, step: 1 } as const;

export const DEFAULT_DEPTH = 5;
export const BOW_HEIGHT = 1;
export const MAX_SCOPE = 6;

/** Lesson "Koliko lanca ili konopa?": 3 to 4 times the seabed-to-bow distance in calm conditions. */
const SCOPE_MIN = 3;
const SCOPE_MAX = 4;

/** Scope the drawing uses; the wind value is only a picture of "more", the lesson gives no number for it. */
const DRAWN_SCOPE: Record<Weather, number> = { calm: 3.5, wind: 5.5 };

interface IChainRange {
	min: number;
	max: number;
}

export function seabedToBow(depth: number): number {
	return depth + BOW_HEIGHT;
}

function chainRange(depth: number): IChainRange {
	const distance = seabedToBow(depth);

	return { min: distance * SCOPE_MIN, max: distance * SCOPE_MAX };
}

export function chainLength(depth: number, weather: Weather) {
	return seabedToBow(depth) * DRAWN_SCOPE[weather];
}

export function anchorDistance(depth: number, length: number) {
	return Math.sqrt(Math.max(0, length ** 2 - seabedToBow(depth) ** 2));
}

/** The two ends of the chain rule as shown: "18" and "24 m" for a 5 m depth. */
export function formatChainRange(depth: number): Record<"min" | "max", string> {
	const { min, max } = chainRange(depth);

	return { min: formatNumber(min), max: formatMetres(max) };
}

export function formatMetres(value: number): string {
	// No-break space keeps the unit on the number's line.
	return `${formatNumber(value)}\u00a0m`;
}

function formatNumber(value: number): string {
	return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

/** Schematic boat length for the top view; the lesson gives none, so it is never labelled. */
const BOAT_METRES = 8;

export function boatShareOfRadius(depth: number, length: number): number {
	return BOAT_METRES / (anchorDistance(depth, length) + BOAT_METRES);
}
