import { ocean } from "../stage/harbour";
import { range, type Scene } from "../stage/scene";
import type { IMark } from "./buoy-marks";
export function seaMark(s: Scene, m: IMark, lit: boolean, color: string) {
	ocean(s, 295);
	s.camera(24 + s.orbit, 7, 67, 394);
	body(s, m);
	topmark(s, m);
	if (lit) s.glow(400, 199, 61, color);
}
function bands(m: IMark) {
	const { colors, kind } = m.paint;
	const paint =
		kind === "bands"
			? [...colors].reverse()
			: [
					range(32).map(
						(i) => colors[Math.floor(i / 4) % colors.length] ?? m.topmarkColor,
					),
				];
	return paint;
}
function body(s: Scene, m: IMark) {
	const paint = bands(m);
	const base = paint[0] ?? m.topmarkColor;
	s.drum([0, 0, 0], 1.28, 0.34, base, 1.14);
	s.paint();
	const width = m.shape === "pillar" ? 0.53 : 1;
	const top = m.shape === "cone" ? 0.23 : width;
	function radius(i: number) {
		return width + ((top - width) * i) / paint.length;
	}
	paint.forEach((v, i) => {
		s.drum(
			[0, 0.34 + (i * 2.35) / paint.length, 0],
			radius(i),
			2.35 / paint.length,
			v,
			radius(i + 1),
		);
		s.paint();
	});
	s.drum([0, 2.69, 0], 0.055, 1.5, "#2b3740");
	s.paint();
	s.drum([0, 2.78, 0], 0.23, 0.3, "#425767");
	s.paint();
}
function topmark(s: Scene, m: IMark) {
	const t = m.topmark,
		col = m.topmarkColor;
	function cone(y: number, up: boolean) {
		s.drum([0, y, 0], up ? 0.48 : 0.005, 0.86, col, up ? 0.005 : 0.48);
		s.paint();
	}
	function sphere(y: number) {
		for (const i of range(16)) {
			const a = (i * Math.PI) / 16,
				b = ((i + 1) * Math.PI) / 16;
			s.drum(
				[0, y - 0.45 * Math.cos(a), 0],
				0.45 * Math.sin(a),
				0.45 * (Math.cos(a) - Math.cos(b)),
				col,
				0.45 * Math.sin(b),
			);
			s.paint();
		}
	}
	switch (t) {
		case "can":
			s.drum([0, 3.57, 0], 0.5, 1.1, col);
			break;
		case "sphere":
			sphere(4.01);
			break;
		case "two-spheres":
			sphere(4.01);
			sphere(5.04);
			break;
		default:
			otherTop(s, t, col, cone);
	}
	s.paint();
}
function otherTop(
	s: Scene,
	t: IMark["topmark"],
	col: string,
	cone: (level: number, up: boolean) => void,
) {
	if (["x", "cross"].includes(t)) {
		const [a, b] = t === "x" ? ([0.56, 0.56] as const) : ([0, 0.78] as const);
		s.line([-a, 4.3 - b, 0], [a, 4.3 + b, 0], col, 16);
		s.line([b, 4.3 - a, 0], [-b, 4.3 + a, 0], col, 16);
		return;
	}
	cone(3.55, ["cone-up", "cones-up", "cones-point-to-point"].includes(t));
	if (t !== "cone-up")
		cone(4.57, ["cones-up", "cones-base-to-base"].includes(t));
}
