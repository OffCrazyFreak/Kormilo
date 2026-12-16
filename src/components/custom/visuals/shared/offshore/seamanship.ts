import * as T from "three";
import { LINE_COLORS } from "../../mooring-lines/mooring-data";
import { cruiser } from "./cruiser";
import { workboat } from "./fleet";
import {
	arr,
	arrow,
	ball,
	box,
	cos,
	cyl,
	D,
	flat,
	gold,
	green,
	group,
	ink,
	mesh,
	metal,
	PI,
	red,
	ring,
	rnd,
	rod,
	sin,
	tube,
	V,
	white,
} from "./parts";
import type { IView, IWorld } from "./spec";

export function boat(world: IWorld, kind?: string, scale = 1) {
	const { scene, small } = world;
	const craft =
		kind === "sail" || kind === "fish" || kind === "tug" || kind === "open"
			? workboat(kind)
			: small && kind !== "large"
				? workboat("open")
				: cruiser();
	scene.add(craft);
	craft.scale.setScalar(scale);
	return craft;
}
export function dock(scene: T.Scene, x: number, z: number, length: number) {
	box(scene, 0x697f83, x, 0.05, z, length, 0.8, 1.1);
	for (let i = 0; i < length * 3; i++)
		box(
			scene,
			i % 2 ? 0xa76642 : 0xc38d5f,
			x - length / 2 + i / 3 + 0.16,
			0.49,
			z,
			0.316,
			0.1,
			1.17,
		);
	for (const side of [-1, 1])
		for (let i = -1; i <= 1; i++) {
			const dx = x + i * (length / 2 - 0.34);
			cyl(scene, ink, dx, 0.68, z + side * 0.36, 0.093, 0.3);
			cyl(scene, gold, dx, 0.84, z + side * 0.36, 0.129, 0.054);
			ring(scene, ink, dx, 0.26, z + side * 0.62, 0.235, 0.09).rotation.x = 0;
		}
}
export function encounter(world: IWorld): IView {
	const {
		scene,
		model: { id, kind, variant },
	} = world;
	const harbour = id === "harbour-entry",
		mob = id === "man-overboard",
		passing = id === "overtaking-zone";
	if (kind === "inspection") return inspection(world);
	const { cx, cz, distance, pitch } = framing(id);
	const a = boat(world, kind, 0.49),
		b = mob ? null : boat(world, variant, variant === "large" ? 0.74 : 0.49);
	const scale = 0.044;
	function approachMarkers() {
		if (harbour) {
			for (const side of [-1, 1]) {
				dock(scene, side * 4.25, -2.42, 5.25);
				box(scene, 0x9a9672, side * 6.37, -0.1, -6, 5.1, 0.8, 6.1);
				cyl(scene, white, side * 1.9, 1, -2.43, 0.17, 1.1);
				cyl(scene, side < 0 ? red : green, side * 1.9, 1.62, -2.43, 0.22, 0.35);
			}
			tube(
				scene,
				flat(white),
				arr(49, (i) => [
					5.28 * cos((i * PI) / 48),
					0.09,
					5.28 * sin((i * PI) / 48) - 2.42,
				]),
				0.024,
			);
		}
		if (passing) {
			const sector = mesh(
				scene,
				new T.CircleGeometry(7.5, 64, (-90 - 67.5) * D, 135 * D),
				flat(0xff9842, 0.42),
				0,
				0.074,
				0,
			);
			sector.rotation.x = -PI / 2;
		}
	}
	approachMarkers();
	const person = group(scene);
	if (mob) {
		person.scale.setScalar(1.48);
		ring(person, flat(gold), 0, 0.1, 0, 0.68, 0.032);
		ball(person, 0xdd9759, 0, 0.37, 0, 0.21);
		ball(person, signalOrange, 0, 0.12, 0, 0.4, 0.46, 0.66);
		rescueMarkers(world, person, a, cx, cz, scale);
	}
	const trail = mob ? group(scene) : null;
	if (b && !harbour) courseMarkers(world, [a, b], scale, cx, cz);
	return {
		distance,
		yaw: 0,
		pitch,
		draw({ boats, lines }) {
			boats?.forEach((pose, i) => {
				const target = i === 0 ? a : (b ?? person);
				target.position.set((pose.x - cx) * scale, 0, (pose.y - cz) * scale);
				target.rotation.y = -pose.heading * D;
			});
			if (trail && !trail.children.length && lines && lines.length > 1)
				tube(
					trail,
					flat(gold),
					lines.map((v) => [(v.x - cx) * scale, 0.1, (v.y - cz) * scale]),
					0.045,
				);
		},
	};
}
const signalOrange = 0xff6419;
function courseMarkers(
	{ scene, model }: IWorld,
	craft: T.Object3D[],
	scale: number,
	cx: number,
	cz: number,
) {
	if (model.wind !== undefined) {
		const wind = group(scene, 5.3, 0.24, -5.22);
		wind.rotation.y = -model.wind * D;
		for (const x of [-0.54, 0, 0.54])
			arrow(wind, flat(0x84f6ff), [x, 0, -1.15], [x, 0, 1.15], 0.079);
	}
	craft.forEach((vessel, i) => {
		const track = model.tracks?.[i];
		arrow(vessel, flat(white), [0, 0.21, -3.9], [0, 0.21, -5.17], 0.092);
		if (!track) return;
		if (track.giveWay) ring(vessel, flat(0xff9827), 0, 0.22, 0, 3.8, 0.106);
		const points = track.points.map((p) =>
			V((p.x - cx) * scale, 0.115, (p.y - cz) * scale),
		);
		const path = new T.CurvePath<T.Vector3>();
		for (const [index, b] of points.slice(1).entries()) {
			const a = points[index];
			if (a) path.add(new T.LineCurve3(a, b));
		}
		const count = Math.ceil(path.getLength() / 0.49);
		for (let k = 0; k < count; k++)
			rod(
				scene,
				flat(white),
				path.getPoint(k / count).toArray(),
				path.getPoint((k + 0.57) / count).toArray(),
				0.049,
			);
	});
}
export function dimensions(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	const width = kind === "sirina",
		draft = kind === "gaz",
		height = kind === "visina";
	boat(world);
	box(scene, flat(0x10a1cc, 0.12), 0, -0.055, 0, 10, 0.03, 10);
	const x = 1.34;
	const vertical = draft || height;
	const pairs = measurement(width, vertical, height, x);
	const mid = V(...pairs[0])
		.lerp(V(...pairs[1]), 0.5)
		.toArray();
	for (const end of pairs) {
		arrow(scene, flat(0xffab35), mid, end, 0.065);
		if (vertical) rod(scene, flat(white), end, [x, end[1], -2.8], 0.014);
		else if (width) rod(scene, flat(white), end, [end[0], 0.69, 1.3], 0.019);
	}
	if (!width && !vertical)
		for (const z of [-3.65, 3.04])
			rod(scene, flat(white), [x, -0.55, z], [x, 1.26, z], 0.016);
	return {
		distance: width ? 9.8 : 11.2,
		yaw: width ? 0 : 90,
		pitch: width ? 22 : 5,
		center: [0, 0.59, width ? 1.13 : 0.12],
		fixed: true,
	};
}
export function anchor(world: IWorld): IView {
	const {
		scene,
		model: { weight = 2, reach = 4, kind },
	} = world;
	const hull = boat(world, undefined, 0.47);
	hull.rotation.y = PI / 2;
	const x = -4.5 + reach;
	hull.position.x = x + 1.71;
	box(scene, flat(0x2cb6da, 0.21), 0, 0, 0, 22, 0.036, 10);
	box(scene, 0x514b44, 0, -weight - 0.19, 0, 22, 0.36, 10);
	for (let i = 0; i < 68; i++)
		ball(
			scene,
			0x7b7264,
			rnd(i) * 16 - 8,
			-weight,
			rnd(i + 120) * 8 - 4,
			0.053 + rnd(i + 87) * 0.12,
			0.47,
		);
	if (kind === "down") {
		const path = new T.CatmullRomCurve3([
			V(x, 0.32, 0),
			V(x - reach * 0.29, -weight * 0.78, 0.02),
			V(x - reach * 0.67, -weight + 0.07, 0),
			V(-4.5, -weight + 0.08, 0),
		]);
		const n = Math.ceil(path.getLength() * 6);
		for (let i = 0; i < n; i++) {
			const v = path.getPointAt(i / n);
			const link = ring(
				scene,
				i % 2 ? flat(gold) : flat(white),
				v.x,
				v.y,
				v.z,
				0.111,
				0.042,
			);
			link.rotation.set(i % 2 ? PI / 2 : 0.51, 0, 0);
		}
		rod(
			scene,
			flat(white),
			[-4.5, -weight + 0.1, 0],
			[-5.29, -weight + 0.02, 0],
			0.069,
		);
		for (const k of [-1, 1])
			rod(
				scene,
				flat(white),
				[-5.29, -weight + 0.02, 0],
				[-4.88, -weight + 0.32, k * 0.21],
				0.12,
				0.013,
			);
	}
	arrow(scene, flat(white), [-5.32, 1, 0], [-3, 1, 0], 0.06);
	return { distance: 14.5, yaw: 0, pitch: 9, center: [0, -weight * 0.33, 0] };
}
export function mooring(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	const side = kind === "side";
	const craft = boat(world);
	craft.rotation.y = side ? PI / 2 : 0;
	dock(scene, 0, side ? 2.45 : 4.15, 12);
	for (const s of [-1, 1]) {
		const x = side ? s * 2.59 : s * 0.87,
			z = side ? 0.94 : 2.79;
		function dockLines() {
			for (const j of [0, 1]) {
				const target = side
					? [j ? -s * 1.23 : s * 4.9, 0.66, 2.1]
					: [s * (j ? 1.87 : 0.85), 0.66, 3.79];
				tube(
					scene,
					flat(ropeColor(side, s, j)),
					[
						[x, 0.85, z],
						[(x + (target[0] ?? 0)) / 2, 0.54, (z + (target[2] ?? 0)) / 2],
						target,
					],
					0.036,
				);
			}
		}
		dockLines();
		function bowLines() {
			if (!side) {
				const buoy = kind === "four-buoy";
				tube(
					scene,
					flat(LINE_COLORS.mooring),
					[
						[s * 0.57, 0.93, -2.65],
						[s * 1.51, 0.33, -3.77],
						[s * 2, 0.09, -4.93],
					],
					0.046,
				);
				if (buoy) ball(scene, red, 2 * s, 0.16, -4.93, 0.36);
				else {
					rod(scene, metal, [s * 2, 0.09, -4.93], [s * 2, 0.09, -5.61], 0.07);
					rod(
						scene,
						metal,
						[s * 2 - 0.32, 0.09, -5.61],
						[s * 2 + 0.32, 0.09, -5.61],
						0.055,
					);
				}
			}
		}
		bowLines();
	}
	return { distance: side ? 12 : 19, yaw: 0, pitch: side ? 47 : 64 };
}

