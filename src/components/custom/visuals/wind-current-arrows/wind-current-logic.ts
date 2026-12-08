export const DIRECTIONS = ["N", "E", "S", "W"] as const;
export type Direction = (typeof DIRECTIONS)[number];

export type StreamKind = "wind" | "current";

/** Degrees clockwise from north. */
export const DIRECTION_ANGLE: Record<Direction, number> = {
	N: 0,
	E: 90,
	S: 180,
	W: 270,
};

/** The boat of the lesson example sails east, so the picture matches question 025. */
export const BOAT_HEADING = 90;

/** The direction the air or the water really moves: wind is named by its source, current by its target. */
export function movingAngle(kind: StreamKind, named: Direction): number {
	const angle = DIRECTION_ANGLE[named];

	return kind === "wind" ? (angle + 180) % 360 : angle;
}

export function directionAt(angle: number): Direction {
	return DIRECTIONS.find((d) => DIRECTION_ANGLE[d] === angle) ?? "N";
}

type StreamEffect = "bow" | "stern" | "side";

/** Wind or current pushing against the bow slows the boat, from astern speeds it up, from the side sets it off course. */
export function streamEffect(kind: StreamKind, named: Direction): StreamEffect {
	const relative = (movingAngle(kind, named) - BOAT_HEADING + 360) % 360;

	if (relative === 0) {
		return "stern";
	}

	return relative === 180 ? "bow" : "side";
}
