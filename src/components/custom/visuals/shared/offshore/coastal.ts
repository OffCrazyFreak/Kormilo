import * as T from "three";
import { display } from "./instruments";
import {
	abs,
	arr,
	arrow,
	box,
	cos,
	cyl,
	D,
	flat,
	gold,
	group,
	ink,
	mat,
	max,
	mesh,
	min,
	PI,
	red,
	rnd,
	rod,
	sin,
	teal,
	tube,
	white,
} from "./parts";
import { boat, dock } from "./seamanship";
import type { IView, IWorld } from "./spec";
export function traditional({ scene, model: { kind } }: IWorld): IView {
	const flatHull = kind === "batana",
		transom = flatHull || kind === "pasara",
		beam = kind === "guc" ? 0.84 : flatHull ? 0.92 : 1.24;
	const crest = (t: number) =>
		0.54 +
		(flatHull ? 0.12 : kind === "gajeta" ? 0.48 : 0.29) * (2 * t - 1) ** 2;
	const breadth = (t: number) =>
		0.021 + beam * sin(PI * t * (transom ? 0.63 : 1)) ** 0.69;

	const stations = arr(31, (i) => i / 30);
	const edges = [-1, 1].flatMap((sign) =>
		stations
			.map((t) => ({ x: sign * breadth(t), z: t * 6.67 - 3.34, h: crest(t) }))
			.sort((a, b) => sign * (a.z - b.z)),
	);
	const paint = [0x903a2c, teal, white, cream, ink, white, 0x85482a];
	for (const [i, c] of paint.entries()) {
		const points: number[] = [];
		for (const [j, l] of edges.entries()) {
			const r = edges[(j + 1) % edges.length] ?? l;
			function at(edge: typeof l, k: number) {
				return [
					edge.x * (flatHull ? 0.88 + 0.12 * k : Math.sqrt(0.13 + 0.87 * k)),
					edge.h * k - 0.44 * (1 - k),
					edge.z * (0.91 + 0.09 * k),
				];
			}
			const a = i / 7,
				b = (i + 1) / 7;
			points.push(
				...at(l, a),
				...at(r, a),
				...at(r, b),
				...at(r, b),
				...at(l, b),
				...at(l, a),
			);
		}
		const geometry = new T.BufferGeometry();
		geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
		geometry.computeVertexNormals();
		mesh(scene, geometry, mat(c, { side: T.DoubleSide }));
	}
	function ribs() {
		for (const t of stations.slice(1, -1)) {
			const z = t * 6.67 - 3.34,
				w = breadth(t);
			box(scene, 0xb27645, 0, 0.148, z, w * 1.76, 0.05, 0.214);
			if (Math.round(t * 30) % 4 === 0)
				for (const side of [-1, 1])
					rod(
						scene,
						0x814828,
						[w * 0.72 * side, 0.17, z],
						[w * 0.964 * side, crest(t), z],
						0.039,
					);
		}
	}
	ribs();
	for (const t of [0.24, 0.49, 0.79])
		box(scene, cream, 0, 0.47, t * 6.67 - 3.34, breadth(t) * 1.95, 0.081, 0.43);
	for (const side of [-1, 1])
		tube(
			scene,
			teak,
			stations.map((t) => [side * breadth(t), crest(t), t * 6.67 - 3.34]),
			0.048,
		);
	if (kind === "leut")
		box(scene, teak, 0, 0.91, -3.36, 0.196, 0.146, 1.58).rotation.x = 0.15;
	if (kind === "pasara")
		box(scene, 0x306782, 0, 0.85, -0.71, 1.39, 0.62, 0.067).rotation.x = 0.29;
	if (transom) box(scene, teak, 0, 0.35, 3.32, breadth(1) * 2, 0.69, 0.067);
	return { distance: 10.4, pitch: 26, yaw: 111, center: [0, 0.34, 0] };
}
const teak = 0x9b5b39;
export function fix(world: IWorld): IView {
	const {
		scene,
		model: { weight = 0, kind },
	} = world;
	const craft = boat(world, undefined, 0.4);
	craft.position.z = 3.62;
	craft.visible = kind === "fixed";
	for (const [i, angle] of [40, -50].entries()) {
		const a = angle * D,
			d = i ? 8.4 : 9;
		const x = sin(a) * d,
			z = 3.62 - cos(a) * d;
		cyl(scene, 0x917455, x, 0.085, z, 2.25, 1.35, 1.38, 15);
		for (let j = 0; j < 12; j++) {
			const v = (j * PI) / 6;
			mesh(
				scene,
				new T.DodecahedronGeometry(0.48),
				0xb4a089,
				x + 1.94 * sin(v),
				0.04,
				z + 1.94 * cos(v),
			);
		}
		if (i) {
			box(scene, white, x, 1.51, z, 1.04, 2.37, 1.04);
			cyl(scene, red, x, 3.24, z, 0.91, 1.11, 0, 4).rotation.y = PI / 4;
			rod(scene, ink, [x, 3.7, z], [x, 4.41, z], 0.05);
			rod(scene, ink, [x - 0.19, 4.13, z], [x + 0.19, 4.13, z], 0.04);
		} else {
			cyl(scene, white, x, 1.98, z, 0.59, 2.6, 0.41);
			cyl(scene, red, x, 2.42, z, 0.535, 0.44);
			cyl(scene, ink, x, 3.29, z, 0.64, 0.19);
			cyl(scene, flat(gold), x, 3.62, z, 0.34, 0.49);
			cyl(scene, red, x, 4, z, 0.59, 0.33, 0);
		}
		if (i < weight)
			rod(
				scene,
				flat(i ? gold : 0x84ffde),
				[x, 0.8, z],
				[-sin(a) * 2, 0.21, 3.62 + cos(a) * 2],
				0.062,
			);
	}
	return { distance: 21.5, yaw: 0, pitch: 48, center: [0, 0.55, 0.73] };
}
export function streams(world: IWorld): IView {
	const {
		scene,
		model: { id, weight = 0, reach = 0, water = 0 },
	} = world;
	const craft = boat(world, undefined, 0.54);
	if (id === "speed-over-ground") {
		craft.position.set(0, 0, 3.28);
		const k = 6 / max(8, abs(water), abs(weight) + abs(reach));
		if (reach || weight !== water)
			arrow(
				scene,
				flat(0x52eea4),
				[0, 0.28, 2.7 + water * k],
				[reach * k, 0.28, 2.7 + weight * k],
				0.072,
			);
		arrow(
			scene,
			flat(white),
			[-0.7, 0.21, 2.7],
			[-0.7, 0.21, 2.7 + water * k],
			0.061,
		);
		arrow(
			scene,
			flat(gold),
			[0.7, 0.35, 2.7],
			[0.7 + reach * k, 0.35, 2.7 + weight * k],
			0.092,
		);
	} else {
		craft.rotation.y = -PI / 2;
		const flow = group(scene),
			drift = group(scene);
		flow.rotation.y = -reach * D;
		drift.rotation.y = -weight * D;
		const wind = world.model.kind === "wind";
		compassLetters(scene);
		const near = [0, 0.47, -2.36],
			far = [0, 0.47, -3.72];
		arrow(
			flow,
			flat(wind ? white : gold),
			wind ? far : near,
			wind ? near : far,
			0.11,
		);
		arrow(drift, flat(red), [0, 1.3, 0], [0, 1.3, -1.92], 0.084);
	}
	return { distance: 15.8, yaw: 0, pitch: 79, fixed: true };
}
export function shore(world: IWorld): IView {
	const {
		scene,
		model: { id, kind },
	} = world;
	if (id === "manoeuvre-signals") {
		const front = boat(world, "large", 0.54);
		front.position.z = -2;
		const own = boat(world, undefined, 0.49);
		own.position.z = 3;
		const x = kind === "starboard" ? 2.4 : -2.4;
		if (world.model.variant === "agree") {
			tube(
				scene,
				flat(gold),
				[
					[0, 0.17, 3],
					[x, 0.17, 1],
					[x, 0.17, -4],
				],
				0.047,
			);
			arrow(scene, flat(gold), [x, 0.17, -3], [x, 0.17, -4.18], 0.099);
		} else
			for (const s of [-1, 1])
				rod(
					scene,
					flat(red),
					[-0.47 * s, 0.2, 0.38],
					[0.47 * s, 0.2, 1.16],
					0.074,
				);
		return { distance: 16, yaw: 0, pitch: 64 };
	}
	if (id === "fuelling-order") {
		dock(scene, 0, -1.7, 9);
		const yacht = boat(world, undefined, 0.85);
		yacht.rotation.y = PI / 2;
		box(scene, red, -1.26, 1.51, -1.7, 1.2, 2, 0.81);
		box(scene, white, -1.26, 2.54, -1.7, 1.26, 0.21, 0.9);
		box(scene, ink, -1.26, 2, -1.27, 0.82, 0.39, 0.09);
		tube(
			scene,
			ink,
			[
				[-0.62, 2.32, -1.7],
				[0.32, 0.81, -1.45],
				[1, 1.14, -1],
				[1.68, 0.87, -0.74],
			],
			0.054,
		);
		return { distance: 9.84, yaw: -20, pitch: 29, center: [0, 1, -0.38] };
	}
	const craft = boat(world, undefined, 0.47);
	craft.rotation.y = -PI / 2;
	function shoreline() {
		for (let j = 0; j < 38; j++) {
			const x = j * 0.63 - 11;
			const h = 0.45 + rnd(j) * 1.82;
			mesh(
				scene,
				new T.DodecahedronGeometry(h),
				j % 3 ? 0x929483 : 0x818662,
				x,
				0.12,
				-4.45 - h,
			);
			if (j % 3 === 0) {
				box(scene, cream, x, h, -4.8 - h, 1.07, 1.04, 1.06);
				cyl(
					scene,
					0xb84d2a,
					x,
					h + 0.82,
					-4.8 - h,
					0.99,
					0.6,
					0,
					4,
				).rotation.y = PI / 4;
			}
		}
	}
	distanceLines(world);
	shoreline();
	return {
		distance: 18.5,
		pitch: 53,
		yaw: 0,
		center: [0, 0.6, -1.62],
		fixed: true,
		draw({ value = 0 }) {
			craft.position.z = -3.3 + 6.84 * min(1, value);
		},
	};
}
const cream = 0xfff1d0;

