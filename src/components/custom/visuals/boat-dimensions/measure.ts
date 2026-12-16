import { boat, ocean } from "../shared/stage/harbour";
import type { Point, Scene } from "../shared/stage/scene";
import type { DimensionId } from "./dimensions";
export function measure(
	s: Scene,
	focus: DimensionId | undefined,
	name: (key: DimensionId) => string | undefined,
) {
	const plan = focus === "sirina";
	if (plan) {
		ocean(s);
		s.camera(0, 90, 63, 231);
	} else {
		ocean(s, 165);
		s.camera(72, 17, 86, 246);
	}
	boat(s, [0, 0, 0], 1, 0, 0, 0, false, true);
	function dimension(
		key: DimensionId,
		a: Point,
		b: Point,
		x: number,
		y: number,
		color: string,
	) {
		if (focus && focus !== key) return;
		s.line(a, b, color, 4, true);
		s.line(b, a, color, 4, true);
		s.tag(x, y, name(key) ?? "", color);
	}
	dimension("duljina", [0, -1.25, -3], [0, -1.25, 2.7], 395, 396, "#acf2ff");
	if (plan) dimension("sirina", [-1, 0, 0], [1, 0, 0], 577, 230, "#8cffb8");
	else dimension("sirina", [-1, 0.7, 2.7], [1, 0.7, 2.7], 128, 176, "#8cffb8");
	dimension("visina", [1, -0.6, -3.18], [1, 0.68, -3.18], 710, 158, "#ffd16a");
	dimension("gaz", [1, -0.6, 3.04], [1, 0, 3.04], 102, 341, "#ff9787");
	if (!plan) {
		s.c.setLineDash([9, 7]);
		s.line([1, 0, -3.35], [1, 0, 3.2], "#e1ffff", 2);
		s.c.setLineDash([]);
	}
}
