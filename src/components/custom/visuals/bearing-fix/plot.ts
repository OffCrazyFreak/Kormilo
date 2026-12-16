export const landmarks = [
	{ id: "lighthouse", bearing: 40 },
	{ id: "church", bearing: 310 },
] as const;

export function direction(degrees: number) {
	const radians = (degrees * Math.PI) / 180;
	return { x: Math.sin(radians), y: -Math.cos(radians) };
}

export function plot(church: number, lighthouse: number) {
	const [a, b] = landmarks.map(({ bearing, id }) => {
		const origin = direction(bearing);
		const angle = id === "church" ? church : lighthouse;
		const d = direction(angle);
		return { origin, angle, d, id };
	});
	if (!a || !b) throw Error("Missing landmark");
	const dx = b.origin.x - a.origin.x,
		dy = b.origin.y - a.origin.y;
	const length = (dx * b.d.y - dy * b.d.x) / (a.d.x * b.d.y - a.d.y * b.d.x);
	const point = {
		x: a.origin.x + length * a.d.x,
		y: a.origin.y + length * a.d.y,
	};
	return {
		lines: [a, b],
		point,
		error: Math.round(Math.hypot(point.x, point.y) * 1000),
	};
}
