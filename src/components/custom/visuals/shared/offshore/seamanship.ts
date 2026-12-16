import * as T from "three";
import { ferry } from "../../harbour-entry/ferry";
import { portDetails } from "../../harbour-entry/port-model";
import { LINE_COLORS } from "../../mooring-lines/mooring-data";
import {
	CENTER,
	LANE,
	SECTOR_FROM,
	SECTOR_TO,
} from "../../overtaking-zone/overtaking-geometry";
import { SIGNAL } from "../visual-palette";
import { cruiser } from "./cruiser";
import { workboat } from "./fleet";
import { person as crewMember } from "./lessons/person";
import { outcrop, waterfront } from "./lessons/waterfront";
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

type Craft = Parameters<typeof workboat>[0] | "cruiser";
const hulls = new Map<Craft, T.Object3D>();

function preparedBoat(kind: Craft) {
	let template = hulls.get(kind);
	if (!template) {
		template = kind === "cruiser" ? cruiser() : workboat(kind);
		hulls.set(kind, template);
	}
	// The renderer disposes each scene independently, including simultaneous lesson variants.
	const craft = template.clone();
	craft.traverse((part) => {
		if (!(part instanceof T.Mesh)) return;
		part.geometry = part.geometry.clone();
		part.material = part.material.clone();
	});
	return craft;
}

