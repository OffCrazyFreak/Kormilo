import * as T from "three";
import { LAMP_COLORS } from "../light/light-colors";
import {
	arr,
	ball,
	box,
	cos,
	cyl,
	D,
	flat,
	group,
	ink,
	mat,
	mesh,
	metal,
	PI,
	red,
	ring,
	rnd,
	rod,
	sin,
	TAU,
	white,
} from "./parts";
import { boat } from "./seamanship";
import type { IView, IWorld } from "./spec";

function glow(parent: T.Object3D, x: number, y: number, z: number, r: number) {
	const bulb = group(parent, x, y, z);
	const lens = flat(white);
	lens.depthTest = false;
	const lamp = ball(bulb, lens, 0, 0, 0, r);
	lamp.renderOrder = 10;
	const layers = [lens];
	for (let i = 1; i <= 5; i++) {
		const halo = flat(white, 0.14 / i);
		halo.depthTest = false;
		halo.blending = T.AdditiveBlending;
		ball(bulb, halo, 0, 0, 0, r * (1 + 0.54 * i)).renderOrder = 10 + i;
		layers.push(halo);
	}
	return {
		bulb,
		light(color: string, on: boolean) {
			bulb.visible = on;
			for (const m of layers) m.color.set(color);
		},
	};
}
function reflect(
	ocean: IWorld["ocean"],
	index: number,
	lamp: T.Group,
	color: string,
	power: number,
) {
	const target = ocean?.lights.value[index];
	const tint = ocean?.colors.value[index];
	if (!target || !tint) return;
	target.w = lamp.visible ? power : 0;
	if (!lamp.visible) return;
	const { x, y, z } = lamp.getWorldPosition(new T.Vector3());
	target.set(x, y, z, power);
	tint.fromArray(new T.Color(color).toArray());
}

