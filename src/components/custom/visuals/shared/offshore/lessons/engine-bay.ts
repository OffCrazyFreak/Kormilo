import type { Group, Material, Scene } from "three";
import { batchBoat } from "../fleet";
import {
	box,
	cyl,
	gold,
	group,
	ink,
	mat,
	metal,
	ring,
	rod,
	TAU,
	tube,
	white,
} from "../parts";

export function engineBay(scene: Scene) {
	const bay = group(scene);
	const alloy = mat(0xb9cbd2, { metalness: 0.57, roughness: 0.31 });
	const brass = mat(0xef9f58, { metalness: 0.54, roughness: 0.23 });
	const shell = 0x3e637b;
	box(bay, ink, 0, 0.39, -1.69, 6.83, 2.7, 0.13);
	for (let i = -5; i <= 5; i++) {
		const x = i * 0.595;
		box(bay, shell, x, 0.42, -1.61, 0.564, 2.52, 0.083);
		box(bay, metal, x, 0.41, -1.526, 0.045, 2.6, 0.083);
	}
	for (const side of [-1, 1]) {
		const x = side * 3.39;
		box(bay, shell, x, 0.2, -0.53, 0.1, 2.23, 2.36);
		box(bay, white, x, 1.32, -0.53, 0.137, 0.064, 2.47);
		for (let j = 0; j < 4; j++)
			box(
				bay,
				alloy,
				x - side * 0.062,
				0.2,
				-1.41 + j * 0.62,
				0.07,
				2.18,
				0.047,
			);
		box(bay, ink, side * 1.59, -0.76, 0, 0.15, 0.25, 3.37);
		box(bay, alloy, side * 1.59, -0.63, 0, 0.18, 0.045, 3.41);
		for (const y of [0.23, 1.68]) {
			ring(bay, alloy, side * 2.45, y, 0, 0.228, 0.039);
			box(bay, metal, side * 2.45, y, -0.87, 0.14, 0.069, 1.37);
		}
		for (let i = 0; i < 5; i++)
			box(
				bay,
				metal,
				side * 3.253,
				2.25 + (i - 2) * 0.073,
				0,
				0.047,
				0.024,
				0.33,
			);
		const cable = side * 1.19;
		tube(
			bay,
			brass,
			[
				[cable, 0.9, -0.45],
				[cable * 1.21, 0.85, -0.56],
				[cable * 1.24, 0.08, -0.65],
				[cable * 1.28, -0.4, -1.54],
			],
			0.048,
		);
	}
	box(bay, white, 0, 1.75, -1.65, 6.91, 0.068, 0.23);
	box(bay, ink, 0, -1.007, 1.76, 6.84, 0.226, 0.103);
	for (let i = -13; i <= 13; i++)
		rod(
			bay,
			alloy,
			[i * 0.249, -1, 1.8],
			[i * 0.249, -1, 1.83],
			0.036,
			0.036,
			6,
		);
	engineDetails(bay, alloy, brass);
	blowerHousing(bay, alloy);
	box(bay, ink, 1.14, 1.363, 0.65, 0.41, 0.221, 0.38);
	cyl(bay, gold, 1.14, 1.497, 0.65, 0.208, 0.055);
	batchBoat(bay);
}

function blowerHousing(bay: Group, alloy: Material) {
	const casing = group(bay, 2.45, 0.83, 0);
	rod(casing, alloy, [0, 0, -0.8], [0, 0, 0.14], 0.37, 0.37, 24);
	for (let i = 0; i < 8; i++)
		rod(
			casing,
			ink,
			[0, 0, -0.79 + i * 0.075],
			[0, 0, -0.75 + i * 0.075],
			0.39,
			0.39,
			24,
		);
	rod(casing, 0x126782, [0, 0, -0.24], [0, 0, 0.24], 0.629, 0.629, 40);
	for (const z of [-0.235, 0.256, 0.552])
		ring(casing, alloy, 0, 0, z, 0.61, 0.038).rotation.x = 0;
	for (let i = 0; i < 12; i++) {
		const a = (i * TAU) / 12,
			x = 0.605 * Math.cos(a),
			y = 0.605 * Math.sin(a);
		rod(casing, alloy, [x, y, 0.23], [x, y, 0.595], 0.026, 0.026, 6);
	}
	for (const r of [0.194, 0.358, 0.51])
		ring(casing, alloy, 0, 0, 0.554, r, 0.009).rotation.x = 0;
	for (const side of [-1, 1])
		box(casing, metal, side * 0.33, 0, -0.88, 0.081, 0.66, 1.36);
}

function engineDetails(bay: Group, alloy: Material, brass: Material) {
	for (let i = 0; i < 4; i++) {
		const x = i * 0.613 - 0.92;
		box(bay, 0x13485b, x, 1.1, 0.83, 0.5, 0.32, 0.115);
		for (let j = -1; j <= 1; j++)
			box(bay, metal, x, 1.12 + j * 0.077, 0.9, 0.404, 0.027, 0.049);
		tube(
			bay,
			brass,
			[
				[x, 1.43, 0],
				[x, 1.51, -0.85],
				[x, 0.7, -1.14],
				[x, 0.49, -0.77],
			],
			0.061,
		);
	}
	for (const [x, y, r] of [
		[-0.66, 0.41, 0.243],
		[0.52, 0.45, 0.18],
		[-0.12, -0.237, 0.33],
	] as const) {
		for (const [z, radius, color] of [
			[0.98, r, ink],
			[1.06, r * 0.86, alloy],
			[1.09, r * 0.57, ink],
			[1.13, 0.066, brass],
		] as const)
			rod(bay, color, [x, y, z - 0.076], [x, y, z + 0.03], radius, radius, 24);
	}
	for (const [a, b] of [
		[
			[-0.68, 0.64],
			[0.55, 0.62],
		],
		[
			[0.67, 0.37],
			[0.14, -0.43],
		],
		[
			[-0.39, -0.43],
			[-0.86, 0.27],
		],
	] as const)
		rod(bay, ink, [...a, 1.012], [...b, 1.012], 0.043);
}
