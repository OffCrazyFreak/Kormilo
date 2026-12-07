export const CENTER = { x: 170, y: 170 };

/** Wind blows down the picture; smoke leaves the fire in that direction. */
const WIND = { x: 0, y: 1 };

export const PLUME_HALF_ANGLE = 32;
export const PLUME_LENGTH = 115;

interface IPoint {
	x: number;
	y: number;
}

/** Positions on the boat with the bow up, relative to the boat centre. */
export const FIRE_LOCAL: IPoint = { x: 0, y: 48 };
export const PEOPLE_LOCAL: readonly IPoint[] = [
	{ x: -12, y: -46 },
	{ x: 12, y: -46 },
	{ x: 0, y: -16 },
];

/** Screen position of a boat-local point when the bow points `heading` degrees clockwise from up. */
export function placeOnBoat(local: IPoint, heading: number): IPoint {
	const rad = (heading * Math.PI) / 180;
	const cos = Math.cos(rad);
	const sin = Math.sin(rad);

	return {
		x: CENTER.x + local.x * cos - local.y * sin,
		y: CENTER.y + local.x * sin + local.y * cos,
	};
}

export function plumeEdge(from: IPoint, sideDegrees: number): IPoint {
	const rad = (sideDegrees * Math.PI) / 180;

	return {
		x:
			from.x + PLUME_LENGTH * (WIND.x * Math.cos(rad) - WIND.y * Math.sin(rad)),
		y:
			from.y + PLUME_LENGTH * (WIND.x * Math.sin(rad) + WIND.y * Math.cos(rad)),
	};
}

/** True when the person stands inside the cone of smoke that the wind blows from the fire. */
export function isInSmoke(fire: IPoint, person: IPoint): boolean {
	const dx = person.x - fire.x;
	const dy = person.y - fire.y;
	const distance = Math.hypot(dx, dy);

	if (distance === 0 || distance > PLUME_LENGTH) {
		return false;
	}

	const cosine = (dx * WIND.x + dy * WIND.y) / distance;

	return cosine > Math.cos((PLUME_HALF_ANGLE * Math.PI) / 180);
}
