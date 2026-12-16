import { boat, ocean, tower } from "../shared/stage/harbour";
import { type Point, rad, range, type Scene } from "../shared/stage/scene";

export function landmarks(
	s: Scene,
	lines: number,
	show: boolean,
	labels: [string, string, string],
) {
	ocean(s);
	s.camera(0, lines ? 90 : 48, 2.14, 333);
	coast(s);
	landmark(s, 40, 150, lines, lines >= 1, labels[0], "#8affec");
	landmark(s, 310, 140, lines, lines >= 2, labels[1], "#ffca73");
	if (show) {
		s.glow(400, 333, 45, "#ffd886");
		boat(s, [0, 0, 0], 6, 22);
		s.tag(400, 402, labels[2]);
	}
}
function coast(s: Scene) {
	const edge: Point[] = range(43).map((i) => [
		i * 10 - 210,
		0,
		-122 + Math.sin(i * 0.27) * 16 + Math.cos(i * 0.87) * 3,
	]);
	const shore: Point[] = [[-210, 0, -230], ...edge, [210, 0, -230]];
	s.loft(
		shore,
		shore.map(([x, _, z]) => [x, 6, z - 3]),
		"#ddc4a0",
	);
	s.paint();
	s.face(
		shore.map(([x, _, z]) => [x, 6, z - 6]),
		"#83996c",
	);
	s.paint();
	for (const [x, _, z] of edge) {
		s.drum([x, 6, z - 12], 5, 13, "#376855", 0, 6);
		s.paint();
	}
}
function landmark(
	s: Scene,
	degrees: number,
	distance: number,
	lines: number,
	reveal: boolean,
	name: string,
	color: string,
) {
	const x = distance * Math.sin(degrees * rad),
		z = -distance * Math.cos(degrees * rad);
	s.drum([x, 0, z], 24, 5, "#dfc59c", 21, 9);
	s.paint();
	if (degrees === 40) tower(s, x, z, 7);
	else {
		s.box([x, 4, z], 14, 24, 14, "#fff4d8");
		s.paint();
		s.drum([x, 28, z], 12, 14, "#c04d34", 0, 4);
		s.paint();
		s.line([x - 4, 44, z], [x + 4, 44, z], "#fff4d8");
		s.line([x, 39, z], [x, 50, z], "#fff4d8");
	}
	const p: Point = [x, 0, z];
	const [u, v] = s.project(p);
	s.tag(u, Math.max(28, v - (lines ? 55 : 92)), name);
	if (reveal) {
		s.line(p, [-x * 0.52, 0, -z * 0.52], color, 4);
		s.tag(
			400 + x * 1.35,
			333 + z * 1.05,
			`${String(degrees).padStart(3, "0")}°`,
			color,
		);
	}
}