function framing(id: string) {
	switch (id) {
		case "overtaking-zone":
			return { cx: 180, cz: 180, distance: 25, pitch: 62 };
		case "man-overboard":
			return { cx: 160, cz: 205, distance: 22, pitch: 55 };
		case "harbour-entry":
			return { cx: 150, cz: 175, distance: 30, pitch: 66 };
		default:
			return { cx: 150, cz: 150, distance: 23, pitch: 55 };
	}
}
function inspection(world: IWorld): IView {
	const kind = world.model.variant;
	boat(world, kind);
	switch (kind) {
		case "sail":
			return { distance: 14.4, yaw: 121, pitch: 11, center: [0, 3.47, 0] };
		case "fish":
			return { distance: 13.9, yaw: 64, pitch: 20, center: [0, 1.73, 1.55] };
		default:
			return { distance: 19.2, yaw: 111, pitch: 22, center: [0, 1.44, 4.6] };
	}
}

function measurement(
	width: boolean,
	vertical: boolean,
	height: boolean,
	x: number,
): [[number, number, number], [number, number, number]] {
	return width
		? [
				[-1.13, 0.69, 3.98],
				[1.13, 0.69, 3.98],
			]
		: vertical
			? [
					[x, -0.71, 3.72],
					[x, height ? 0.83 : -0.04, 3.72],
				]
			: [
					[x, 0.22, -3.65],
					[x, 0.22, 3.04],
				];
}

