import type { Object3D } from "three";
import {
	ball,
	box,
	cyl,
	flat,
	gold,
	green,
	group,
	ink,
	metal,
	red,
	ring,
	rnd,
	rod,
	white,
} from "../shared/offshore/parts";

export function ferry(parent: Object3D) {
	const ship = group(parent);
	box(ship, 0x044466, 0, 0.14, 0, 1.42, 0.65, 4.6);
	box(ship, red, 0, 0.04, 0, 1.44, 0.11, 4.61);
	box(ship, white, 0, 0.58, 0, 1.46, 0.28, 4.58);
	for (const side of [-1, 1]) {
		const z = side * 2.28;
		ball(ship, 0x044466, 0, 0.15, z, 0.71, 0.44, 0.6);
		ball(ship, white, 0, 0.57, z, 0.73, 0.19, 0.64);
		box(ship, metal, 0, 0.8, z, 0.85, 0.16, 0.51);
		for (let tier = 0; tier < 2; tier++) {
			const y = 0.83 + tier * 0.35;
			box(ship, white, 0, y, 0, 1.25, 0.36, 3.8 - tier * 0.68);
			for (let i = -5 + tier; i <= 5 - tier; i++)
				box(ship, ink, side * 0.63, y, i * 0.31, 0.025, 0.17, 0.24);
		}
		for (const x of [-0.47, 0.47]) {
			cyl(ship, gold, x, 1.62, side * 0.53, 0.095, 0.55);
			cyl(ship, ink, x, 1.91, side * 0.53, 0.098, 0.09);
		}
		box(ship, white, 0, 1.46, side * 1.27, 1.37, 0.31, 0.52);
		box(ship, ink, 0, 1.5, side * 1.27, 1.4, 0.15, 0.55);
		box(ship, white, 0, 1.62, side * 1.27, 1.48, 0.06, 0.65);
		for (const x of [-0.5, -0.15, 0.15, 0.5])
			box(ship, white, x, 1.5, side * 1.27, 0.045, 0.18, 0.58);
	}
	cyl(ship, metal, 0, 1.79, 0, 0.028, 0.9);
	box(ship, white, 0, 2.13, 0, 0.56, 0.05, 0.06);
	return ship;
}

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
