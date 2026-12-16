import * as T from "three";
import { display } from "./instruments";
import { drive } from "./lessons/drive";
import { engineBay } from "./lessons/engine-bay";
import {
	arr,
	ball,
	box,
	cos,
	cyl,
	flat,
	gold,
	group,
	ink,
	mat,
	max,
	mesh,
	metal,
	PI,
	red,
	ring,
	rnd,
	rod,
	sin,
	TAU,
	teal,
	tube,
	V,
	white,
} from "./parts";
import type { IView, IWorld } from "./spec";

function cylinderHousing(
	scene: T.Scene,
	kind: string | undefined,
	steel: T.Material,
	copper: T.Material,
) {
	const two = kind === "two-stroke";
	const dark = 0x28455a;
	const grid = new T.GridHelper(40, 40, 0x346071, 0x244456);
	grid.position.y = -3.48;
	scene.add(grid);
	mesh(
		scene,
		new T.CylinderGeometry(1.13, 1.13, 3.8, 56, 1, true, 1.5, 3.28),
		mat(0x244867, { side: T.DoubleSide }),
		0,
		1.5,
		0,
	);

	for (const sign of [-1, 1]) {
		const x = 1.28 * sign;
		box(scene, dark, x, 1.58, 0, 0.29, 4.35, 1.48);
		for (let i = 0; i < 10; i++)
			box(scene, metal, x, 1.04 + i * 0.28, 0, 0.51, 0.063, 1.76);
		if (two)
			tube(
				scene,
				sign < 0 ? teal : red,
				[
					[sign * 1.1, 1.14, 0],
					[sign * 1.5, 1.14, 0],
					[sign * 2.35, 1.38, 0],
				],
				0.19,
			);
		else {
			tube(
				scene,
				sign < 0 ? 0x1777b1 : 0xaa462d,
				[
					[sign * 0.64, 3.54, 0],
					[sign * 1.1, 3.92, 0],
					[sign * 2.14, 3.75, 0],
					[sign * 2.6, 3.56, 0],
				],
				0.265,
			);

			cyl(scene, steel, x, 2.1, 0.78, 0.062, 3.32);
			cyl(scene, copper, x, 3.77, 0.78, 0.14, 0.12, 0.14, 6);
		}
	}
	box(scene, ink, 0, 3.48, 0, 2.9, 0.27, 1.84);
	cyl(scene, white, 0, 3.81, 0, 0.139, 0.94);
	const finish = kind === "diesel" ? gold : metal;
	for (let i = 0; i < 4; i++)
		ring(scene, finish, 0, 3.75 + 0.115 * i, 0, 0.141, 0.032);
}
export function cylinder({ scene, model: { kind } }: IWorld): IView {
	const two = kind === "two-stroke";
	const dark = 0x28455a;
	const steel = mat(0xc3dce6, { metalness: 0.48, roughness: 0.27 });
	const copper = mat(0xe38a41, { metalness: 0.32, roughness: 0.29 });
	cylinderHousing(scene, kind, steel, copper);
	const piston = group(scene);
	cyl(piston, steel, 0, 0, 0, 1.076, 0.87);
	for (const y of [0.32, 0.17, 0.028])
		ring(piston, dark, 0, y, 0, 1.063, 0.043);
	const valves = [-1, 1].map((s) => {
		const v = group(scene, 0.65 * s, 3.31, 0);
		cyl(v, steelTint, 0, 0.48, 0, 0.068, 1.05);
		cyl(v, s < 0 ? teal : red, 0, 0, 0, 0.267, 0.13, 0.106);
		tube(
			v,
			copper,
			arr(104, (i) => [
				0.151 * sin(i * 0.36),
				0.41 + i * 0.005,
				0.151 * cos(i * 0.36),
			]),
			0.031,
			115,
		);
		cyl(v, steel, 0, 0.96, 0, 0.195, 0.07);
		v.visible = !two;
		return v;
	});
	const gas = mesh(
		scene,
		new T.CylinderGeometry(1.074, 1.074, 1, 38),
		flat(0xff9611, 0.43),
	);
	const axle = -1.984;
	const crank = cyl(scene, 0x44637c, 0, axle, -0.57, 1.22, 0.39);
	ring(scene, copper, 0, axle, -0.34, 1.2, 0.072).rotation.x = 0;
	rod(scene, steel, [0, axle, -0.8], [0, axle, 1.05], 0.22, 0.22, 32);
	const arm = group(scene, 0, axle, 0);
	rod(arm, dark, [0, -0.35, 0.67], [0, 1.12, 0.67], 0.27, 0.22, 28);
	const bubbles = new T.InstancedMesh(
		new T.SphereGeometry(0.029, 6, 4),
		flat(white, 0.72),
		64,
	);
	bubbles.frustumCulled = false;
	scene.add(bubbles);
	const matrix = new T.Matrix4();
	crank.rotation.x = PI / 2;
	const link = cyl(scene, steel, 0, 0, 0, 0.168, 1);
	const pin = cyl(scene, gold, 0, 0, 0, 0.31, 1.47);
	pin.rotation.x = PI / 2;
	const head = cyl(scene, ink, 0, 0, 0.65, 0.272, 1.12);
	head.rotation.x = PI / 2;
	const spark = ball(scene, flat(0xffde60), 0, 3.12, 0.42, 0.26, 0.81, 1);
	return {
		yaw: 21,
		pitch: 9,
		distance: 12.8,
		center: [0, 0.51, 0],
		draw({ value = 0, lift = 0, lit, intake = 0, exhaust = 0, color }) {
			piston.position.y = 0.48 + lift * 2.24;
			head.position.y = piston.position.y;
			const height = max(0.075, 3.33 - piston.position.y - 0.435);
			gas.scale.y = height;
			gas.position.y = 3.33 - height / 2;
			if (gas.material instanceof T.MeshBasicMaterial)
				gas.material.color.set(color ?? white);
			arm.rotation.z = -value;
			for (let i = 0; i < 64; i++) {
				const r = Math.sqrt(rnd(2 + i)),
					theta = i * 2.399 + value;
				matrix.makeTranslation(
					r * cos(theta),
					3.33 - height * (0.04 + 0.92 * rnd(73 + i)),
					r * sin(theta),
				);
				bubbles.setMatrixAt(i, matrix);
			}
			bubbles.instanceMatrix.needsUpdate = true;
			pin.position.set(1.12 * sin(value), axle + 1.12 * cos(value), 0.13);
			const upper = V(0, piston.position.y, 0.13);
			link.position.copy(pin.position).lerp(upper, 0.5);
			link.scale.y = pin.position.distanceTo(upper);
			link.quaternion.setFromUnitVectors(
				V(0, 1, 0),
				upper.sub(pin.position).normalize(),
			);
			valves.forEach((v, i) => {
				v.position.y = 3.31 - (i ? exhaust : intake) * 0.03;
			});
			spark.visible = !!lit;
		},
	};
}
const steelTint = 0xadb9c6;
export function batteries({ scene, model: { kind } }: IWorld): IView {
	const series = kind === "serijski";
	for (const x of [-1.57, 1.57]) {
		box(scene, 0x344c61, x, 0.52, 0, 2.46, 1.68, 1.88);
		box(scene, ink, x, 1.44, 0, 2.57, 0.22, 1.98);
		for (const side of [-1, 1])
			for (const delta of [0.84, 0.98, 1.12])
				box(scene, 0x1c3141, x + side * delta, 0.52, 0.943, 0.061, 1.31, 0.06);
		box(scene, ink, x, -0.29, 0, 2.52, 0.14, 1.94);
		display(scene, "12 V", x, 0.83, 0.956, 1.34, 0.5, "#def3f8");
		display(scene, "100 Ah", x, 0.35, 0.956, 1.34, 0.45, "#def3f8");
		function terminals() {
			for (const sign of [-1, 1]) {
				const xx = x + 0.84 * sign,
					positive = sign === (series || x < 0 ? 1 : -1),
					col = positive ? red : 0x154374;
				cyl(scene, col, xx, 1.62, 0, 0.224, 0.19);
				cyl(scene, metal, xx, 1.81, 0, 0.131, 0.224, 0.131, 6);
				box(scene, white, xx, 1.58, 0.53, 0.288, 0.042, 0.054);
				if (positive) box(scene, white, xx, 1.58, 0.53, 0.054, 0.042, 0.288);
			}
		}
		terminals();
		for (let i = 0; i < 4; i++)
			cyl(scene, 0x576a75, x - 0.45 + 0.3 * i, 1.59, 0, 0.117, 0.088);
	}
	batteryLeads(scene, series);
	return { distance: 9.18, yaw: -6, pitch: 28, center: [0, 1.25, 0] };
}
function batteryLeads(scene: T.Scene, series: boolean) {
	function bridge(a: number, b: number, z: number, color: number) {
		tube(
			scene,
			color,
			[
				[a, 1.83, 0],
				[a, 2.18, z * 0.67],
				[a * 0.82, 2.32, z],
				[b * 0.82, 2.32, z],
				[b, 2.18, z * 0.67],
				[b, 1.83, 0],
			],
			0.079,
		);
	}
	bridge(-0.73, 0.73, 0.11, series ? gold : red);
	if (!series) bridge(-2.41, 2.41, -0.92, 0x83bddd);
	for (const side of [-1, 1]) output(side);
	function output(side: number) {
		const plus = side > 0,
			x = series ? side * 2.41 : 0;
		const start = series ? 1.83 : 2.32;
		const z = series ? 0 : plus ? 0.11 : -0.92;
		const endX = series ? x : side * 1.35;
		tube(
			scene,
			plus ? red : 0x83bddd,
			[
				[x, start, z],
				[endX, 2.63, -0.52],
				[endX, 2.86, -0.59],
			],
			0.076,
		);
		display(
			scene,
			plus ? "+" : "−",
			endX,
			3.04,
			-0.59,
			0.48,
			0.48,
			plus ? "#b63426" : "#183a52",
			"#ffffff",
		);
	}
}
export function equipment(world: IWorld): IView {
	const {
		scene,
		model: { id, kind, variant },
	} = world;
	if (id === "propeller-walk") return drive(world);
	const bilge = id === "bilge-ventilation";
	const fan = machinery(scene, bilge);
	if (bilge) {
		engineBay(scene);
		const lamp = variant === "safe" ? 0x36ee95 : 0xff3521;
		cyl(scene, ink, 1.14, 1.46, 0.65, 0.225, 0.13);
		ball(scene, flat(lamp), 1.14, 1.61, 0.65, 0.17);
		ring(scene, flat(lamp, 0.3), 1.14, 1.57, 0.65, 0.23, 0.041);
	}
	const paths =
		kind === "indirect" ? heatExchanger(scene) : ducts(scene, bilge);
	function vapour() {
		if (bilge && kind === "vapour")
			for (let i = 0; i < 20; i++)
				ball(
					scene,
					flat(gold, 0.105),
					i * 0.28 - 2.66,
					-0.59 + rnd(i) * 0.08,
					1.13 + rnd(31 + i) * 0.3,
					0.52,
					0.26,
				);
	}
	vapour();
	const beads = paths.flatMap((path) =>
		arr(6, (i) => ({ path, i, o: ball(scene, flat(white), 0, 0, 0, 0.092) })),
	);
	return {
		distance: bilge ? 9.38 : 8.6,
		yaw: 11,
		pitch: 17,
		center: [0, 0.44, 0],
		draw({ lit = true }, t) {
			fan.rotation.z = lit ? t * 4 : 0;
			for (const { path, i, o } of beads) {
				o.visible = lit;
				o.position.copy(path.getPointAt((i / 6 + t * 0.36) % 1));
				o.position.z += bilge ? 0.224 : 0.162;
			}
		},
	};
}

