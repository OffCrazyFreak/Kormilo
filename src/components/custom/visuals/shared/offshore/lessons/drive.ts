import {
	arr,
	arrow,
	ball,
	box,
	cos,
	cyl,
	flat,
	gold,
	group,
	ink,
	mat,
	metal,
	ring,
	rod,
	sin,
	TAU,
	teal,
	V,
} from "../parts";
import type { IView, IWorld } from "../spec";

function screw({ scene, model }: IWorld) {
	const bronze = mat(0xe4a153, { roughness: 0.27, metalness: 0.65 });
	const hand = model.kind === "desnokretni" ? 1 : -1;
	const rotor = group(scene);
	rod(scene, metal, [0, 0, -3.3], [0, 0, 0.4], 0.23);
	for (const z of [-2.7, -2.36, -0.37])
		rod(scene, ink, [0, 0, z], [0, 0, z + 0.21], 0.37);
	rod(rotor, bronze, [0, 0, -0.31], [0, 0, 0.74], 0.53, 0.39, 36);
	rod(rotor, metal, [0, 0, 0.75], [0, 0, 0.94], 0.25, 0.25, 6);
	for (let i = 0; i < 3; i++) {
		const blade = group(rotor);
		blade.rotation.z = (TAU * i) / 3;
		const foil = ball(blade, bronze, 0, 1.14, 0.18, 0.63, 1.64, 0.18);
		const position = foil.geometry.attributes.position;
		if (position) {
			for (let j = 0; j < position.count; j++) {
				const y = position.getY(j),
					x = position.getX(j);
				position.setX(j, x * (1 + 0.28 * y) + hand * (0.3 * y + 0.34 * y * y));
				position.setZ(j, position.getZ(j) + hand * x * (2.5 - y) + 0.5 * y * y);
			}
			foil.geometry.computeVertexNormals();
		}
	}
	return rotor;
}

function tiller({ scene, model: { variant } }: IWorld) {
	const blade = group(scene, 0, 0, 1.56);
	rod(blade, metal, [0, -1.47, 0], [0, 2.4, 0], 0.128);
	for (const y of [-1.4, 1.4, 1.95]) cyl(blade, ink, 0, y, 0, 0.19, 0.15);
	box(blade, teal, 0, 0, 0.57, 0.155, 3.2, 1.15);
	for (const x of [-0.09, 0.09])
		for (const y of [-1.3, 1.3]) {
			box(blade, metal, x, y, 0.55, 0.033, 0.1, 1.04);
			for (const z of [0.21, 0.92]) ball(blade, ink, x, y, z, 0.052);
		}
	blade.rotation.y = variant === "lijevo" ? -0.5 : 0.5;
	return Math.tan(blade.rotation.y);
}

function transom({ scene }: IWorld) {
	box(scene, 0x13586d, 0, 2.64, -0.42, 5.9, 0.38, 5.52);
	box(scene, 0xb24334, 0, 2.86, -0.42, 5.92, 0.1, 5.53);
	for (let i = 0; i < 15; i++)
		box(scene, 0xad7542, i * 0.375 - 2.625, 2.927, -0.42, 0.352, 0.055, 5.27);
	for (const x of [-2.54, 2.54]) {
		rod(scene, metal, [x, 2.38, -3.12], [x, 2.38, 2.16], 0.076);
		for (const z of [-2.4, 1.58]) {
			box(scene, ink, x, 2.98, z, 0.31, 0.06, 0.65);
			cyl(scene, metal, x, 3.045, z, 0.11, 0.14);
			rod(scene, metal, [x, 3.14, z - 0.42], [x, 3.14, z + 0.42], 0.073);
		}
	}
	rod(scene, teal, [0, 2.55, -2.51], [0, 0, -2.51], 0.32, 0.19);
}
export function drive(world: IWorld): IView {
	const {
		scene,
		model: { variant, weight = 0, water },
	} = world;
	const rotor = screw(world);
	const turn = variant ? tiller(world) : 0;
	transom(world);
	if (weight)
		arrow(
			scene,
			flat(gold),
			[0, 2.64, 2.42],
			[Math.sign(-weight) * (Math.abs(weight) > 3 ? 2.54 : 1.04), 2.64, 2.42],
			0.105,
		);
	const ahead = water === 1;
	const streams = arr(12, (i) => {
		const angle = (TAU * i) / 12;
		return {
			base: V(1.34 * cos(angle), 1.34 * sin(angle), 0),
			trail: arr(3, () =>
				ball(scene, flat(0x82eafa, 0.65), 0, 0, 0, 0.043, 1, 3.8),
			),
		};
	});
	const direction = ahead ? 1 : -1;
	const circle = ring(scene, flat(0x86e1e9, 0.22), 0, 0, 0, 2.32, 0.018);
	circle.rotation.x = 0;
	return {
		distance: 10.3,
		yaw: variant ? 37 : 16,
		pitch: variant ? 20 : 6,
		center: [0, 0.56, 0],
		draw({ value = 1 }, t) {
			rotor.rotation.z = value * t * 2.2;
			for (const { base, trail } of streams)
				trail.forEach((dot, i) => {
					const z = direction * (0.55 + ((t * 2.1 + i) % 3));
					dot.position.copy(base);
					dot.position.z = z;
					dot.position.x += Math.max(z - 1.56, 0) * turn;
					dot.rotation.y = z > 1.56 ? Math.atan(turn) : 0;
				});
		},
	};
}
