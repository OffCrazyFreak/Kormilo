import * as T from "three";
import { direction, landmarks } from "../../bearing-fix/plot";
import { AREA_IDS, AREAS } from "../../navigation-areas-map/navigation-areas";
import { display } from "./instruments";
import { headland, hillside, outcrop, waterfront } from "./lessons/waterfront";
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
	metal,
	min,
	PI,
	red,
	ring,
	rnd,
	rod,
	sin,
	teal,
	tube,
	white,
} from "./parts";
import { boat, channelBanks, dock } from "./seamanship";
import type { IFrame, IView, IWorld } from "./spec";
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
	function fittings() {
		for (const side of [-1, 1]) {
			const w = breadth(0.49);
			cyl(scene, metal, side * w, 0.64, 0, 0.038, 0.21);
			ring(scene, metal, side * w, 0.77, 0, 0.075, 0.016).rotation.x = 0;
			rod(
				scene,
				teak,
				[side * 0.19, 0.64, -2.14],
				[side * 0.61, 0.64, 1.93],
				0.044,
			);
			box(
				scene,
				0xae7542,
				side * 0.64,
				0.64,
				2.1,
				0.18,
				0.061,
				0.55,
			).rotation.y = side * 0.09;
		}
		for (const t of [0.12, 0.87]) {
			const z = t * 6.67 - 3.34;
			box(scene, teak, 0, crest(t) - 0.05, z, breadth(t) * 1.76, 0.11, 0.24);
			cyl(scene, metal, 0, crest(t) + 0.05, z, 0.053, 0.17);
			box(scene, metal, 0, crest(t) + 0.15, z, 0.34, 0.044, 0.058);
		}
	}
	fittings();
	if (kind === "leut")
		box(scene, teak, 0, 0.91, -3.36, 0.196, 0.146, 1.58).rotation.x = 0.15;
	if (kind === "pasara")
		box(scene, 0x306782, 0, 0.85, -0.71, 1.39, 0.62, 0.067).rotation.x = 0.29;
	if (transom) box(scene, teak, 0, 0.35, 3.32, breadth(1) * 2, 0.69, 0.067);
	return {
		distance: kind === "leut" ? 12.6 : 10.85,
		pitch: 26,
		yaw: 111,
		center: [0, 0.34, 0],
	};
}
const teak = 0x9b5b39;
function beaconIsland(scene: T.Scene, x: number, z: number, church = false) {
	cyl(scene, 0x897957, x, 0.06, z, 2.1, 1.08, 1.4, 15);
	cyl(scene, 0x639159, x, 0.58, z, 1.42, 0.25, 1.29, 18);
	for (let i = 0; i < 15; i++) {
		const a = (i * PI * 2) / 15;
		mesh(
			scene,
			outcrop(0.32 + 0.28 * rnd(i), i),
			i % 2 ? 0xa98b69 : 0xc2b59b,
			x + 1.89 * sin(a),
			0,
			z + 1.89 * cos(a),
		).rotation.y = a;
	}
	for (let i = 0; i < 5; i++) {
		const a = PI + i * 0.6;
		const tx = x + sin(a),
			tz = z + cos(a);
		cyl(scene, 0x254e45, tx, 0.98, tz, 0.2, 0.77 + 0.44 * rnd(i), 0.03, 7);
	}
	if (church) {
		box(scene, white, x, 1.51, z, 1.04, 2.37, 1.04);
		box(scene, cream, x + 0.56, 1, z, 1.3, 1, 0.9);
		cyl(scene, red, x, 3.24, z, 0.91, 1.11, 0, 4).rotation.y = PI / 4;
		rod(scene, ink, [x, 3.7, z], [x, 4.41, z], 0.05);
		rod(scene, ink, [x - 0.19, 4.13, z], [x + 0.19, 4.13, z], 0.04);
		for (const side of [-1, 1])
			box(scene, ink, x + side * 0.19, 2.24, z + 0.53, 0.18, 0.48, 0.03);
	} else {
		cyl(scene, white, x, 1.98, z, 0.59, 2.6, 0.41);
		for (const y of [1.32, 2.42])
			cyl(scene, red, x, y, z, y < 2 ? 0.58 : 0.535, 0.39);
		cyl(scene, ink, x, 3.29, z, 0.64, 0.19);
		cyl(scene, flat(gold), x, 3.62, z, 0.34, 0.49);
		cyl(scene, red, x, 4, z, 0.59, 0.33, 0);
		ring(scene, ink, x, 3.58, z, 0.61, 0.025);
		for (let j = 0; j < 8; j++)
			cyl(
				scene,
				ink,
				x + 0.6 * cos((j * PI) / 4),
				3.46,
				z + 0.6 * sin((j * PI) / 4),
				0.024,
				0.32,
			);
	}
}
function passingFix(world: IWorld): IView {
	const {
		scene,
		model: { weight = 3 },
	} = world;
	const craft = boat(world, undefined, 0.31);
	craft.rotation.y = -PI / 2;
	beaconIsland(scene, 4, 4);
	for (let i = -9; i < 10; i++)
		box(scene, flat(white), i, 0.12, -4, 0.59, 0.025, 0.056);
	for (let i = 0; i <= weight; i++)
		box(scene, flat(white), -4 + (8 * i) / weight, 0.13, -4, 0.065, 0.03, 0.48);
	const first = rod(scene, flat(0x99ffe5), [-4, 0.17, -4], [4, 0.17, 4], 0.04);
	const second = rod(scene, flat(0x99ffe5), [4, 0.17, -4], [4, 0.17, 4], 0.04);
	const sight = group(scene);
	box(sight, flat(gold), 0, 0.22, 0.5, 0.083, 0.045, 1);
	return {
		distance: 21,
		pitch: 78,
		yaw: 0,
		fixed: true,
		draw({ value = 0 }) {
			const x = -4 + 8 * value;
			craft.position.set(x, 0, -4);
			first.visible = value >= 0;
			second.visible = value >= 1;
			sight.position.copy(craft.position);
			sight.rotation.y = Math.atan2(4 - x, 8);
			sight.scale.set(1, 1, Math.hypot(4 - x, 8));
		},
	};
}
export function fix(world: IWorld): IView {
	if (world.model.kind === "rule") return passingFix(world);
	const { scene } = world;
	const craft = boat(world, undefined, 0.31);
	craft.position.z = 3.5;
	const pins = landmarks.map(({ id, bearing }, i) => {
		const d = direction(bearing);
		const x = d.x * 10,
			z = d.y * 10 + 3.5;
		beaconIsland(scene, x, z, id === "church");
		const pin = group(scene, x, 0.18, z);
		box(pin, flat(i ? 0x8bffec : gold), 0, 0, 7.9, 0.09, 0.04, 15.8);
		return pin;
	});
	const cross = ring(scene, flat(white), 0, 0.25, 0, 0.53, 0.06);
	return {
		distance: 24,
		pitch: 53,
		yaw: 0,
		center: [0, 0.2, -0.55],
		draw({ value = 0, track = 0, lines, lit }) {
			craft.visible = !!lit;
			cross.position.set(value * 10, 0.25, 3.5 + track * 10);
			pins.forEach((pin, i) => {
				const d = lines?.[i];
				if (d) pin.rotation.y = Math.atan2(-d.x, -d.y);
			});
		},
	};
}
function harbourRun(world: IWorld): IView {
	const { scene } = world;
	const craft = boat(world, undefined, 0.31);
	for (const side of [-1, 1]) {
		dock(scene, side * 7.5, -6, 12);
		const color = side < 0 ? red : 0x00b675;
		cyl(scene, color, side * 1.6, 0.93, -6, 0.23, 1.05);
		cyl(scene, flat(white), side * 1.6, 1.5, -6, 0.17, 0.1);
		box(scene, 0xe3c583, 8 * side, -0.36, -11, 11, 1, 9);
		waterfront(scene, 8 * side, -8.25, 0.14, 7, 1.44);
		headland(scene, 8 * side, -6.72, 10);
		hillside(scene, 8 * side, -11);
	}
	for (let i = 0; i < 17; i++)
		box(scene, flat(white), 0, 0.1, 5.7 - i * 0.68, 0.04, 0.034, 0.31);
	for (const x of [-7, 6])
		for (const z of [-3, 1, 4])
			arrow(scene, flat(0x90ffff), [x + 1, 0.18, z], [x - 0.4, 0.18, z], 0.05);
	const course = group(scene, 0, 0.2, 6),
		path = group(scene, 0, 0.14, 6);
	arrow(course, flat(white), [0, 0, 0], [0, 0, -6], 0.051);
	arrow(path, flat(gold), [0, 0, 0], [0, 0, -12], 0.069);
	return {
		distance: 24,
		pitch: 54,
		yaw: 0,
		draw({ track = 0, value = 0, lift = 0 }) {
			path.rotation.y = -Math.atan2(track, 12);
			path.scale.z = Math.hypot(track, 12) / 12;
			course.rotation.y = -lift * D;
			craft.rotation.y = course.rotation.y;
			craft.position.set(track * value, 0, 6 - 12 * value);
		},
	};
}
function speedArrows(scene: T.Scene) {
	function vector(color: number, width: number, y: number) {
		const g = group(scene);
		arrow(g, flat(color), [0, 0, 0], [0, 0, 4], width);
		return function move(x: number, z: number, dx: number, dz: number) {
			const length = Math.hypot(dx, dz);
			g.visible = length > 0.0001;
			g.position.set(x, y, z);
			g.rotation.y = Math.atan2(dx, dz);
			g.scale.z = length / 4;
		};
	}
	const current = vector(0x52eea4, 0.072, 0.28),
		water = vector(white, 0.061, 0.21),
		ground = vector(gold, 0.092, 0.35);
	return function update({ value = 0, track = 0, lift = 0 }: IFrame) {
		const k = 6 / max(8, abs(lift), abs(value) + abs(track));
		current(0, 2.7 + lift * k, track * k, (value - lift) * k);
		water(-0.7, 2.7, 0, lift * k);
		ground(0.7, 2.7, track * k, value * k);
	};
}
export function streams(world: IWorld): IView {
	if (world.model.kind === "harbour") return harbourRun(world);
	const { scene } = world;
	const craft = boat(world, undefined, 0.54);
	const view = { distance: 15.8, yaw: 0, pitch: 79, fixed: true };
	if (world.model.id === "speed-over-ground") {
		craft.position.set(0, 0, 3.28);
		return { ...view, draw: speedArrows(scene) };
	}
	craft.rotation.y = -PI / 2;
	const flow = group(scene),
		drift = group(scene);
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
	return {
		...view,
		draw({ track = 0, value = 0 }) {
			flow.rotation.y = -track * D;
			drift.rotation.y = -value * D;
		},
	};
}
export function shore(world: IWorld): IView {
	const {
		scene,
		model: { id, kind },
	} = world;
	if (id === "manoeuvre-signals") {
		channelBanks(scene);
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
					[x, 0.17, -3.72],
					[0, 0.17, -5.24],
				],
				0.047,
			);
			arrow(scene, flat(gold), [x, 0.17, -2.43], [x, 0.17, -3.45], 0.099);
		} else
			for (const s of [-1, 1])
				rod(
					scene,
					flat(red),
					[-0.47 * s, 0.2, 0.38],
					[0.47 * s, 0.2, 1.16],
					0.074,
				);
		return { distance: 17.4, yaw: 0, pitch: 72, fixed: true };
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
		return fuelStation(scene);
	}
	const area = id === "navigation-areas-map";
	const craft = boat(world, undefined, 0.47);
	craft.rotation.y = -PI / 2;
	function shoreline() {
		box(scene, 0x788655, 0, -0.17, -10.65, 33, 1.04, 12);
		headland(scene, 0, -4.89, 22);
		for (const x of [-10, 0, 10]) hillside(scene, x, -8.32);
		waterfront(scene, 0, -6.22, 0.35, 17, 1.29);
	}
	distanceLines(world);
	if (area) portVillage(scene);
	else shoreline();
	return {
		distance: area ? 18.18 : 18.5,
		pitch: area ? 60 : 71,
		yaw: 0,
		center: [0, 0.6, area ? -1.98 : -1.36],
		fixed: true,
		draw({ value = 0, lift = 0 }) {
			if (area && value === 0) {
				craft.position.set(3.8, 0, -2.91);
				return;
			}
			if (!area) craft.scale.setScalar(0.32 + lift * 0.009);
			craft.position.x = 0;
			craft.position.z = area
				? -3.3 + 6.84 * min(1, value)
				: coastZ(value * 400);
		},
	};
}
const cream = 0xfff1d0;

