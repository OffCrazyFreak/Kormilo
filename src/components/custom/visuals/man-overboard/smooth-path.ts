import type { IPoint } from "@/components/custom/visuals/man-overboard/mob-steps";

/** Smooth path through the points (Catmull-Rom turned into cubic Béziers). */
export function smoothPath(points: IPoint[]): string {
	const [first] = points;

	if (!first || points.length < 2) {
		return "";
	}

	const commands = [`M${first.x} ${first.y}`];

	for (let i = 0; i < points.length - 1; i++) {
		const p0 = points[Math.max(0, i - 1)];
		const p1 = points[i];
		const p2 = points[i + 1];
		const p3 = points[Math.min(points.length - 1, i + 2)];

		if (!p0 || !p1 || !p2 || !p3) {
			continue;
		}

		const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
		const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };

		commands.push(`C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`);
	}

	return commands.join(" ");
}