function machinery(scene: T.Scene, bilge: boolean) {
	const steel = mat(0xbdced6, { metalness: 0.65, roughness: 0.27 });
	box(scene, 0x293f51, 0, -1.03, 0, 6.83, 0.24, 3.54);
	for (let i = 0; i < 16; i++)
		box(scene, 0x416578, -3.18 + i * 0.42, -0.9, 0, 0.39, 0.042, 3.38);
	for (const side of [-1, 1]) {
		const foot = side * 0.99;
		box(scene, metal, foot, -0.78, 0, 0.37, 0.31, 1.83);
		box(scene, ink, foot, -0.89, 0, 0.5, 0.1, 2.1);
		for (const z of [-0.93, 0.93])
			cyl(scene, gold, foot, -0.8, z, 0.074, 0.084, 0.074, 6);
	}
	box(scene, teal, 0, 0.16, 0, 2.59, 1.61, 1.66);
	for (let j = 0; j < 4; j++) {
		const x = j * 0.613 - 0.92;
		box(scene, 0x38556a, x, 1.13, 0, 0.53, 0.43, 1.64);
		for (const z of [-0.6, 0.6])
			cyl(scene, steel, x, 1.38, z, 0.07, 0.07, 0.07, 6);
		cyl(scene, metal, x, 1.43, 0, 0.127, 0.21);
		tube(
			scene,
			gold,
			[
				[x, 1.51, 0],
				[x, 1.75, 0.71],
				[x, 0.83, 1.04],
			],
			0.036,
		);
	}
	for (let i = 0; i < 6; i++)
		box(scene, 0x294859, 0, -0.43 + i * 0.2, 0.865, 2.46, 0.052, 0.09);
	for (const x of [-1.12, 1.12])
		for (const y of [-0.52, 0.83])
			rod(scene, steel, [x, y, 0.85], [x, y, 0.99], 0.077, 0.077, 6);
	return impeller(scene, bilge, steel);
}
function impeller(scene: T.Scene, bilge: boolean, steel: T.Material) {
	const mount = group(
		scene,
		bilge ? 2.45 : 0,
		bilge ? 0.83 : 0.09,
		bilge ? 0.27 : 1.04,
	);
	const radius = bilge ? 0.57 : 0.66;
	cyl(mount, ink, 0, 0, 0, radius, 0.21).rotation.x = PI / 2;
	ring(mount, steel, 0, 0, 0.13, radius, 0.055).rotation.x = 0;
	const fan = group(mount, 0, 0, 0.18);
	cyl(fan, metal, 0, 0, 0.03, 0.127, 0.18).rotation.x = PI / 2;
	for (let i = 0; i < 6; i++) {
		const blade = group(fan);
		blade.rotation.z = (TAU * i) / 6;
		ball(
			blade,
			bilge ? gold : metal,
			0,
			radius * 0.55,
			0,
			0.1,
			radius * 3.94,
			0.37,
		).rotation.z = 0.34;
	}
	return fan;
}

