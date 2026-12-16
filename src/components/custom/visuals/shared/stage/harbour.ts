import { type Point, rad, range, type Scene } from "./scene";
export function noise(i: number) {
	const n = Math.sin(617 * i + 23) * 43758.54;
	return n - Math.floor(n);
}
export function ocean(s: Scene, horizon = 0, night = false) {
	const c = s.c;
	if (horizon) sky(s, horizon, night);
	s.gradient(
		horizon,
		450,
		...(night
			? ["#27486a", "#0c2849", "#041328"]
			: ["#278da0", "#12617c", "#073453"]),
	);
	range(470).forEach((i) => {
		const t = noise(i + 100),
			x = noise(i) * 850 - 30 + 3 * Math.sin(s.time + i),
			y = horizon + (450 - horizon) * t;
		c.fillStyle =
			Math.abs(x - 650) < t * 75 && horizon ? "#ffeac35a" : "#b9ffff22";
		c.fillRect(x, y, 3 + t * noise(i + 29) * 34, 1 + t * 1.6);
	});
}
export function boat(
	s: Scene,
	origin: Point,
	size: number,
	heading = 0,
	pitch = 0,
	roll = 0,
	night = false,
	keel = false,
) {
	const a = heading * rad;
	function p(x: number, y: number, z: number): Point {
		return [
			origin[0] + size * (x * Math.cos(a) - z * Math.sin(a)),
			origin[1] + size * (y + z * pitch + x * roll),
			origin[2] + size * (z * Math.cos(a) + x * Math.sin(a)),
		];
	}
	function hull(w: number, y: number, len: number): Point[] {
		const outline: [number, number][] = [
			[0, -3],
			[0.58, -2.3],
			[0.93, -1.25],
			[1, 0],
			[0.9, 2.7],
			[-0.9, 2.7],
			[-1, 0],
			[-0.93, -1.25],
			[-0.58, -2.3],
		];
		return outline.map(([x, z]) =>
			p(x * w, y + Math.max(0, -z - 1) * 0.08, z * len),
		);
	}
	const [deck, rail, glass, stripe] = night
		? (["#47617b", "#6885a4", "#0a1a33", "#183651"] as const)
		: (["#fff4d8", "#ffffff", "#13506a", "#143961"] as const);
	if (keel) s.loft(hull(0.34, -0.6, 0.81), hull(0.9, 0, 0.96), "#da5335");
	s.loft(hull(0.9, 0, 0.96), hull(0.98, 0.18, 0.99), stripe);
	s.loft(hull(0.98, 0.18, 0.99), hull(1, 0.61, 1), deck);
	s.loft(hull(1, 0.61, 1), hull(1.02, 0.68, 1), rail);
	s.paint();
	function block(
		w: number,
		y: number,
		z: number,
		d: number,
		h: number,
		color: string,
	) {
		function corners(level: number) {
			return [
				p(-w, level, z - d),
				p(w, level, z - d),
				p(w, level, z + d),
				p(-w, level, z + d),
			];
		}
		s.loft(corners(y), corners(y + h), color);
		s.paint();
	}
	block(0.81, 0.68, 0.38, 1.27, 0.31, deck);
	block(0.72, 0.99, 0.1, 0.91, 0.49, glass);
	[-1, 1].forEach((i) => {
		for (const z of [-0.8, 0.15, 1])
			s.line(
				p(i * 0.725, 0.99, z),
				p(i * 0.725, 1.48, z),
				rail,
				Math.max(1, size * s.scale * 0.035),
			);
	});
	block(0.85, 1.48, 0.1, 1.09, 0.12, rail);
	block(0.19, 1.6, 0.5, 0.18, 0.17, glass);
	s.line(
		p(0, 1.7, 0.5),
		p(0, 2.35, 0.5),
		rail,
		Math.max(1, size * s.scale * 0.035),
	);
	s.line(
		p(-0.23, 2.06, 0.5),
		p(0.23, 2.06, 0.5),
		rail,
		Math.max(1, size * s.scale * 0.026),
	);
	[-1, 1].forEach((side) => {
		const line = [
			p(0, 1.09, -2.91),
			p(0.56 * side, 1, -2.22),
			p(0.9 * side, 0.94, -1.25),
		];
		for (const [i, v] of line.entries()) {
			const prev = line[i - 1];
			if (prev) s.line(prev, v, rail, 1.7);
			s.line(v, [v[0], v[1] - 0.26 * size, v[2]], rail, 2);
		}
	});
}
export function tower(s: Scene, x: number, z: number, k: number) {
	function drum(y: number, r: number, h: number, color: string, end = r) {
		s.drum([x, k * y, z], r * k, h * k, color, end * k);
		s.paint();
	}
	drum(0, 2.6, 0.36, "#545c68", 2.3);
	drum(0.36, 2.3, 0.33, "#9d9686", 1.69);
	drum(0.69, 1.69, 0.2, "#71845e", 1.41);
	drum(0.89, 0.82, 1.16, "#fff1d2", 0.7);
	drum(2.05, 0.7, 0.82, "#eb4c38", 0.62);
	drum(2.87, 0.62, 1.03, "#fff1d2", 0.52);
	drum(3.9, 0.8, 0.15, "#263950");
	drum(4.05, 0.48, 0.66, "#43647b");
	for (const i of range(16)) {
		const a = (i * Math.PI) / 8,
			px = x + Math.sin(a) * 0.78 * k,
			pz = z + Math.cos(a) * 0.78 * k;
		s.line([px, 4 * k, pz], [px, 4.41 * k, pz], "#172d44", 1.8);
	}
	drum(4.41, 0.8, 0.04, "#263950");
	drum(4.71, 0.66, 0.48, "#c83326", 0.04);
	drum(5.19, 0.029, 0.36, "#192d45");
}

function sky(s: Scene, horizon: number, night: boolean) {
	const c = s.c;
	s.gradient(
		0,
		horizon,
		...(night
			? ["#041027", "#153461", "#82678a"]
			: ["#438cc4", "#a8e4ed", "#ffe4af"]),
	);
	if (night) stars(c, horizon);
	s.glow(658, horizon * 0.48, 84, night ? "#c3dffe" : "#fff0bd");
	hills(s, horizon, night);
}
function hills(s: Scene, horizon: number, night: boolean) {
	for (const layer of range(3)) {
		const ridge: [number, number][] = range(83).map((i) => [
			i * 10,
			horizon -
				(1 + Math.sin(i * 0.12 + layer * 2)) * horizon * 0.08 -
				7 * noise(i + layer) +
				layer * 6,
		]);
		s.path(
			[[0, horizon], ...ridge, [820, horizon]],
			(night
				? ["#27395e", "#142b4b", "#0a223e"]
				: ["#8fb1b4", "#618e9e", "#386a80"])[layer] ?? "#386a80",
		);
	}
}
function stars(c: CanvasRenderingContext2D, horizon: number) {
	for (const i of range(130)) {
		c.fillStyle = `rgba(255,255,255,${noise(i + 7)})`;
		c.fillRect(800 * noise(i), horizon * noise(i + 400), 2, 2);
	}
}
