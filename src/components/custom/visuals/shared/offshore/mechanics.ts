import * as T from "three";
import { PALETTE, SIGNAL } from "../visual-palette";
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
		for (let i = 0; i < 5; i++)
			box(scene, metal, x - 0.64 + i * 0.32, 0.52, 0.943, 0.045, 1.16, 0.031);
		function terminals() {
			for (const sign of [-1, 1]) {
				const xx = x + 0.84 * sign,
					col = sign < 0 ? red : 0x154374;
				cyl(scene, col, xx, 1.62, 0, 0.224, 0.19);
				cyl(scene, metal, xx, 1.81, 0, 0.131, 0.224, 0.131, 6);
				box(scene, white, xx, 1.58, 0.53, 0.288, 0.042, 0.054);
				if (sign < 0) box(scene, white, xx, 1.58, 0.53, 0.054, 0.042, 0.288);
			}
		}
		terminals();
		for (let i = 0; i < 4; i++)
			cyl(scene, 0x576a75, x - 0.45 + 0.3 * i, 1.59, 0, 0.117, 0.088);
	}
	if (series)
		tube(
			scene,
			gold,
			[
				[-0.73, 1.85, 0],
				[-0.57, 2.31, 0],
				[0.57, 2.31, 0],
				[0.73, 1.85, 0],
			],
			0.08,
		);
	else
		for (const s of [-1, 1])
			tube(
				scene,
				s < 0 ? red : 0x255e98,
				[
					[-1.57 + s * 0.84, 1.83, 0],
					[-1.35 + s * 0.84, 2.43, s * 0.45],
					[1.35 + s * 0.84, 2.43, s * 0.45],
					[1.57 + s * 0.84, 1.83, 0],
				],
				0.078,
			);
	return { distance: 8.51, yaw: 16, pitch: 33, center: [0, 1, 0] };
}
export function equipment({
	scene,
	model: { id, kind, variant },
}: IWorld): IView {
	if (id === "propeller-walk") return propeller();
	function propeller(): IView {
		rod(scene, steelTint, [0, 0, -4], [0, 0, 0.7], 0.26);
		const p = group(scene);
		ball(p, 0xb27832, 0, 0, 0.38, 0.55, 1, 1.51);
		for (let i = 0; i < 3; i++) {
			const blade = group(p);
			blade.rotation.z = (TAU * i) / 3;
			ball(blade, 0xe39c42, 0.34, 1.12, 0.284, 0.62, 1.66, 0.25).rotation.set(
				0.46,
				kind === "desnokretni" ? 0.6 : -0.6,
				-0.36,
			);
		}
		const rudder = group(scene, 0, 0, 1.62);
		box(rudder, teal, 0, 0.26, 0.45, 0.145, 3.78, 1.1);
		cyl(rudder, metal, 0, 1.32, 0, 0.112, 2.36);
		rudder.rotation.y =
			variant === "lijevo" ? -0.5 : variant === "desno" ? 0.5 : 0;
		return {
			distance: 9.6,
			yaw: 36,
			pitch: 18,
			draw({ value = 1 }, t) {
				p.rotation.z = value * t * 2.2;
			},
		};
	}
	const bilge = id === "bilge-ventilation";
	function engineBlock() {
		if (bilge)
			ball(
				scene,
				flat(variant === "safe" ? 0x36ee95 : 0xff3521),
				1.08,
				1.19,
				0.88,
				0.182,
			);
		box(scene, 0x34475c, 0, -0.96, 0, 6.6, 0.24, 3.22);
		box(scene, teal, 0, 0.12, 0, 2.59, 1.88, 1.66);
		for (let j = 0; j < 4; j++) {
			const x = j * 0.613 - 0.92;
			box(scene, 0x406474, x, 1.13, 0, 0.53, 0.43, 1.64);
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
	}
	engineBlock();
	const fan = group(scene, 0, 0.063, 1.17);
	cyl(fan, metal, 0, 0, 0, 0.187, 0.42).rotation.x = PI / 2;
	for (let i = 0; i < 5; i++) {
		const lever = group(fan);
		lever.rotation.z = (TAU * i) / 5;
		ball(lever, ink, 0, 0.44, 0, 0.12, 2.57, 0.64).rotation.z = 0.34;
	}
	const paths =
		kind === "indirect" ? heatExchanger(scene) : ducts(scene, bilge);
	function vapour() {
		if (bilge && kind === "vapour")
			for (let i = 0; i < 20; i++)
				ball(
					scene,
					flat(gold, 0.29),
					rnd(i) * 5 - 2.5,
					-0.51,
					1.13 + rnd(31 + i) * 0.3,
					0.24,
					0.83,
				);
	}
	vapour();
	const beads = paths.flatMap((path) =>
		arr(6, (i) => ({ path, i, o: ball(scene, flat(white), 0, 0, 0, 0.092) })),
	);
	return {
		distance: 9.1,
		yaw: 16,
		pitch: 17,
		center: [0, 0.44, 0],
		draw({ lit = true }, t) {
			fan.rotation.z = t * 4;
			for (const { path, i, o } of beads) {
				o.visible = lit;
				o.position.copy(path.getPointAt((i / 6 + t * 0.36) % 1));
				o.position.z += 0.218;
			}
		},
	};
}

function ducts(scene: T.Scene, bilge: boolean) {
	const paths = [];
	for (const side of [-1, 1]) {
		const points = bilge
			? [
					[side * 2.5, 2.22, 0],
					[side * 2.49, -0.41, 0],
					[side * 1.48, -0.52, 0],
				]
			: [
					[side * 3.51, -0.89, 0],
					[side * 2.21, -0.57, 0],
					[side * 2.04, 1.14, 0],
					[side * 1.17, 0.72, 0],
				];
		if (side > 0) points.reverse();
		tube(scene, bilge && side > 0 ? 0xb7cdd0 : PALETTE.ocean, points, 0.212);
		paths.push(new T.CatmullRomCurve3(points.map((v) => V(...v))));
	}
	return paths;
}
function heatExchanger(scene: T.Scene) {
	box(scene, metal, 2.14, 0.36, 0, 1.09, 2.08, 1.1);
	for (let i = 0; i < 5; i++)
		box(scene, ink, 2.14, -0.31 + i * 0.33, 0.56, 0.91, 0.048, 0.03);
	const sea = new T.CatmullRomCurve3([
		V(1.76, -0.8, 1),
		V(1.88, -0.37, 0.74),
		V(1.96, 0.97, 0.74),
		V(2.44, 1, 0.74),
		V(2.61, -0.46, 0.74),
		V(3.43, -0.78, 0.74),
	]);
	const fresh = new T.CatmullRomCurve3(
		[
			V(-1.26, -0.46, 1.05),
			V(-1.48, 0.9, 1.05),
			V(-0.61, 1.68, 1.04),
			V(0.92, 1.65, 1.02),
			V(1.58, 1.04, 0.68),
			V(1.57, -0.38, 0.67),
			V(0.62, -0.74, 1.05),
		],
		true,
	);
	mesh(scene, new T.TubeGeometry(sea, 60, 0.134, 12), PALETTE.ocean);
	mesh(scene, new T.TubeGeometry(fresh, 72, 0.136, 12, true), SIGNAL.red);
	return [sea, fresh];
}
