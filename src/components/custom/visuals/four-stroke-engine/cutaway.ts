import { type Point, range, type Scene } from "../shared/stage/scene";
export function cutaway(
	s: Scene,
	angle: number,
	gas: string,
	intake: number,
	exhaust: number,
	ignition: boolean,
	labels: [string, string, string],
) {
	s.gradient(0, 450, "#173953", "#051724");
	s.camera(14 + s.orbit, 10, 1, 345);
	const crank: Point = [53 * Math.sin(angle), 53 * Math.cos(angle), 0];
	const y = crank[1] + Math.sqrt(161 ** 2 - crank[0] ** 2);
	shell(s);
	const center: Point = [0, 0, 0],
		pin: Point = [0, y, 0];
	for (const [w, color] of [
		[54, "#15273b"],
		[42, "#c0d5e0"],
		[22, "#6e8fa7"],
	] as const) {
		s.line(center, crank, color, w + 8);
		s.line(crank, pin, color, w * 0.68);
	}
	function joint(p: Point) {
		const [x, v] = s.project(p);
		for (const [r, color] of [
			[21, "#283a50"],
			[17, "#dbe6eb"],
			[10, "#708797"],
			[6, "#132c41"],
		] as const) {
			s.c.fillStyle = color;
			s.c.beginPath();
			s.c.arc(x, v, r, 0, 2 * Math.PI);
			s.c.fill();
		}
	}
	joint(center);
	joint(crank);
	drum(s, y + 21, 75, 253 - y - 21, gas);
	drum(s, y - 21, 76, 45, "#dbebef");
	for (const i of range(3)) drum(s, y + 5 + i * 6, 77, 3, "#42556c");
	joint(pin);
	drum(s, 253, 102, 14, "#7e9ab3");
	valve(s, -1, intake, "#84e8fc", 137, labels[0]);
	valve(s, 1, exhaust, "#ffad77", 656, labels[1]);

	drum(s, 241, 9, 47, "#fff8cc");
	if (ignition) {
		const [x, v] = s.project([0, 234, 0]);
		s.glow(x, v, 92, "#ffdd60");
	}
	s.tag(400, 29, labels[2]);
}

function valve(
	s: Scene,
	sign: number,
	open: number,
	color: string,
	labelX: number,
	label: string,
) {
	const x = sign * 45;
	drum(s, 249 - open, 5, 46, "#c1d9e9", x);
	drum(s, 247 - open, 22, 6, color, x);
	s.line([sign * 175, 269, 0], [x, 269, 0], color, 11);
	if (open > 0) {
		const a: Point = [sign * 151, 245, 0],
			b: Point = [sign * 105, 202, 0];
		s.line(sign < 0 ? a : b, sign < 0 ? b : a, color, 5, true);
	}
	s.tag(labelX, 89, label, color);
}

function shell(s: Scene) {
	for (const i of range(8)) drum(s, 92 + i * 19, 104, 11, "#345371");
	s.box([0, 72, 48], 180, 178, 4, "#0a1a2a");
	s.paint();
	for (const x of [-1, 1]) {
		s.box([x * 86, 74, 0], 14, 180, 69, "#91abbd");
		s.paint();
		for (const i of range(8)) {
			s.box([x * 100, 83 + i * 20, 0], 24, 6, 74, "#6e91ae");
			s.paint();
		}
	}
}
function drum(
	s: Scene,
	level: number,
	r: number,
	h: number,
	col: string,
	x = 0,
) {
	s.drum([x, level, 0], r, h, col);
	s.paint();
}
