import { boat, ocean } from "../shared/stage/harbour";
import type { Point, Scene } from "../shared/stage/scene";
import type { ISpeeds } from "./sog-math";
export function tracks(
	s: Scene,
	speeds: ISpeeds,
	beam: boolean,
	labels: [string, string, string],
) {
	ocean(s);
	const { water, current, ground } = speeds;
	const scale = 259 / Math.max(-water.y, -ground.y);
	const [cx, offset, logX, gpsX, gpsY] = beam
		? ([465, 0, 630, 156, 275] as const)
		: ([400, 150 / scale, 202, 610, 222] as const);
	s.camera(0, 63, scale, 317, cx);
	const end: Point = [ground.x + offset, 0, ground.y];
	boat(s, [0, 0, 49 / scale], 16 / scale);
	const blue = "#caeaff",
		green = "#72ffd2",
		red = "#ff957e";
	s.line([-offset, 0, 0], [-offset, 0, water.y], blue, 5, true);
	s.line([0, 0, water.y], [current.x, 0, ground.y], green, 6, true);
	s.line([offset, 0, 0], end, red, 4, true);
	if (!beam) {
		s.c.setLineDash([6, 7]);
		s.line([-offset, 0, water.y], [0, 0, water.y], "#cde9f9", 2);
		s.line([0, 0, ground.y], end, "#cde9f9", 2);
		s.c.setLineDash([]);
	}
	s.tag(logX, 222, labels[0], blue);
	s.tag(400, 41, labels[1], green);
	s.tag(gpsX, gpsY, labels[2], red);
}