function distanceLines(world: IWorld) {
	const {
		scene,
		model: { id },
	} = world;
	const area = id === "navigation-areas-map";
	if (area && world.model.reach) {
		const width = 6.84 * Math.sqrt(world.model.reach / 25);
		box(scene, flat(gold, 0.28), 0, 0.068, -3.3 + width / 2, 14, 0.01, width);
	}
	for (const d of world.model.limits ?? []) {
		const z = -3.3 + 6.84 * (area ? Math.sqrt(d / 25) : d / 400);
		for (let j = -4; j <= 6; j++)
			rod(scene, flat(0xacf1ed), [j, 0.092, z], [j + 0.56, 0.092, z], 0.021);
		const face = display(
			scene,
			d + (area ? " NM" : " m"),
			-5.64,
			0.15,
			z,
			2.54,
			0.78,
			"#0d3950",
			"#ffffff",
		);
		if (face) face.rotation.x = -PI / 2;
	}
}

function compassLetters(scene: T.Scene) {
	for (const [i, name] of ["N", "E", "S", "W"].entries()) {
		const angle = (i * PI) / 2;
		const face = display(
			scene,
			name,
			4.59 * sin(angle),
			0.22,
			-4.59 * cos(angle),
			1.04,
			1.04,
			"#083651",
			"#ffffff",
		);
		if (face) face.rotation.x = -PI / 2;
	}
}