function shape(parent: T.Object3D, kind: string, y: number, color: string) {
	const dark = mat(color);
	const cone = (up: boolean, h: number) =>
		cyl(parent, dark, 0, h, 0, up ? 0.34 : 0.001, 0.57, up ? 0.001 : 0.34);
	switch (kind) {
		case "cylinder":
		case "can":
			cyl(parent, dark, 0, y, 0, 0.31, 0.52);
			break;
		case "ball":
		case "sphere":
			ball(parent, dark, 0, y, 0, 0.3);
			break;
		case "two-spheres":
			for (const k of [-1, 1]) ball(parent, dark, 0, y + 0.34 * k, 0, 0.26);
			break;
		case "cone-down":
		case "cone-up":
			cone(kind === "cone-up", y);
			break;
		case "x":
		case "cross":
			for (const k of [0, 1])
				box(parent, dark, 0, y, 0, 0.138, 1, 0.144).rotation.z =
					(PI * k) / 2 + (kind === "x" ? PI / 4 : 0);
			break;
		default:
			cone(
				["cones-up", "cones-base-to-base", "diamond"].includes(kind),
				y + 0.32,
			);
			cone(
				["cones-up", "cones-point-to-point", "hourglass"].includes(kind),
				y - 0.32,
			);
	}
}
export function markScene({ scene: world, model, ocean }: IWorld): IView {
	const scene = group(world);
	const sky = world.children.find((o) => o instanceof T.HemisphereLight);
	const sun = world.children.find((o) => o instanceof T.DirectionalLight);

	const mark = model.mark;
	if (!mark) throw Error("mark");
	const { paint, topmark, shape: body } = mark;
	const height = body === "pillar" ? 1.94 : 1.55;
	const radius = (v: number) =>
		body === "cone" ? 0.85 - v * 0.58 : body === "can" ? 0.78 : 0.51 - 0.23 * v;
	function buoyBody() {
		const stripes = paint.kind === "stripes",
			n = paint.colors.length * (stripes ? 5 : 1);
		for (let i = 0; i < n; i++) {
			const a = stripes ? 0 : i / n,
				b = stripes ? 1 : (i + 1) / n;
			mesh(
				scene,
				new T.CylinderGeometry(
					radius(b),
					radius(a),
					height * (b - a),
					stripes ? 12 : 48,
					1,
					false,
					(i * TAU) / n,
					stripes ? TAU / n : TAU,
				),
				paint.colors[stripes ? i % paint.colors.length : n - 1 - i] ?? white,
				0,
				0.22 + (height * (a + b)) / 2,
				0,
			);
		}
	}
	buoyBody();
	cyl(scene, paint.colors.at(-1) ?? ink, 0, 0.064, 0, 0.922, 0.37);
	ring(scene, ink, 0, 0.13, 0, 0.91, 0.047);
	cyl(scene, metal, 0, height + 0.91, 0, 0.046, 1.43);
	for (const k of [-1, 1])
		rod(
			scene,
			metal,
			[k * 0.23, height + 0.22, 0],
			[k * 0.114, height + 0.61, 0],
			0.023,
		);
	cyl(scene, ink, 0, height + 0.54, 0, 0.21, 0.076);
	cyl(scene, metal, 0, height + 0.72, 0, 0.12, 0.26);
	shape(scene, topmark, height + 1.53, mark.topmarkColor);
	const lamp = glow(scene, 0, height + 0.74, 0, 0.119);
	for (let i = 0; i < 12; i++) {
		const a = (i * TAU) / 12;
		cyl(
			scene,
			metal,
			0.87 * cos(a),
			0.26,
			0.87 * sin(a),
			0.034,
			0.046,
			0.032,
			6,
		);
	}
	ring(scene, ink, 0, height + 0.9, 0, 0.16, 0.022);
	ring(scene, metal, 0, height + 0.6, 0, 0.15, 0.014);
	for (const k of [-1, 1])
		rod(
			scene,
			ink,
			[k * 0.15, height + 0.6, 0],
			[k * 0.15, height + 0.9, 0],
			0.014,
		);

	return {
		distance: 7.95,
		yaw: 12,
		pitch: 7,
		center: [0, 1.99, 0],
		draw({ lit, color = "#fff", daylight = 1 }, t) {
			if (ocean) ocean.night.value = 1 - daylight;
			if (sky) sky.intensity = 0.64 + daylight * 1.11;
			if (sun) sun.intensity = 0.6 + daylight * 1.95;
			scene.position.y = 0.031 * sin(-1.63 * t);
			scene.rotation.z = 0.034 * sin(1.17 * t);
			lamp.light(color, !!lit);
			reflect(ocean, 0, lamp.bulb, color, 3);
		},
	};
}
export function day(world: IWorld): IView {
	const {
		model: { shapes = [] },
	} = world;
	const hull = boat(world, "large", 0.68);
	const mast = group(hull, 0, 0, -1.62);
	mast.scale.setScalar(1 / 0.68);
	cyl(mast, metal, 0, 3.03, 0, 0.051, 5.02, 0.029);
	box(mast, steel, 0, 5.44, 0, 2.25, 0.056, 0.075);
	for (const d of [-1, 1]) {
		rod(mast, steel, [0, 4.76, 0], [d * 0.96, 5.44, 0], 0.022);
		rod(mast, metal, [0, 4.26, 0], [d * 0.62, 0.58, 0.67], 0.012);
		cyl(mast, ink, d * 1.04, 5.44, 0, 0.071, 0.085);
	}
	cyl(mast, white, 0, 5.58, 0, 0.064, 0.13);
	rod(mast, ink, [1.04, 5.44, 0], [1.04, 1.49, 0], 0.011);
	rod(mast, ink, [1.04, 1.49, 0], [0.5, 0.71, 0], 0.011);
	const p = group(mast, 1.04, 0, 0);
	shapes.forEach((s, i) => {
		const y = 4.61 - i * 1.19;
		const piece = group(p, 0, y, 0);
		if (s === "hourglass" || s === "diamond") piece.scale.set(1, 0.74, 1);
		shape(piece, s, 0, "#06080b");
	});
	return { distance: 9.78, yaw: 25, pitch: 4, center: [0, 2.78, -0.44] };
}
const steel = 0x9aa8b3;
export function lookout(world: IWorld): IView {
	const {
		scene,
		model: { kind = "" },
	} = world;
	const vessel = nightVessel(kind);
	const sail = vessel === "sail";
	const craft = boat(world, vessel);
	const cabin = kind === "power-12-50m";
	const open = vessel === "open";
	if (cabin) rod(craft, metal, [0, 2.54, -0.24], [0, 3.02, -0.24], 0.032);
	const lamps = arr(6, () =>
		glow(scene, 0, 0, 0, vessel === "tug" ? 0.175 : 0.113),
	);
	let tilt = 12;

	return {
		distance: vessel === "tug" ? 27 : sail ? 15.5 : 11.42,
		center: [0, sail ? 3.2 : cabin || open ? 1.32 : 2, 0],
		yaw: 180,
		pitch: 12,
		elevation: () => tilt,
		fixed: true,
		draw({ lightSet = [], value = 0, elevation = 12 }) {
			tilt = elevation;
			craft.rotation.y = value * D;
			if (vessel === "tug")
				craft.position.set(0, 0, -4.6).applyQuaternion(craft.quaternion);
			lamps.forEach(({ bulb, light }, i) => {
				const spec = lightSet[i];
				if (!spec) {
					bulb.visible = false;
					reflect(world.ocean, i, bulb, "#fff", 0);
					return;
				}
				const side = spec.kind.startsWith("side");
				const point = bulb.position;
				if (open)
					point.set(
						side ? Math.sign(spec.across) * 0.96 : 0,
						side ? 0.97 : 2.52,
						-1.46,
					);
				else if (cabin && side)
					point.set(Math.sign(spec.across) * 0.95, 2.17, -0.87);
				else if (cabin && spec.kind === "masthead") point.set(0, 3.02, -0.24);
				else
					point.set(
						side ? Math.sign(spec.across) * 1.12 : spec.across * 2,
						side ? 1.14 : spec.height * 5.7,
						-spec.along * 3.23,
					);
				point.applyQuaternion(craft.quaternion).add(craft.position);
				light(LAMP_COLORS[spec.color], true);
				reflect(world.ocean, i, bulb, LAMP_COLORS[spec.color], 3);
			});
		},
	};
}
export function beacon({ scene, ocean }: IWorld): IView {
	cyl(scene, 0x897666, 0, 0.03, 0, 4.23, 1.55, 3.04, 13);
	for (let i = 0; i < 32; i++) {
		const a = (TAU * i) / 32;
		mesh(
			scene,
			new T.DodecahedronGeometry(0.27 + rnd(i) * 0.56),
			i % 2 ? 0xa89477 : 0x9e8369,
			3.52 * cos(a),
			0.25,
			3.52 * sin(a),
		);
	}
	for (const [y, h, r, top, color] of [
		[1, 0.63, 1.65, 1.49, ink],
		[2.25, 2, 1.45, 1.31, white],
		[3.75, 1, 1.31, 1.19, red],
		[5, 1.5, 1.19, 1, white],
		[5.91, 0.37, 1.48, 1.48, ink],
		[6.71, 1.23, 0.84, 0.84, 0x27546d],
		[7.54, 0.56, 1, 0, red],
	] as const)
		cyl(scene, color, 0, y, 0, r, h, top);
	for (let j = 0; j < 16; j++) {
		const a = (j * TAU) / 16;
		for (const r of [0.84, 1.39])
			cyl(
				scene,
				metal,
				r * cos(a),
				6.49,
				r * sin(a),
				0.027,
				r > 1 ? 0.79 : 1.4,
			);
	}
	for (const y of [6.45, 6.84]) ring(scene, metal, 0, y, 0, 1.39);
	for (const j of [0, 1, 2, 3]) {
		const wall = group(scene);
		wall.rotation.y = (j * PI) / 2;
		box(wall, ink, 0, 2, 1.38, 0.47, 1.19, 0.1);
		box(wall, ink, 0, 5, 1.116, 0.37, 0.57, 0.103);
	}
	const lamp = glow(scene, 0, 6.88, 0, 0.43);
	const cone = flat(white, 0.11);
	const beams = group(scene);
	cone.blending = T.AdditiveBlending;

	for (const k of [-1, 1])
		rod(beams, cone, [0, 6.85, 0], [k * 16, 6.85, 0], 0.24, 2.18, 26);
	return {
		distance: 15.42,
		yaw: 18,
		pitch: 10,
		center: [0, 3.7, 0],
		draw({ lit, color = "#fff" }, t) {
			beams.rotation.y = sin(t * 0.72) * 0.43;

			lamp.light(color, !!lit);
			reflect(ocean, 0, lamp.bulb, color, 4);
			cone.color.set(color);
			cone.visible = !!lit;
		},
	};
}

function nightVessel(kind: string) {
	if (kind.includes("sailing")) return "sail";
	if (kind === "fishing" || kind === "trawler") return "fish";
	if (kind === "towing") return "tug";
	if (kind.includes("under-") || kind === "rowing") return "open";
	return "large";
}
