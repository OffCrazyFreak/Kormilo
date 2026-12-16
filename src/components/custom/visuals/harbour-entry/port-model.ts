import type { Object3D } from "three";
import {
	box,
	cyl,
	flat,
	green,
	ink,
	metal,
	red,
	ring,
	rnd,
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
	for (let i = 0; i < 5; i++) {
		const dx = side * (4.45 + i * 0.89),
			dz = -4.15 - rnd(i) * 1.3;
		const h = 0.68 + rnd(i * 3 + side) * 0.84;
		box(scene, i % 2 ? 0xede1c5 : 0xffdd99, dx, 0.3 + h / 2, dz, 0.77, h, 0.85);
		for (const k of [-1, 1]) {
			box(
				scene,
				0xb8512b,
				dx + k * 0.206,
				h + 0.38,
				dz,
				0.54,
				0.09,
				1,
			).rotation.z = -k * 0.48;
			box(
				scene,
				ink,
				dx + k * 0.16,
				h + 0.045,
				dz + 0.431,
				0.155,
				0.245,
				0.023,
			);
		}
	}
	for (let i = 0; i < 8; i++) {
		const dz = -3.3 - 0.72 * i;
		box(scene, metal, side * 3.85, 0.3, dz, 0.21, 0.23, 0.7);
		rod(scene, ink, [side * 3.73, 0.14, dz], [side * 3.73, 0.38, dz], 0.06);
	}
}