function coastZ(metres: number) {
	return -4.32 + metres * 0.022;
}
function distanceLines(world: IWorld) {
	const {
		scene,
		model: { id },
	} = world;
	const area = id === "navigation-areas-map";
	if (area) highlightAreas(world);
	const { units, width, height, last, rotation } = area
		? { units: " NM", width: 3.12, height: 1.08, last: 3, rotation: -PI / 3 }
		: { units: " m", width: 2.64, height: 1.02, last: 6, rotation: -PI / 2 };
	for (const d of world.model.limits ?? []) {
		const z = area ? -3.3 + 6.84 * Math.sqrt(d / 25) : coastZ(d);
		if (!area) {
			const x = 2.29 + d / 110;
			arrow(scene, flat(gold), [x, 0.16, coastZ(0)], [x, 0.16, z], 0.05);
		}
		for (let j = -4; j <= last; j++)
			rod(scene, flat(0xacf1ed), [j, 0.092, z], [j + 0.56, 0.092, z], 0.021);
		const face = display(
			scene,
			d + units,
			area ? areaLabelX(d) : -4.91,
			0.36,
			z,
			width,
			height,
			"#0d3950",
			"#ffffff",
		);
		if (face) face.rotation.x = rotation;
	}
}

function compassLetters(scene: T.Scene) {
	ring(scene, flat(0xbafff7, 0.69), 0, 0.14, 0, 4, 0.028);
	for (let i = 0; i < 36; i++) {
		const a = i * 10 * D,
			r = i % 3 === 0 ? 3.79 : 3.91;
		rod(
			scene,
			flat(white, 0.84),
			[r * sin(a), 0.16, r * cos(a)],
			[4 * sin(a), 0.16, 4 * cos(a)],
			0.019,
		);
	}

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

function portVillage(scene: T.Scene) {
	for (const x of [-10, 0, 10]) hillside(scene, x, -10.65);
	box(scene, 0x928e73, 0, 0.03, -9.22, 40, 0.54, 9.3);
	box(scene, 0xd7c3a3, 0, 0.24, -4.88, 40, 0.22, 0.85);
	waterfront(scene, 0, -6.12, 0.3, 17, 1.26);
	waterfront(scene, 0, -8.31, 0.3, 14, 1.56);
	for (let i = -12; i <= 12; i++)
		box(scene, 0xb7ab93, i * 1.04, 0.13, -4.444, 1.026, 0.41, 0.136);
	dock(scene, 3.8, -4.12, 3);
}

function areaLabelX(d: number) {
	return d === 3 || d === 12 ? 5.05 : -5.05;
}
function highlightAreas(world: IWorld) {
	const { scene } = world;
	let inner = 0;
	for (const name of AREA_IDS) {
		const outer = 6.84 * Math.sqrt(Math.min(25, AREAS[name].limit) / 25);
		if (world.model.shapes?.includes(name) && outer > inner)
			box(
				scene,
				flat(gold, 0.32),
				0,
				0.066,
				-3.3 + (inner + outer) / 2,
				14,
				0.01,
				outer - inner,
			);
		inner = outer;
	}
}

function fuelStation(scene: T.Scene): IView {
	box(scene, 0x897e68, 0, 0.03, -8.25, 44, 0.9, 12);
	for (const x of [-10, 0, 10]) hillside(scene, x, -8.74);
	headland(scene, -9.6, -2.46, 9.3);
	headland(scene, 9.6, -2.46, 9.3);
	waterfront(scene, 0, -6.45, 0.48, 18, 1.36);
	for (const x of [-3.6, 3.6]) {
		cyl(scene, ink, x, 0.74, -1.69, 0.122, 0.46);
		cyl(scene, gold, x, 1, -1.69, 0.151, 0.079);
	}
	for (const x of [-1.76, -0.76])
		box(scene, 0x8c2826, x, 1.4, -1.28, 0.045, 1.45, 0.03);
	box(scene, metal, -1.26, 0.63, -1.7, 1.33, 0.16, 0.98);
	box(scene, 0x9fe5d6, -1.26, 2, -1.2, 0.67, 0.26, 0.02);
	for (let i = 0; i < 5; i++)
		box(scene, ink, -1.51 + i * 0.12, 2, -1.18, 0.045, 0.147, 0.031);
	const segments = arr(10, (i) =>
		box(scene, flat(0x63ffe4), -1.71 + i * 0.1, 1.75, -1.27, 0.079, 0.13, 0.06),
	);
	return {
		distance: 11.2,
		yaw: -14,
		pitch: 32,
		center: [0, 1, -0.38],
		draw({ value = 0 }) {
			segments.forEach((lamp, i) => {
				lamp.visible = i < value;
			});
		},
	};
}
