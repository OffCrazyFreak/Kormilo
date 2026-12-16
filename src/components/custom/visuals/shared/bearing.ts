/** Bearing in degrees (0 = north, clockwise) of an offset in screen coordinates, where y grows downwards. */
export function bearingFrom(dx: number, dy: number): number {
	const degrees = (Math.atan2(dx, -dy) * 180) / Math.PI;

	return (degrees + 360) % 360;
}

export function normalizeDegrees(degrees: number): number {
	return ((degrees % 360) + 360) % 360;
}

/** Keep SVG attributes identical when server and browser trigonometry differs in the last decimal. */
export function dialPoint(
	x: number,
	y: number,
	angle: number,
	radius: number,
): [number, number] {
	const radians = (angle * Math.PI) / 180;
	return [
		Number((x + radius * Math.sin(radians)).toFixed(4)),
		Number((y - radius * Math.cos(radians)).toFixed(4)),
	];
}