function ropeColor(side: boolean, sign: number, j: number) {
	if (!side) return LINE_COLORS.stern;
	if (j) return LINE_COLORS.spring;
	return sign < 0 ? LINE_COLORS.bow : LINE_COLORS.stern;
}
function rescueMarkers(
	{ scene, model: { rescue, kind } }: IWorld,
	person: T.Group,
	craft: T.Object3D,
	cx: number,
	cz: number,
	scale: number,
) {
	if (!rescue) return;
	function point(p: { x: number; y: number }) {
		return V((p.x - cx) * scale, 0.23, (p.y - cz) * scale);
	}
	if (rescue.buoy)
		ring(
			person,
			white,
			kind === "desno" ? 0.59 : -0.59,
			0.12,
			0.31,
			0.27,
			0.078,
		);
	if (rescue.mark) {
		const mark = point(rescue.fall);
		ring(scene, flat(red), mark.x, 0.14, mark.z, 0.51, 0.049);
	}
	if (rescue.lookout) {
		const a = point(rescue.boat),
			b = point(rescue.person);
		for (let i = 0; i < 14; i++)
			rod(
				scene,
				flat(gold),
				a
					.clone()
					.lerp(b, i / 14)
					.toArray(),
				a
					.clone()
					.lerp(b, (i + 0.45) / 14)
					.toArray(),
				0.036,
			);
	}
	if (!rescue.engineStopped)
		for (const d of [-1, 1])
			rod(craft, flat(white), [d * 0.54, 0.2, 3], [d * 0.96, 0.2, 4.67], 0.069);
}
