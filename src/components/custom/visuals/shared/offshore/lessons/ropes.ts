import * as T from "three";
import { paths } from "../../../knot-steps/paths";
import {
	ball,
	cos,
	cyl,
	group,
	mat,
	mesh,
	metal,
	ring,
	rod,
	TAU,
	V,
	white,
} from "../parts";
import type { IView, IWorld } from "../spec";
export function ropes({ scene, model }: IWorld): IView {
	const def = paths[model.knot ?? "pasnjak"];
	if (def.rail)
		rod(
			scene,
			mat(0x7394a1, { transparent: true, opacity: 0.56, depthWrite: false }),
			[-6, 1.6, 0],
			[6, 1.6, 0],
			0.84,
			0.84,
			48,
		);
	if (def.anchor) {
		ring(scene, metal, 0, 1.54, -2.61, 1.63, 0.246);
		rod(scene, metal, [0, 1.54, -4.23], [0, 1.54, -5.7], 0.3);
	}
	function strand(start: number[][], idx: number, radius: number) {
		const coords = [...start],
			stops = [start.length - 1];
		for (const row of def.moves) {
			coords.push(...(row[idx] ?? []));
			stops.push(coords.length - 1);
		}
		const path = new T.CatmullRomCurve3(coords.map((a) => V(...a)));
		path.arcLengthDivisions = 1200;
		const lengths = path.getLengths((coords.length - 1) * 32);
		const total = lengths.at(-1) ?? 1;
		const steps = stops.map((i) => (lengths[i * 32] ?? 0) / total);
		const n = 640,
			geo = new T.TubeGeometry(path, n, radius, 14),
			colors = [];
		for (let i = 0; i <= n; i++)
			for (let j = 0; j <= 14; j++) {
				const turn = (i / n) * total * 14 - ((j * TAU) / 14) * 3;
				const k = 0.89 + 0.11 * cos(turn) - 0.25 * (cos(turn) < -0.88 ? 1 : 0);
				colors.push(k, k, k);
			}
		geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
		mesh(
			scene,
			geo,
			mat(idx ? 0x309ccb : 0xffcf85, { roughness: 0.72, vertexColors: true }),
		);
		const tip = group(scene),
			paint = idx ? 0x28b7e9 : 0xff650f;
		cyl(tip, paint, 0, -0.18, 0, radius * 1.11, 0.54);
		cyl(tip, white, 0, -0.35, 0, radius * 1.12, 0.065);
		ball(tip, paint, 0, 0.066, 0, radius * 1.11, 0.76);
		const outline = new T.Line(
			new T.BufferGeometry().setFromPoints(path.getSpacedPoints(360)),
			new T.LineDashedMaterial({
				color: idx ? 0x7feaff : 0xffc15a,
				dashSize: 0.14,
				gapSize: 0.1,
				transparent: true,
				opacity: 1,
			}),
		);
		outline.computeLineDistances();
		scene.add(outline);
		return function draw(v: number) {
			const index = Math.floor(v),
				lo = steps[index] ?? 1,
				hi = steps[index + 1] ?? 1;
			const amount = lo + (hi - lo) * (v - index);
			geo.setDrawRange(0, Math.floor(amount * n) * 14 * 6);
			const backwards = idx === 1 && def.id === "zastavni";
			tip.position.copy(path.getPointAt(backwards ? 0 : amount));
			tip.quaternion.setFromUnitVectors(
				V(0, 1, 0),
				backwards ? path.getTangentAt(0).negate() : path.getTangentAt(amount),
			);
			outline.geometry.setDrawRange(
				Math.floor(amount * 360),
				Math.ceil((hi - amount) * 360),
			);
		};
	}
	const main = strand(def.base, 0, def.id === "zastavni" ? 0.146 : 0.174);
	const other = def.second
		? strand(def.second, 1, def.id === "zastavni" ? 0.218 : 0.174)
		: null;
	return {
		distance: 15.15,
		yaw: 0,
		pitch: def.rail ? 52 : 69,
		center: [0, 1.14, 0],
		draw({ value = 0 }) {
			main(value);
			other?.(value);
		},
	};
}
