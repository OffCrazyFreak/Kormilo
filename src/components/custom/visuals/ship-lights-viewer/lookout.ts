import { LAMP_COLORS } from "../shared/light/light-colors";
import { boat, ocean } from "../shared/stage/harbour";
import { type Point, range, type Scene } from "../shared/stage/scene";
import type { vesselLights } from "./vessel-lights";

export function lookout(
	s: Scene,
	bearing: number,
	lights: ReturnType<typeof vesselLights>,
	sail: boolean,
) {
	s.camera(180 - bearing, 9, 92, 336);
	ocean(s, 258, true);
	boat(s, [0, 0, 0], 1, 0, 0, 0, true);
	if (sail) s.line([0, 1.6, 0], [0, 3.3, 0], "#8c9bbb", 4);
	lights.forEach((l) => {
		const p: Point = [l.across * 2, 3.11 * l.height, -l.along * 2.8];
		if (l.height > 0.48) s.line([p[0], 0.73, p[2]], p, "#657d93", 3);
		const [x, y] = s.project(p),
			color = LAMP_COLORS[l.color];
		s.glow(x, y, 54, color);
		const water = s.project([p[0], 0, p[2]])[1];
		s.c.fillStyle = `${color}59`;
		for (const i of range(15))
			s.c.fillRect(x + Math.sin(i * 12) * i - 6, water + i * 6 + 5, 10 + i, 2);
	});
}
