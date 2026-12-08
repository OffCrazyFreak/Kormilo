export const CURRENT_SIDES = ["pramac", "krma", "bok"] as const;

export type CurrentSide = (typeof CURRENT_SIDES)[number];

/** Log speed starts at 4 kn so a 3 kn bow current never pushes the boat backwards over ground. */
export const LOG_RANGE = { min: 4, max: 10, step: 1 };
export const CURRENT_RANGE = { min: 1, max: 3, step: 1 };

export interface IVector {
	x: number;
	y: number;
}

export interface ISpeeds {
	/** Speed through water along the heading, what the log shows; the heading points up (negative y). */
	water: IVector;
	/** Where the water moves; the side names say where the current meets the boat. */
	current: IVector;
	/** Water plus current, what the GPS shows. */
	ground: IVector;
	groundSpeed: number;
}

export function computeSpeeds(
	log: number,
	currentSpeed: number,
	side: CurrentSide,
): ISpeeds {
	const water = { x: 0, y: -log };
	const current = currentVector(currentSpeed, side);
	const ground = { x: water.x + current.x, y: water.y + current.y };

	return {
		water,
		current,
		ground,
		groundSpeed: Math.hypot(ground.x, ground.y),
	};
}

function currentVector(speed: number, side: CurrentSide): IVector {
	if (side === "pramac") {
		return { x: 0, y: speed };
	}

	if (side === "krma") {
		return { x: 0, y: -speed };
	}

	// From the starboard beam the water flows to port, so the boat drifts left.
	return { x: -speed, y: 0 };
}
