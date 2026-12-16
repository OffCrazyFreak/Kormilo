import { type Point, range, type Scene } from "../shared/stage/scene";
import type { KNOTS, KnotId } from "./knots";

type Knot = (typeof KNOTS)[KnotId];
export function cord(
	s: Scene,
	prop: Knot["prop"],
	ropes: Knot["steps"][number]["ropes"],
) {
	s.gradient(0, 450, "#173d50", "#081f31");
	s.camera(s.orbit, 69, 2.04, 228);
	support(s, prop);
	ropes.forEach((rope, i) => {
		strand(s, rope, i);
	});
}
function support(s: Scene, prop: Knot["prop"]) {
	if (prop === "rail") {
		s.box([0, -9, -35], 300, 18, 26, "#9ab5bd");
		s.paint();
	}
	if (prop === "ring") {
		for (const i of range(64)) {
			function ring(j: number): Point {
				return [
					22 * Math.cos((j * Math.PI) / 32),
					0,
					22 * Math.sin((j * Math.PI) / 32) - 60,
				];
			}
			s.line(ring(i), ring(i + 1), "#b9d4db", 16);
		}
	}
}
function strand(
	s: Scene,
	rope: Knot["steps"][number]["ropes"][number],
	i: number,
) {
	const shades = (
		{
			rope: ["#805637", "#dba86b", "#ffe7ad"],
			active: ["#9b410e", "#ff9326", "#ffe898"],
			second: ["#254d78", "#4b9cdb", "#bde9ff"],
		} as const
	)[rope.tone];
	rope.d.split(/(?=M)/).forEach((segment) => {
		const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
		path.setAttribute("d", segment);
		const length = path.getTotalLength(),
			count = Math.ceil(length / 1.6);
		const centers: Point[] = range(count + 1).map((j) => {
			const p = path.getPointAtLength((length * j) / count);
			return [
				p.x - 120,
				i * 2 + Math.sin((Math.PI * j) / count) * 2,
				p.y - 100,
			];
		});
		const points: [number, number][] = centers.map((p) => {
			const [x, y] = s.project(p);
			return [x, y];
		});
		s.c.shadowColor = "#000a";
		s.c.shadowBlur = 15;
		s.c.shadowOffsetY = 12;
		s.path(points, shades[0], 26);
		s.c.shadowBlur = 0;
		s.c.shadowOffsetY = 0;
		braid(s, centers, shades);
	});
}
function braid(s: Scene, centers: Point[], colors: readonly string[]) {
	const strands = range(3).flatMap((strand) =>
		centers.map(([x, y, z], i) => {
			const prev = centers[Math.max(0, i - 1)];
			const next = centers[Math.min(centers.length - 1, i + 1)];
			if (!prev || !next) return null;
			const tangent = Math.atan2(next[2] - prev[2], next[0] - prev[0]);
			const phase = (strand * 2 * Math.PI) / 3 + i * 0.51;
			const r = 2.74 * Math.cos(phase);
			return s.project([
				x - r * Math.sin(tangent),
				y + 2.74 * Math.sin(phase),
				z + r * Math.cos(tangent),
			]);
		}),
	);
	const segments = strands.flatMap((end, i) => {
		const start = strands[i - 1];
		if (!start || !end || i % centers.length === 0) return [];
		return [{ start, end, depth: start[2] + end[2] }];
	});
	for (const {
		start: [x, y],
		end: [a, b],
	} of segments.sort((a, b) => a.depth - b.depth)) {
		colors.forEach((color, i) => {
			s.path(
				[
					[x - i * 0.55, y - i * 1.1],
					[a - i * 0.55, b - i * 1.1],
				],
				color,
				14 - i * 4.4,
			);
		});
	}
}
