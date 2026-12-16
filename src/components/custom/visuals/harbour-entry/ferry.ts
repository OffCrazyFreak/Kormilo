import * as T from "three";
import { batchBoat } from "../shared/offshore/fleet";
import {
	box,
	cyl,
	group,
	ink,
	mat,
	mesh,
	metal,
	red,
	rod,
	white,
} from "../shared/offshore/parts";

const blue = 0x074b79;
const orange = 0xf6731e;
const glass = 0x103953;

function hull(ship: T.Group) {
	const profile = new T.Shape();
	profile.moveTo(-0.39, -2.62);
	profile.lineTo(0.39, -2.62);
	profile.quadraticCurveTo(0.65, -2.45, 0.65, -1.7);
	profile.lineTo(0.65, 1.7);
	profile.quadraticCurveTo(0.65, 2.45, 0.39, 2.62);
	profile.lineTo(-0.39, 2.62);
	profile.quadraticCurveTo(-0.65, 2.45, -0.65, 1.7);
	profile.lineTo(-0.65, -1.7);
	profile.quadraticCurveTo(-0.65, -2.45, -0.39, -2.62);
	for (const [y, h, color, width] of [
		[-0.25, 0.31, red, 0.94],
		[0.06, 0.27, blue, 0.98],
		[0.33, 0.07, ink, 1.02],
		[0.4, 0.09, white, 1],
		[0.49, 0.018, 0x59707c, 1],
	] as const) {
		const skin = mesh(
			ship,
			new T.ExtrudeGeometry(profile, { depth: h, bevelEnabled: false }),
			color,
			0,
			y,
			0,
		);
		skin.rotation.x = -Math.PI / 2;
		skin.scale.x = width;
	}
	for (const side of [-1, 1]) {
		for (let i = -5; i <= 5; i++) {
			const z = i * 0.31;
			box(ship, white, side * 0.598, 0.695, z, 0.069, 0.38, 0.064);
			box(ship, ink, side * 0.648, 0.277, z, 0.034, 0.064, 0.125);
		}
		box(ship, white, side * 0.601, 0.55, 0, 0.07, 0.1, 3.54);
		for (const x of [-0.31, 0, 0.31])
			box(ship, 0xffd279, x, 0.51, side * 2.15, 0.016, 0.009, 0.87);
		const ramp = group(ship, 0, 0.51, side * 2.58);
		ramp.rotation.x = -side * 1.03;
		box(ramp, blue, 0, 0, side * 0.208, 0.8, 0.046, 0.42);
		for (let i = -4; i <= 4; i++)
			box(ramp, metal, i * 0.084, 0.024, side * 0.205, 0.016, 0.025, 0.39);
		for (const x of [-0.46, 0.46]) {
			rod(ship, white, [x, 0.5, side * 2.29], [x, 0.97, side * 2.48], 0.035);
			rod(
				ship,
				ink,
				[x, 0.97, side * 2.48],
				[x * 0.8, 0.87, side * 2.78],
				0.012,
			);
			cyl(ship, metal, x, 0.56, side * 2.09, 0.046, 0.11);
		}
	}
}

function passengerDeck(ship: T.Group) {
	const windows = mat(glass, { metalness: 0.4, roughness: 0.17 });
	box(ship, white, 0, 0.86, 0, 1.35, 0.105, 3.78);
	box(ship, blue, 0, 0.872, 0, 1.36, 0.043, 3.79);
	box(ship, white, 0, 1.054, 0, 1.09, 0.31, 3.22);
	box(ship, white, 0, 1.22, 0, 1.31, 0.064, 3.52);
	box(ship, 0xacc7c7, 0, 1.256, 0, 1.26, 0.014, 3.47);
	for (const side of [-1, 1]) {
		for (let i = -7; i <= 7; i++) {
			box(ship, windows, side * 0.547, 1.067, i * 0.207, 0.028, 0.165, 0.172);
			for (const y of [0.91, 1.26])
				cyl(
					ship,
					white,
					side * 0.64,
					y + 0.074,
					i * 0.24,
					0.009,
					0.155,
					0.009,
					6,
				);
		}
		for (const y of [1.04, 1.4])
			box(ship, white, side * 0.64, y, 0, 0.022, 0.023, 3.44);
		liferafts(ship, side);
		const stack = group(ship, side * 0.47, 1.25, 0);
		box(stack, blue, 0, 0.18, 0, 0.206, 0.36, 0.51);
		box(stack, white, 0, 0.29, 0, 0.21, 0.062, 0.52);
		box(stack, ink, 0, 0.39, 0, 0.215, 0.08, 0.54);
		for (const z of [-0.12, 0.12]) cyl(stack, metal, 0, 0.46, z, 0.072, 0.077);
	}
	for (const z of [-0.47, 0.47]) {
		box(ship, white, 0, 1.31, z, 0.48, 0.1, 0.36);
		for (let i = -3; i <= 3; i++)
			box(ship, metal, i * 0.057, 1.37, z, 0.025, 0.02, 0.28);
	}
}

export function ferry(parent: T.Object3D) {
	const ship = group(parent);
	hull(ship);
	passengerDeck(ship);
	for (const side of [-1, 1]) {
		const z = side * 1.28;
		box(ship, white, 0, 1.345, z, 0.83, 0.17, 0.61);
		box(ship, white, 0, 1.44, z, 1.415, 0.074, 0.57);
		box(ship, glass, 0, 1.565, z, 1.28, 0.19, 0.477);
		for (let i = -4; i <= 4; i++)
			box(ship, white, i * 0.156, 1.563, z, 0.022, 0.2, 0.506);
		box(ship, white, 0, 1.69, z, 1.408, 0.068, 0.603);
		box(ship, blue, 0, 1.732, z, 1.35, 0.017, 0.56);
		cyl(ship, white, 0, 1.92, z, 0.022, 0.46, 0.014);
		box(ship, white, 0, 2.02, z, 0.42, 0.025, 0.027);
		box(ship, ink, 0, 2.14, z, 0.26, 0.038, 0.045);
		for (const x of [-0.44, 0.44]) {
			cyl(ship, metal, x, 1.78, z, 0.076, 0.087);
			cyl(ship, white, x, 1.857, z, 0.09, 0.093, 0.069);
		}
	}
	return batchBoat(ship);
}

function liferafts(ship: T.Group, side: number) {
	for (const z of [-1.32, -0.96, 0.96, 1.32]) {
		const x = side * 0.51;
		box(ship, blue, x, 1.32, z, 0.18, 0.11, 0.26);
		rod(
			ship,
			orange,
			[x, 1.408, z - 0.134],
			[x, 1.408, z + 0.134],
			0.084,
			0.084,
			14,
		);
		for (const dz of [-0.09, 0.09])
			rod(ship, white, [x, 1.408, z + dz], [x, 1.408, z + dz + 0.017], 0.087);
	}
}
