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
	function progress(value: number) {
		const step = Math.floor(value),
			lo = steps[step] ?? 1,
			hi = steps[step + 1] ?? 1;
		return { amount: lo + (hi - lo) * (value - step), hi };
	}
	return { path, total, progress };
}
