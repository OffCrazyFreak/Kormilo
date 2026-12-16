import { CatmullRomCurve3, Vector3 } from "three";
import type { KnotId } from "./knots";
import { paths } from "./paths";

export function strandPath(knot: KnotId, index: number, start: number[][]) {
	const def = paths[knot];
	const coords = [...start],
		stops = [start.length - 1];
	for (const move of def.moves) {
		coords.push(...(move[index] ?? []));
		stops.push(coords.length - 1);
	}
	const path = new CatmullRomCurve3(coords.map((a) => new Vector3(...a)));
	path.arcLengthDivisions = 1200;
	const lengths = path.getLengths((coords.length - 1) * 32);
	const total = lengths.at(-1) ?? 1;
	const steps = stops.map((i) => (lengths[i * 32] ?? 0) / total);
	const loose = path.points.map((p) => p.clone());
	const tight = loose.map((p, i) =>
		dressed(knot, p, i === 0 || i === loose.length - 1),
	);
	let previous = 0;
	function tighten(value: number) {
		const t = Math.max(0, Math.min(1, value - def.moves.length));
		if (t === previous) return false;
		previous = t;
		const ease = t * t * (3 - 2 * t);
		path.points.forEach((point, i) => {
			const start = loose[i],
				end = tight[i];
			if (start && end) point.lerpVectors(start, end, ease);
		});
		path.updateArcLengths();
		return true;
	}
	function progress(value: number) {
		const step = Math.floor(value),
			lo = steps[step] ?? 1,
			hi = steps[step + 1] ?? 1;
		return { amount: lo + (hi - lo) * (value - step), hi };
	}
	return { path, total, progress, tighten };
}

// Keep the eye open and preserve clearance around the rail and the anchor ring.
function dressed(knot: KnotId, { x, y, z }: Vector3, end: boolean) {
	switch (knot) {
		case "pasnjak":
			return dressBowline(x, y, z, end);
		case "vrzni":
			return new Vector3(0.76 * x, 1.6 + (y - 1.6) * 0.97, 0.97 * z);
		case "osmica":
			return new Vector3(
				0.58 * x + 0.25,
				1 + (y - 1) * 0.66,
				end ? z : 0.52 * z,
			);
		case "muski":
			return new Vector3(
				end ? 1.12 * x : 0.93 * x,
				1 + (y - 1) * 1.06,
				0.68 * z,
			);
		case "zastavni":
			return new Vector3(
				Math.abs(x) > 2.7 ? x : 0.68 * x,
				1 + (y - 1) * 0.77,
				z > 2.7 ? z : 0.64 * z,
			);
		case "sidreni":
			return new Vector3(
				x * 0.82,
				1.54 + (y - 1.54) * 0.95,
				z > 1.3 ? z * 0.92 : z,
			);
	}
}

function dressBowline(x: number, y: number, z: number, end: boolean) {
	return new Vector3(
		z > 1 ? x : 0.65 * x,
		1 + (y - 1) * 0.78,
		z > 1 || end ? z : (z + 1) * 0.74 - 1,
	);
}