export function boat(world: IWorld, kind?: string, scale = 1) {
	const { scene, small } = world;
	const craft = preparedBoat(
		kind === "sail" || kind === "fish" || kind === "tug" || kind === "open"
			? kind
			: small && kind !== "large"
				? "open"
				: "cruiser",
	);
	scene.add(craft);
	craft.scale.setScalar(scale);
	return craft;
}
export function dock(scene: T.Object3D, x: number, z: number, length: number) {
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
export function channelBanks(scene: T.Scene) {
	for (const side of [-1, 1]) {
		const village = group(scene, side * 6.28, 0, 0);
		village.rotation.y = (-side * PI) / 2;
		waterfront(village, 0, 0, 0.26, 16, 1.22);
		box(scene, 0x939162, side * 9.7, 0.01, 0, 12, 0.5, 21);
		for (let i = 0; i < 32; i++) {
			const z = -10 + i * 0.65,
				seed = side * (i + 3);
			const rock = mesh(
				scene,
				outcrop(0.48 + rnd(seed) * 0.23, seed),
				i % 2 ? 0xcbbfa6 : 0xdbcdb1,
				side * (3.92 + rnd(seed) * 0.24),
				0.03,
				z,
			);
			rock.scale.y = 0.74;
			const pine = mesh(
				scene,
				outcrop(0.35 + rnd(seed + 9) * 0.31, seed + 3),
				i % 3 ? 0x426944 : 0x658047,
				side * (4.62 + rnd(seed + 4) * 0.36),
				0.54,
				z,
			);
			pine.scale.y = 0.88 + rnd(seed + 7) * 1.3;
			if (i % 2) continue;
			rod(
				scene,
				flat(white),
				[side * 1.41, 0.11, z],
				[side * 1.41, 0.11, z + 0.6],
				0.034,
			);
		}
	}
}
function approachMarkers(scene: T.Scene, harbour: boolean, passing: boolean) {
	if (harbour) {
		for (const side of [-1, 1]) {
			dock(scene, side * 4.25, -2.42, 5.25);
			box(scene, 0x9a9672, side * 11.84, -0.1, -10.97, 16, 0.8, 16);
			portDetails(scene, side);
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
		for (const sign of [-1, 1]) {
			const angle = sign * 67.5 * D;
			rod(
				scene,
				flat(gold),
				[0, 0.13, 0],
				[7.38 * sin(angle), 0.13, 7.38 * cos(angle)],
				0.04,
			);
			for (let j = 1; j <= 6; j++)
				rod(
					scene,
					flat(white),
					[sign * j, 0.15, 0],
					[sign * (j + 0.45), 0.15, 0],
					0.024,
				);
			const arc = arr(16, (i) => [
				sign * 3.2 * cos(i * 1.5 * D),
				0.14,
				3.2 * sin(i * 1.5 * D),
			]);
			tube(scene, flat(white), arc, 0.039);
		}
	}
}
function survivor(
	world: IWorld,
	person: T.Group,
	a: T.Object3D,
	cx: number,
	cz: number,
	scale: number,
) {
	const { scene } = world;

	const floating = crewMember(person, "sea");
	floating.scale.setScalar(0.405);
	floating.rotation.order = "YXZ";
	floating.rotation.y = -PI / 2;
	floating.rotation.z = -0.112;
	floating.position.set(0, -0.076, 0.05);
	for (const [r, opacity] of [
		[0.85, 0.48],
		[1, 0.21],
	] as const) {
		const wake = ring(
			person,
			flat(0xd0ffff, opacity),
			0,
			0.05,
			0.106,
			r,
			0.019,
		);
		wake.scale.x = 0.74;
	}
	for (const x of [-0.4, 0, 0.4])
		arrow(
			scene,
			flat(0x9af9ff),
			[x - 3, 0.13, -2.9],
			[x - 3, 0.13, -1.26],
			0.072,
		);
	rescueMarkers(world, person, a, cx, cz, scale);
}
function vesselPair(world: IWorld) {
	const {
		scene,
		model: { id, kind, variant },
	} = world;
	const harbour = id === "harbour-entry",
		mob = id === "man-overboard",
		passing = id === "overtaking-zone";
	const channel = kind === "channel",
		bearing = kind === "bearing";
	const size = mob ? 0.33 : bearing ? 0.18 : passing ? 0.39 : 0.38;
	const a = boat(world, kind, size),
		b = mob
			? null
			: variant === "large" && (harbour || channel)
				? ferry(scene)
				: boat(world, variant, passing ? 0.46 : size);

	return { a, b, harbour, mob, passing, bearing, channel };
}
function harbourRing(world: IWorld, a: T.Object3D, b: T.Object3D) {
	if (world.model.id !== "harbour-entry") return null;
	return ring(
		world.model.tracks?.[0]?.giveWay ? a : b,
		flat(gold),
		0,
		0.24,
		0,
		3.8,
		0.14,
	);
}
export function encounter(world: IWorld): IView {
	const {
		scene,
		model: { id, kind },
	} = world;
	if (kind === "inspection") return inspection(world);
	const { cx, cz, distance, pitch } = framing(id, kind);
	const close = id === "man-overboard" && world.model.weight === 2;
	const { a, b, harbour, mob, passing, bearing, channel } = vesselPair(world);
	const overhead = bearing || passing;
	const scale = mob ? 0.061 : 0.044;
	if (channel) channelBanks(scene);
	approachMarkers(scene, harbour, passing);
	passingLights(world, scale);
	const person = group(scene);
	if (mob) survivor(world, person, a, cx, cz, scale);
	const trail = mob ? group(scene) : null;
	if (b && !bearing) courseMarkers(world, [a, b], scale, cx, cz);
	const sight = bearing
		? box(scene, flat(gold), 0, 0.22, 0, 0.062, 0.07, 1)
		: null;
	const role = harbourRing(world, a, b ?? a);
	return {
		distance: close ? 8.21 : distance,
		yaw: 0,
		pitch: close ? 37 : pitch,
		center: harbour ? [0, 0, 0.92] : undefined,
		fixed: overhead,
		draw({ boats, lines, value }) {
			boats?.forEach((pose, i) => {
				const target = i === 0 ? a : (b ?? person);
				target.position.set((pose.x - cx) * scale, 0, (pose.y - cz) * scale);
				target.rotation.y = -pose.heading * D;
			});
			if (role) role.visible = Boolean(value);
			if (sight && b) {
				sight.position.lerpVectors(a.position, b.position, 0.5);
				sight.position.y = 0.23;
				sight.scale.z = a.position.distanceTo(b.position);
				sight.rotation.y = Math.atan2(
					b.position.x - a.position.x,
					b.position.z - a.position.z,
				);
			}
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

function passingLights({ scene, model }: IWorld, scale: number) {
	if (model.id !== "overtaking-zone") return;
	for (const [a, b, color] of [
		[0, SECTOR_FROM, SIGNAL.green],
		[SECTOR_FROM, SECTOR_TO, SIGNAL.white],
		[SECTOR_TO, 360, SIGNAL.red],
	] as const) {
		const arc = arr(40, (i) => {
			const theta = (a + ((b - a) * i) / 39) * D;
			return [2.02 * sin(theta), 0.19, -2.02 * cos(theta)];
		});
		tube(scene, flat(color), arc, 0.081);
	}
	if (model.lane) {
		const x = (LANE.x - CENTER) * scale;
		for (
			let z = (LANE.toY - CENTER) * scale;
			z < (LANE.fromY - CENTER) * scale;
			z += 0.61
		)
			rod(scene, flat(white), [x, 0.16, z], [x, 0.16, z + 0.33], 0.042);
	}
}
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
		const large = i === 1 && model.variant === "large";
		if (!large || model.id === "overtaking-zone")
			arrow(
				vessel,
				flat(i === 0 ? 0x5dffff : white),
				[0, 0.21, -3.9],
				[0, 0.21, -5.17],
				0.092,
			);
		else arrow(vessel, flat(white), [0, 0.21, -2.85], [0, 0.21, -3.45], 0.048);
		if (!track) return;
		if (track.giveWay && model.id !== "harbour-entry")
			ring(vessel, flat(0xff9827), 0, 0.22, 0, 3.8, 0.106);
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
	const water = flat(0x10a1cc, 0.21);
	box(scene, water, 0, -0.055, 0, 10, 0.03, 10);
	const grid = new T.GridHelper(40, 40, 0x346071, 0x244456);
	grid.position.y = -1.38;
	scene.add(grid);
	const x = 1.34;
	const vertical = draft || height;
	const pairs = measurement(width, vertical, height, x);
	if (vertical)
		rod(scene, flat(0x55ffff), [x, -0.04, -3.65], [x, -0.04, 3.98], 0.022);
	const weight = draft ? 0.035 : 0.055;
	const mid = V(...pairs[0])
		.lerp(V(...pairs[1]), 0.5)
		.toArray();
	for (const end of pairs) {
		arrow(scene, flat(0xffab35), mid, end, weight);
		if (vertical && (height || end[1] < -0.1))
			rod(scene, flat(white), end, [x, end[1], -2.8], 0.014);
		else if (width) {
			rod(scene, flat(white), end, [end[0], 0.83, -0.25], 0.019);
			rod(
				scene,
				flat(0xffab35),
				[end[0], 0.4, 3.98],
				[end[0], 0.97, 3.98],
				0.03,
			);
		}
	}
	if (!width && !vertical)
		for (const z of [-3.65, 3.04])
			rod(scene, flat(white), [x, -0.55, z], [x, 1.26, z], 0.016);
	return {
		...(width
			? {
					distance: 8.7,
					yaw: 0,
					pitch: 22,
					center: [0, 0.59, 1.13] as [number, number, number],
				}
			: {
					distance: 11.2,
					yaw: 90,
					pitch: 5,
					center: [0, 0.59, 0.12] as [number, number, number],
				}),
		draw({ value = 0.21 }) {
			water.opacity = value;
		},
	};
}
const hullScale = 0.47;
const bowOffset = 3.65 * hullScale;
function seabed(scene: T.Scene, top: boolean) {
	const bed = group(scene);

	const floor = top ? 0x176983 : 0x766246;
	box(bed, floor, 0, -0.22, 0, 24, 0.4, 20);
	for (let i = 0; i < 38; i++) {
		const x = rnd(i) * 20 - 10,
			z = rnd(i + 120) * 15 - 7;
		if (!top && Math.abs(z) < 0.86) continue;
		ball(
			bed,
			i % 3 ? 0x74634f : 0x70816a,
			x,
			0.018,
			z,
			0.08 + rnd(i + 87) * 0.24,
			0.5,
		);
		if (i % 4 === 0)
			for (let k = -1; k <= 1; k++)
				rod(
					bed,
					0x276d53,
					[x, 0, z],
					[x + k * 0.21, 0.48 + rnd(i + k) * 0.28, z + 0.13],
					0.05,
					0.006,
				);
	}
	box(scene, flat(0x2cb6da, top ? 0.35 : 0.19), 0, 0, 0, 24, 0.036, 20);

	return bed;
}
function anchorGear(bed: T.Group, origin: number) {
	const shank = group(bed, origin, 0.25, 0);
	const steel = flat(white);
	const bronze = flat(gold);
	ring(shank, bronze, 0, 0, 0, 0.138, 0.049).rotation.x = 0.74;
	rod(shank, steel, [-0.12, 0, 0], [-1.21, -0.055, 0], 0.081);
	rod(shank, bronze, [-0.33, 0, -0.52], [-0.33, 0, 0.52], 0.058);
	for (const sign of [-1, 1]) {
		const root = [-1.23, -0.055, sign * 0.59];
		const point = [-0.55, 0.36, sign * 0.59];
		rod(shank, steel, [-1.21, -0.055, 0], root, 0.082);
		rod(shank, bronze, root, point, 0.18, 0.012);
	}
}
function swingingHull(
	{ scene, model: { variant } }: IWorld,
	hull: T.Object3D,
	wind: T.Group,
): IView {
	const circle = ring(scene, flat(gold), 0, 0.12, 0, 5.6, 0.044);
	const chain = box(scene, flat(white), 0, 0.17, 0, 0.082, 0.062, 1);
	const shallows = group(scene, 6.1, 0, -4);
	for (let i = 0; i < 6; i++)
		ball(shallows, 0xd7b67a, rnd(i), 0.04, rnd(i + 20), 0.31 + i * 0.09, 0.5);
	const tracks = [-1, 1].map((side) => {
		const x = side * 6.7;
		box(scene, 0x918056, x, 0, -7, 4, 0.63, 2);
		box(scene, white, x, 1, -7, 0.93, 1.52, 0.93);
		cyl(scene, red, x, 2, -7, 0.79, 0.69, 0, 4);
		const line = group(scene, x, 0.24, -7);
		line.visible = variant === "provjeri";
		box(line, flat(0x97ffdf), 0, 0, 0.5, 0.054, 0.03, 1);
		return line;
	});
	return {
		distance: 23,
		pitch: 87,
		yaw: 0,
		draw({ value = 90, track = 0.3 }) {
			const a = value * D;
			wind.rotation.y = PI / 2 - a;
			const length = bowOffset + 3.04 * hullScale;
			const reach = length * track;
			circle.scale.setScalar((reach + length) / 5.6);
			hull.position.set(
				(reach + bowOffset) * sin(a),
				0,
				-(reach + bowOffset) * cos(a),
			);
			hull.rotation.y = PI - a;
			chain.position.set(reach * 0.5 * sin(a), 0.17, -reach * 0.5 * cos(a));
			chain.rotation.y = -a;
			chain.scale.z = reach;
			for (const mark of tracks) {
				const dx = hull.position.x - mark.position.x,
					dz = hull.position.z - mark.position.z;
				mark.rotation.y = Math.atan2(dx, dz);
				mark.scale.z = Math.hypot(dx, dz);
			}
		},
	};
}

export function anchor(world: IWorld): IView {
	const {
		scene,
		model: { kind, variant },
	} = world;
	const top = kind === "top";
	const hull = boat(world, undefined, hullScale);
	const origin = top ? 0 : -4.6;
	const bed = seabed(scene, top);
	if (kind !== "up") anchorGear(bed, origin);
	const wind = group(scene, origin, 1.55, 0);
	arrow(wind, flat(0x9dffff), [-1.3, 0, 0], [1.3, 0, 0], 0.082);

	if (top) {
		wind.position.set(-9, 0.39, 0);
		bed.position.y = -0.32;
		return swingingHull(world, hull, wind);
	}
	hull.rotation.y = PI / 2;
	const links = arr(66, (i) =>
		ring(scene, i % 2 ? flat(gold) : flat(white), 0, 0, 0, 0.107, 0.04),
	);
	const movement = group(scene);
	movement.visible = variant === "prilaz" || variant === "krmom";
	const sign = variant === "prilaz" ? -1 : 1;
	arrow(movement, flat(gold), [-sign, 0, 0], [sign, 0, 0], 0.08);
	return {
		distance: 14.5,
		yaw: 4,
		pitch: 11,
		center: [0, -0.35, 0],
		draw({ value = 2, track = 4 }) {
			bed.position.y = -value;
			hull.position.x = origin + track + bowOffset;
			movement.position.set(hull.position.x, 2.1, 0);
			const start = -value + 0.25;
			const path = new T.CatmullRomCurve3([
				V(origin, start, 0),
				V(origin + track * 0.36, start + 0.04, 0),
				V(origin + track * 0.71, start + value * 0.24, 0),
				V(origin + track, 0.37, 0),
			]);
			const n = Math.min(links.length, Math.ceil(path.getLength() * 6));
			links.forEach((link, i) => {
				link.visible = kind === "down" && i < n;
				if (!link.visible) return;
				const t = i / (n - 1);
				link.position.copy(path.getPointAt(t));
				const d = path.getTangentAt(t);
				link.rotation.set(i % 2 ? PI / 2 : 0, 0, Math.atan2(d.y, d.x), "ZXY");
			});
		},
	};
}
export function mooring(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	const side = kind === "side";
	const craft = boat(world);
	craft.rotation.y = side ? PI / 2 : 0;
	dock(scene, 0, side ? 2.45 : 4.83, 12);
	function tie(x: number, z: number, tx: number, tz: number, color: string) {
		cyl(scene, metal, tx, 0.62, tz, 0.092, 0.2);
		cyl(scene, ink, tx, 0.75, tz, 0.141, 0.064);
		ring(scene, flat(color), tx, 0.66, tz, 0.116, 0.029);
		tube(
			scene,
			flat(color),
			[
				[x, 0.85, z],
				[(x + tx) / 2, 0.54, (z + tz) / 2],
				[tx, 0.66, tz],
			],
			0.069,
		);
	}
	if (side) {
		tie(-2.39, 0.81, -4.76, 2.1, LINE_COLORS.bow);
		tie(2.6, 0.94, 4.76, 2.1, LINE_COLORS.stern);
		tie(0, 1.1, -1.89, 2.1, LINE_COLORS.spring);
	} else {
		for (const sign of [-1, 1]) {
			const neighbour = craft.clone();
			neighbour.position.x = sign * 3.86;
			neighbour.scale.multiplyScalar(0.83);
			neighbour.position.z = 0.61;
			scene.add(neighbour);
			tie(0.87 * sign, 2.79, 2.1 * sign, 4.51, LINE_COLORS.stern);
		}
		bowAttachment(scene, kind === "four-buoy");
	}
	return { distance: side ? 12 : 18.8, yaw: 180, pitch: side ? 55 : 71 };
}
function bowAttachment(scene: T.Scene, buoy: boolean) {
	tube(
		scene,
		flat(LINE_COLORS.mooring),
		[
			[0, 1.04, -3.23],
			[0, 0.49, -4.21],
			[0, buoy ? 0.54 : 0.17, -4.93],
		],
		0.061,
	);
	if (buoy) {
		ball(scene, red, 0, 0.16, -4.93, 0.36);
		ring(scene, white, 0, 0.24, -4.93, 0.35, 0.042);
		ring(scene, metal, 0, 0.54, -4.93, 0.082, 0.021).rotation.x = 0;
	} else {
		ring(scene, metal, 0, 0.17, -4.93, 0.11, 0.034);
		rod(scene, metal, [0, 0.17, -5.04], [0, 0.17, -5.75], 0.071);
		for (const side of [-1, 1])
			tube(
				scene,
				metal,
				[
					[0, 0.17, -5.75],
					[side * 0.34, 0.17, -5.67],
					[side * 0.48, 0.17, -5.39],
				],
				0.064,
			);
	}
}
function framing(id: string, kind?: string) {
	if (kind === "bearing")
		return { cx: 150, cz: 150, distance: 21.7, pitch: 89.95 };
	switch (id) {
		case "overtaking-zone":
			return { cx: 180, cz: 180, distance: 26.5, pitch: 89.95 };
		case "man-overboard":
			return { cx: 160, cz: 205, distance: 17.5, pitch: 56 };
		case "harbour-entry":
			return { cx: 150, cz: 175, distance: 25.8, pitch: 60 };
		default:
			return { cx: 150, cz: 150, distance: 21.7, pitch: 55 };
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
			kind === "desno" ? 1.05 : -1.05,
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