function ducts(scene: T.Scene, bilge: boolean) {
	if (!bilge) {
		const path = [
			[1.92, -1.24, 1.16],
			[1.92, -0.42, 1.16],
			[1.55, -0.33, 1.16],
			[0.98, -0.31, 1.16],
			[0.96, -0.31, 0.45],
			[-0.96, 0.6, 0.45],
			[-0.96, 0.6, 1.08],
			[-2.35, 0.61, 1.08],
			[-2.51, 0.12, 1.08],
			[-2.54, -1.26, 1.08],
		];
		tube(scene, 0x138bdd, path, 0.16, 72);
		valve(scene, 1.92, 1.16);
		return [new T.CatmullRomCurve3(path.map((v) => V(...v)))];
	}
	const paths = [];
	for (const side of [-1, 1]) {
		const x = 2.45 * side;
		const points = [
			[side * 3.22, 2.25, 0],
			[x, 2.22, 0],
			[x, 1.84, 0],
			[x, -0.15, 0],
			[x, -0.39, 0.26],
			[side * 1.72, -0.55, 1.24],
		];
		if (side > 0) points.reverse();
		tube(scene, side > 0 ? 0x9caab5 : 0x138bdd, points, 0.212);
		for (let i = 0; i < 9; i++)
			ring(scene, ink, x, -0.08 + i * 0.23, 0, 0.214, 0.022);
		rod(scene, ink, [side * 3.21, 2.25, 0], [side * 3.25, 2.25, 0], 0.245);
		paths.push(new T.CatmullRomCurve3(points.map((v) => V(...v))));
	}
	return paths;
}
function valve(scene: T.Scene, x: number, z: number) {
	cyl(scene, gold, x, -0.66, z, 0.233, 0.31);
	rod(scene, metal, [x, -0.66, z], [x, -0.66, z + 0.36], 0.068);
	box(scene, red, x, -0.66, z + 0.36, 0.099, 0.6, 0.11);
}
function heatExchanger(scene: T.Scene) {
	valve(scene, 2.19, 1);
	box(scene, metal, 2.18, 0.36, 0, 1.63, 2.08, 1.1);
	for (let i = 0; i < 5; i++)
		box(scene, ink, 2.18, -0.31 + i * 0.33, 0.56, 1.52, 0.048, 0.03);
	const sea = new T.CatmullRomCurve3([
		V(2.19, -1.25, 1),
		V(2.19, -0.37, 0.83),
		V(2.19, 0.97, 0.74),
		V(2.73, 1, 0.74),
		V(2.81, -0.46, 0.74),
		V(3.22, -1.26, 0.74),
	]);
	const fresh = new T.CatmullRomCurve3(
		[
			V(-0.98, -0.38, 1.1),
			V(-0.98, 0.65, 1.1),
			V(-0.73, 0.84, 1.17),
			V(0.91, 0.84, 1.17),
			V(1.66, 0.84, 0.83),
			V(1.66, -0.42, 0.83),
			V(0.6, -0.62, 1.12),
		],
		true,
	);
	mesh(scene, new T.TubeGeometry(sea, 60, 0.134, 12), 0x138bdd);
	mesh(scene, new T.TubeGeometry(fresh, 72, 0.136, 12, true), 0xf04838);
	return [sea, fresh];
}
