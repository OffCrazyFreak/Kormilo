export const SYSTEMS = ["anticiklona", "ciklona"] as const;
export type PressureSystem = (typeof SYSTEMS)[number];

export const TRENDS = ["raste", "pada", "nagli"] as const;
export type PressureTrend = (typeof TRENDS)[number];

interface IPoint {
	x: number;
	y: number;
}

export const TREND_READINGS = {
	raste: [1011, 1011.4, 1012, 1013, 1013.4, 1014, 1014.8],
	pada: [1019, 1018.6, 1017.8, 1017.4, 1017, 1016.3, 1016],
	nagli: [1019, 1018.9, 1018.5, 1018, 1016, 1013, 1010],
} as const;

// Contours and wind share the same distortion so the flow follows the local isobars.
function point(radius: number, angle: number): IPoint {
	const distance =
		radius *
		(1 +
			0.1 * Math.sin(angle * 3 + 0.4) +
			0.04 * Math.sin(angle * 5) +
			0.07 * Math.cos(angle * 2));
	const x = distance * Math.cos(angle);
	return { x: 317 + x, y: 198 + distance * 0.76 * Math.sin(angle) + x * 0.2 };
}

function line(length: number, sample: (index: number) => IPoint) {
	return (
		"M" +
		Array.from({ length }, (_, index) => {
			const { x, y } = sample(index);
			return `${x.toFixed(1)},${y.toFixed(1)}`;
		}).join("L")
	);
}

const CONTOURS = [
	[66, 0.22],
	[125, -0.68],
	[190, 0.06],
	[255, -0.68],
	[325, 3.57],
	[403, -0.68],
] as const;
export const ISOBARS = CONTOURS.map(([radius, angle]) => ({
	...point(radius, angle),
	path: `${line(180, (i) => point(radius, (i * Math.PI) / 90))}Z`,
}));

function wind(direction: number) {
	const arrows = [0.92, 2.1, 3.54, 5.05].map((angle) => {
		function sample(i: number) {
			const step = (i - 15) * direction;
			return point(154 + step * 0.65, angle + step * 0.017);
		}
		const tip = sample(29),
			prev = sample(28);
		const rotation =
			(Math.atan2(tip.y - prev.y, tip.x - prev.x) * 180) / Math.PI;
		return {
			path: line(30, sample),
			head: `translate(${tip.x} ${tip.y}) rotate(${rotation})`,
		};
	});
	const trails = Array.from({ length: 145 }, (_, i) => {
		const radius = 49 + Math.sqrt(i / 145) * 392;
		const angle = i * 2.399;
		return line(14, (j) =>
			point(
				radius + j * direction * 0.67,
				angle + (direction * j * 2.8) / radius,
			),
		);
	});
	return { arrows, trails };
}
export const WIND = { anticiklona: wind(1), ciklona: wind(-1) };
