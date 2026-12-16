import type { Object3D } from "three";
import {
	headland,
	hillside,
	waterfront,
} from "../shared/offshore/lessons/waterfront";
import {
	box,
	cyl,
	flat,
	green,
	ink,
	metal,
	red,
	ring,
	rod,
	white,
} from "../shared/offshore/parts";

export function portDetails(scene: Object3D, side: number) {
	const x = side * 1.9,
		z = -2.43;
	const paint = side < 0 ? red : green;
	cyl(scene, white, x, 1, z, 0.23, 1.1, 0.16);
	cyl(scene, paint, x, 1.14, z, 0.22, 0.35, 0.2);
	cyl(scene, ink, x, 1.58, z, 0.31, 0.06);
	ring(scene, metal, x, 1.74, z, 0.27, 0.018);
	cyl(scene, flat(paint), x, 1.77, z, 0.15, 0.32);
	cyl(scene, paint, x, 2, z, 0.24, 0.15, 0.02);
	waterfront(scene, side * 9.51, -4.41, 0.3, 10, 1.12);
	waterfront(scene, side * 9.82, -6.59, 0.3, 9, 1.24);
	headland(scene, side * 13.48, -3.22, 13.35);
	hillside(scene, side * 10.11, -9.41);
	hillside(scene, side * 18.81, -5.7);
	for (let i = 0; i < 8; i++) {
		const dz = -3.3 - 0.72 * i;
		box(scene, metal, side * 3.85, 0.3, dz, 0.21, 0.23, 0.7);
		rod(scene, ink, [side * 3.73, 0.14, dz], [side * 3.73, 0.38, dz], 0.06);
	}
}
