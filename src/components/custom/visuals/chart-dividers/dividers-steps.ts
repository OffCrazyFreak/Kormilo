interface IPoint {
	x: number;
	y: number;
}

export const START = { A: { x: 270, y: 345 }, B: { x: 510, y: 185 } };
export type Pin = keyof typeof START;
const limits = { A: [255, 360, 290, 360], B: [455, 565, 158, 243] } as const;

export function constrain(pin: Pin, x: number, y: number): IPoint {
	const [left, right, top, bottom] = limits[pin];
	return {
		x: Math.max(left, Math.min(right, x)),
		y: Math.max(top, Math.min(bottom, y)),
	};
}

const MINUTE = 136;
const NORTH = 39;
const ORIGIN_Y = 6;

export function latitudeY(minutes: number) {
	return ORIGIN_Y + (NORTH - minutes) * MINUTE;
}

export function measure({ A, B }: typeof START) {
	const span = Math.hypot(B.x - A.x, B.y - A.y);
	const midY = (A.y + B.y) / 2;
	const upperY = Math.max(24, Math.min(396 - span, midY - span / 2));
	// Round once in hundredths so the displayed subtraction always balances.
	const upper = Math.round((NORTH - (upperY - ORIGIN_Y) / MINUTE) * 100);
	const distance = Math.round((span / MINUTE) * 100);
	return {
		span,
		midY,
		upperY,
		upper: upper / 100,
		lower: (upper - distance) / 100,
		distance: distance / 100,
	};
}
