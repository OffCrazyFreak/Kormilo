import * as T from "three";
import {
	arr,
	ball,
	box,
	cos,
	cyl,
	gold,
	group,
	ink,
	mat,
	mesh,
	metal,
	min,
	PI,
	red,
	ring,
	rod,
	sin,
	TAU,
	teal,
	tube,
	white,
} from "./parts";

type Hull = "fish" | "tug" | "open" | "sail";
const steel = 0xa9bbc0,
	tar = 0x17232b,
	teak = 0xad683b,
	cream = 0xfff5dd,
	signal = 0xff6023,
	marine = 0x06324b;
const sides = [-1, 1];
function railRun(
	p: T.Object3D,
	path: [number, number, number][],
	h: number,
	thickness = 0.021,
	paint = steel,
) {
	for (const [x, y, z] of path)
		rod(p, paint, [x, y, z], [x, y + h, z], thickness);
	for (const k of [0.48, 1])
		tube(
			p,
			paint,
			path.map(([x, y, z]) => [x, y + h * k, z]),
			k === 1 ? thickness : 0.011,
		);
}
export function rescueRing(p: T.Object3D, x: number, y: number, z: number) {
	const g = group(p, x, y, z);
	g.rotation.z = PI / 2;
	ring(g, signal, 0, 0, 0, 0.179, 0.054);
	for (const a of [0, PI / 2, PI, PI * 1.5])
		box(
			g,
			cream,
			0.18 * cos(a),
			0,
			0.18 * sin(a),
			0.112,
			0.113,
			0.054,
		).rotation.y = -a;
}
function drum(
	p: T.Object3D,
	x: number,
	y: number,
	z: number,
	r: number,
	w: number,
	col: number,
	rope: number,
) {
	for (const side of sides) {
		box(
			p,
			tar,
			x + side * w * 0.48,
			y - r * 0.56,
			z,
			0.066,
			r * 1.45,
			r * 1.46,
		);
		cyl(p, col, x + side * w * 0.44, y, z, r, 0.07).rotation.z = PI / 2;
		cyl(p, steel, x + side * w * 0.54, y, z, r * 0.26, 0.16).rotation.z =
			PI / 2;
	}
	cyl(p, rope, x, y, z, r * 0.75, w * 0.84).rotation.z = PI / 2;
	for (let i = -5; i <= 5; i++)
		cyl(
			p,
			i % 2 ? rope : tar,
			x + w * i * 0.07,
			y,
			z,
			r * 0.76,
			0.015,
			r * 0.76,
			16,
		).rotation.z = PI / 2;
}
function bitt(p: T.Object3D, x: number, y: number, z: number) {
	box(p, tar, x, y + 0.025, z, 0.21, 0.05, 0.33);
	for (const k of [-0.088, 0.088]) {
		cyl(p, tar, x, y + 0.1, z + k, 0.05, 0.16);
		cyl(p, steel, x, y + 0.183, z + k, 0.073, 0.028);
	}
}
const hullStations: Record<Hull, [number, number, number][]> = {
	sail: [
		[-3.72, 0.015, 0.15],
		[-3.25, 0.36, 0.1],
		[-2.5, 0.75, 0.055],
		[-1.65, 1, 0.02],
		[-0.6, 1.14, 0],
		[0.6, 1.18, 0],
		[1.8, 1.13, 0.01],
		[2.94, 0.99, 0.035],
	],
	tug: [
		[-3.42, 0.55, 0.18],
		[-3.28, 0.97, 0.16],
		[-2.87, 1.31, 0.1],
		[-2.15, 1.46, 0.04],
		[-1.1, 1.5, 0],
		[1.69, 1.5, 0],
		[2.53, 1.39, 0],
		[2.94, 1.1, 0],
	],
	fish: [
		[-3.61, 0.08, 0.54],
		[-3.18, 0.78, 0.39],
		[-2.47, 1.12, 0.18],
		[-1.6, 1.26, 0.04],
		[-0.3, 1.31, 0],
		[1.85, 1.26, 0],
		[2.7, 1.14, 0],
		[3, 0.99, 0],
	],
	open: [
		[-3.65, 0.025, 0.18],
		[-3.05, 0.55, 0.12],
		[-2.32, 0.91, 0.08],
		[-1.54, 1.05, 0.03],
		[-0.4, 1.13, 0],
		[1.7, 1.1, 0],
		[3.04, 0.99, 0],
	],
};
export function hullLayer(
	p: T.Object3D,
	ends: number[],
	a: [number, number, number][],
	b: [number, number, number][],
	c: number,
) {
	const geo = new T.BufferGeometry(),
		pts: number[] = [],
		indices: number[] = [];
	// Keep the transom and the bow sharp while smoothing the sides.
	function strip(start: number, end: number) {
		for (let i = start; i <= end; i++) {
			const j = i % a.length;
			const low = a[j],
				high = b[j];
			if (!low || !high) continue;
			const base = pts.length / 3;
			pts.push(...low, ...high);
			if (i > start)
				indices.push(base - 2, base, base + 1, base - 2, base + 1, base - 1);
		}
	}
	let start = 0;
	for (const end of ends) {
		strip(start, end);
		start = end;
	}
	geo.setIndex(indices);
	geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
	geo.computeVertexNormals();
	mesh(p, geo, mat(c, { side: T.DoubleSide }));
}
function boatShell(p: T.Object3D, type: Hull) {
	const sail = type === "sail",
		tug = type === "tug",
		open = type === "open";
	const anchors = hullStations[type];
	const subdivisions = 4;
	const stations = new T.CatmullRomCurve3(
		anchors.map((point) => new T.Vector3(...point)),
	)
		.getPoints((anchors.length - 1) * subdivisions)
		.map((point) => point.toArray());
	const n = stations.length;
	const height = { tug: 0.97, fish: 0.94, open: 0.78, sail: 0.72 }[type];
	const rim = (y: number, w = 1, l = 1, k = 1) =>
		sides.flatMap((side) =>
			stations
				.map(([z, x, b]): [number, number, number] => [
					x * w * side,
					y + b * k,
					z * l,
				])
				.sort((a, b) => side * (a[2] - b[2])),
		);
	const bottom = rim(-0.72, 0.34, 0.78, 0),
		water = rim(-0.045, 0.89, 0.93, 0),
		lip = rim(height),
		edge = rim(height + 0.055, 1.015, 1.003);
	const color = {
		tug: 0xa82d21,
		fish: 0x075692,
		open: 0x038796,
		sail: 0xf8f5e9,
	}[type];
	function paintHull() {
		let prev = bottom;
		for (const [next, c] of [
			[water, 0x8c2922],
			[rim(0.095, 0.92, 0.95, 0.05), sail ? marine : tar],
			[rim(0.16, 0.94, 0.96, 0.08), sail ? teal : cream],
			[rim(height - 0.19, 0.995, 0.99, 0.86), color],
			[rim(height - 0.12, 1, 1, 0.95), sail ? marine : tug ? tar : cream],
			[lip, color],
			[edge, tug ? tar : sail ? teak : ink],
			[rim(height + 0.055, 0.9, 0.95), open ? cream : tug ? gold : white],
			[rim(open ? 0.31 : height - 0.05, 0.89, 0.94, 0), cream],
		] as const) {
			hullLayer(p, [n - 1, n, 2 * n - 1, 2 * n], prev, next, c);
			prev = next;
		}
	}
	paintHull();
	function cap(loop: [number, number, number][], y: number, col: number) {
		const shape = new T.Shape(loop.map(([x, , z]) => new T.Vector2(x, -z)));
		mesh(
			p,
			new T.ShapeGeometry(shape),
			mat(col, { side: T.DoubleSide }),
			0,
			y,
			0,
		).rotation.x = -PI / 2;
	}
	cap(bottom, -0.717, tar);
	cap(
		rim(0, 0.95, 0.965),
		open ? 0.34 : height - 0.025,
		sail || open ? 0xc38c57 : tug ? 0x536869 : 0x567976,
	);
	const railHeight = sail ? 0.4 : 0.46;
	const railColor = sail ? steel : cream;
	function sideRail(sign: number) {
		const path = edge
			.filter((v) => v[0] * sign > 0)
			.filter((_, i) => i % subdivisions === 0)
			.sort((a, b) => a[2] - b[2]);
		if (!open)
			railRun(p, tug ? path.slice(2, 7) : path, railHeight, 0.019, railColor);
		if (tug || type === "fish") {
			tube(
				p,
				tar,
				path.map(([x, y, z]) => [x, y - 0.24, z]),
				tug ? 0.093 : 0.046,
			);
			for (const z of [-2.27, 2.4])
				bitt(p, sign * (tug ? 1.14 : 0.91), height, z);
		}
	}
	if (sail || open)
		for (let i = -4; i <= 4; i++)
			box(
				p,
				0x825934,
				i * 0.183,
				open ? 0.345 : height - 0.02,
				0.5,
				0.012,
				0.008,
				4.52,
			);
	sides.forEach(sideRail);
	return height;
}
function launchBoat(p: T.Object3D) {
	for (const sign of sides) {
		railRun(
			p,
			[
				[sign * 0.025, 1, -3.6],
				[sign * 0.56, 0.95, -3.04],
				[sign * 0.91, 0.91, -2.31],
				[sign * 1.05, 0.86, -1.55],
			],
			0.255,
		);
		box(p, white, sign * 0.91, 0.61, 1.23, 0.18, 0.51, 2.88);
		bitt(p, 0.91 * sign, 0.835, 2.64);
		for (const z of [0.3, 1.48]) {
			rod(
				p,
				steel,
				[sign * 0.84, 0.78, z],
				[sign * 0.84, 2.06, z + 0.17],
				0.033,
			);
		}
		box(p, teak, 0.95 * sign, 0.88, 1.24, 0.15, 0.035, 2.45);
	}
	for (const z of [-1.62, 1.01, 2.27]) {
		box(p, white, 0, 0.575, z, 1.74, 0.44, 0.47);
		box(p, 0xd7b487, 0, 0.82, z, 1.77, 0.102, 0.5);
	}
	box(p, teal, 0, 1.01, 2.49, 1.69, 0.34, 0.14);
	box(p, white, 0.28, 0.91, -0.26, 0.78, 1.07, 0.62);
	box(p, 0x275a70, 0.28, 1.61, -0.51, 0.79, 0.4, 0.06).rotation.x = 0.25;
	const wheel = group(p, 0.28, 1.21, 0.17);
	wheel.rotation.x = 0.27;
	ring(wheel, ink, 0, 0, 0, 0.22, 0.036).rotation.x = 0;
	for (let i = 0; i < 3; i++)
		rod(
			wheel,
			steel,
			[0, 0, 0],
			[0.21 * sin((i * TAU) / 3), 0.21 * cos((i * TAU) / 3), 0],
			0.018,
		);
	for (const side of sides)
		box(
			p,
			steel,
			0.28 + side * 0.395,
			1.58,
			-0.51,
			0.026,
			0.44,
			0.035,
		).rotation.x = 0.25;
	box(p, teal, 0, 2.09, 1.02, 1.86, 0.078, 1.59);
	box(p, cream, 0, 2.05, 1.02, 1.89, 0.025, 1.62);
	box(p, teak, 0, 0.68, 2.978, 0.97, 0.45, 0.172);
	box(p, steel, 0, 0.855, 3.017, 0.88, 0.13, 0.225);
	for (const sign of sides) {
		box(p, tar, sign * 0.204, 0.631, 3.09, 0.098, 0.53, 0.27);
		rod(p, steel, [sign * 0.21, 0.48, 3.075], [sign * 0.21, 0.72, 3.39], 0.051);
		tube(
			p,
			tar,
			[
				[sign * 0.22, 0.74, 2.71],
				[sign * 0.38, 1.02, 2.98],
				[sign * 0.21, 0.94, 3.31],
			],
			0.031,
		);
	}
	box(p, ink, 0, 0.325, 3.32, 0.366, 0.71, 0.325);
	box(p, ink, 0, 0.921, 3.315, 0.574, 0.602, 0.566);
	box(p, steel, 0, 0.834, 3.315, 0.582, 0.066, 0.57);
	box(p, teal, 0, 0.916, 3.315, 0.586, 0.064, 0.572);
	box(p, tar, 0, 1.222, 3.315, 0.49, 0.038, 0.49);
	for (const sign of sides)
		for (let k = 0; k < 4; k++)
			box(
				p,
				steel,
				sign * 0.292,
				1.074,
				3.189 + k * 0.067,
				0.014,
				0.1,
				0.022,
			).rotation.x = 0.29;
	cyl(p, metal, 0, 1.56, -1.46, 0.035, 1.83);
}
function sailPlan(p: T.Object3D) {
	const mast = -0.7;
	rod(p, steel, [0, 0.7, mast], [0, 7.63, mast], 0.071, 0.041);
	rod(p, tar, [0, 1.68, mast], [1.32, 1.84, 2.66], 0.062);
	function cloth(front: boolean) {
		const grid = (u: number, v: number): [number, number, number] => {
			const k = 1 - v,
				bulge = sin(PI * u) * k * (0.47 + 0.18 * sin(PI * v));
			return front
				? [
						k * (0.81 * u + bulge),
						1.05 + v * 5.91 + 0.28 * u * k,
						-3.55 + k * 2.52 * u + 2.81 * v,
					]
				: [
						k * (1.26 * u + bulge) + 0.08 * sin(PI * v) * u,
						1.76 + v * 5.72 + 0.16 * u * k,
						mast + 0.04 + k * 3.23 * u + 0.42 * sin(PI * v) * u,
					];
		};
		for (let j = 0; j < 12; j++) {
			const pos = [];
			for (let i = 0; i < 16; i++) {
				const tl = grid(i / 16, j / 12),
					tr = grid((i + 1) / 16, j / 12),
					bl = grid(i / 16, (j + 1) / 12),
					br = grid((i + 1) / 16, (j + 1) / 12);
				pos.push(...tl, ...tr, ...bl, ...tr, ...br, ...bl);
			}
			const geo = new T.BufferGeometry();
			geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
			geo.computeVertexNormals();
			const color = panelColor(front, j);
			mesh(p, geo, mat(color, { side: T.DoubleSide, roughness: 0.83 }));
		}
		for (const i of [0, 1])
			tube(
				p,
				front ? 0xab5019 : steel,
				arr(13, (j) => grid(i, j / 12)),
				0.015,
			);
		for (const j of [0, 3, 6, 9])
			tube(
				p,
				front ? 0xdc7129 : 0xc2b59b,
				arr(9, (i) => grid(i / 8, j / 12)),
				0.011,
			);
	}
	cloth(true);
	cloth(false);
	for (const sign of sides) {
		rod(p, steel, [0, 4.68, mast], [sign * 0.72, 4.68, -0.58], 0.025);
		tube(
			p,
			steel,
			[
				[sign * 0.98, 0.82, -0.29],
				[sign * 0.72, 4.68, -0.58],
				[0, 7.18, mast],
			],
			0.012,
		);
		rod(p, tar, [0, 7.6, mast], [sign * 0.73, 0.8, 2.86], 0.013);
		box(p, white, sign * 0.72, 0.87, 1.77, 0.36, 0.37, 1.73);
		box(p, teak, sign * 0.72, 1.07, 1.77, 0.32, 0.045, 1.71);
		for (let i = 0; i < 4; i++) {
			const z = -1.24 + i * 0.74;
			ball(
				p,
				marine,
				sign * (1.155 - 0.073 * z * z),
				0.415,
				z,
				0.083,
				0.9,
				2.3,
			);
		}
		cyl(p, tar, sign * 0.82, 1.18, 1.26, 0.081, 0.17);
		rod(p, cream, [1.23, 1.83, 2.45], [sign * 0.7, 0.9, 2.43], 0.017);
	}
	box(p, cream, 0, 0.89, -0.43, 1.58, 0.42, 2.72);
	box(p, marine, 0, 1.12, -0.29, 1.55, 0.21, 2.22);
	box(p, cream, 0, 1.26, -0.32, 1.6, 0.102, 2.32);
	for (let i = -1; i <= 1; i++)
		box(p, cream, 0, 1.116, -0.27 + i * 0.66, 1.57, 0.23, 0.052).rotation.x =
			0.36;
	box(p, teak, 0, 1.31, 0.35, 0.76, 0.062, 0.64);
	box(p, marine, 0, 1.35, 0.35, 0.62, 0.03, 0.5);
	cyl(p, steel, 0, 1, 2.16, 0.06, 0.64);
	ring(p, tar, 0, 1.31, 2.16, 0.31, 0.027).rotation.x = 0.12;
	for (let i = 0; i < 6; i++)
		rod(
			p,
			steel,
			[0, 1.31, 2.16],
			[0.31 * sin((i * PI) / 3), 1.31 + 0.31 * cos((i * PI) / 3), 2.16],
			0.012,
		);
	railRun(
		p,
		[
			[-1, 0.81, 2.94],
			[0, 0.81, 2.94],
			[1, 0.81, 2.94],
		],
		0.4,
	);
	rod(p, steel, [0, 0.94, -3.67], [0, 7.49, -0.7], 0.012);
}

export function wheelhouseLayout(tug: boolean) {
	return tug ? { z: -0.69, w: 1.06, y: 2.45 } : { z: -1.08, w: 0.91, y: 2.09 };
}
function wheelhouse(p: T.Object3D, tug: boolean) {
	const glass = mat(0x154461, { metalness: 0.28, roughness: 0.16 });
	const { z, w, y } = wheelhouseLayout(tug);
	box(p, cream, 0, (y + 0.56) / 2, z, w * 1.77, y - 1.23, 1.98);
	box(p, tar, 0, y - 0.42, z, w * 2.08, 0.115, 1.94);
	box(p, cream, 0, y - 0.34, z, w * 2, 0.17, 1.86);
	box(p, glass, 0, y, z, w * 2, 0.59, 1.77);
	box(p, tug ? red : gold, 0, y + 0.355, z, w * 2.23, 0.14, 2.14);
	box(p, cream, 0, y + 0.44, z, w * 2.18, 0.047, 2.11);
	for (const side of sides) {
		box(p, glass, 0, y, z + 0.92 * side, w * 2, 0.58, 0.103).rotation.x =
			0.17 * side;
		for (let i = -2; i <= 2; i++) {
			box(
				p,
				white,
				i * w * 0.49,
				y,
				z + side * 0.977,
				0.044,
				0.62,
				0.062,
			).rotation.x = 0.17 * side;
			box(p, cream, w * side, y, z + i * 0.44, 0.054, 0.61, 0.05);
		}
		for (let i = -1; i <= 1; i++)
			rod(
				p,
				tar,
				[i * w * 0.47, y + 0.27, z + side * 1.053],
				[i * w * 0.47 + 0.134, y - 0.14, z + side * 0.984],
				0.014,
			);
		const x = side * w * 0.893;
		box(p, steel, x, 1.37, z + 0.53, 0.047, 0.81, 0.49);
		box(p, marine, x * 1.03, 1.54, z + 0.53, 0.03, 0.317, 0.32);
		box(p, tar, x * 1.04, 1.294, z + 0.65, 0.04, 0.039, 0.096);
		rescueRing(p, x * 1.05, 1.35, z - 0.35);
		rod(
			p,
			tar,
			[side * 0.76, y + 0.44, z],
			[side * 0.84, y + 1.41, z - 0.13],
			0.016,
		);
		box(p, tar, w * side, y + 0.52, z - 0.85, 0.165, 0.135, 0.32);
		cyl(p, cream, w * side, y + 0.58, z - 0.82, 0.063, 0.071);
	}
	cyl(p, cream, 0.52, y + 0.591, z - 0.11, 0.202, 0.24, 0.167);
	cyl(p, steel, 0, y + 0.99, z, 0.061, 1.21, 0.035);
	box(p, tar, 0, y + 0.79, z, 0.82, 0.055, 0.101);
	box(p, white, 0, y + 1.17, z, 0.62, 0.096, 0.117);
	for (const side of sides)
		rod(p, steel, [side * 0.43, y + 0.45, z + 0.3], [0, y + 1.05, z], 0.024);
}
function foredeck(p: T.Object3D, tug: boolean) {
	const y = tug ? 0.97 : 0.94,
		z = tug ? -2.41 : -2.69;
	const front = tug ? -1.693 : -2.083;
	for (const sign of sides) {
		const x = sign * (tug ? 0.524 : 0.42);
		box(p, tar, x, y + 0.452, front, 0.57, 0.327, 0.069);
		box(p, 0x235773, x, y + 0.472, front - 0.038, 0.505, 0.237, 0.019);
		rod(
			p,
			cream,
			[x - 0.318, y + 0.195, front - 0.073],
			[x + 0.318, y + 0.195, front - 0.073],
			0.021,
		);
		for (let i = -1; i <= 1; i++)
			box(
				p,
				steel,
				x + i * 0.138,
				y + 0.479,
				front - 0.052,
				0.017,
				0.254,
				0.014,
			);
		const fairlead = sign * (tug ? 0.78 : 0.51);
		tube(
			p,
			tar,
			[
				[x * 0.48, y + 0.36, z],
				[fairlead, y + 0.27, z - 0.14],
				[fairlead * 0.69, y + 0.36, z - 0.42],
			],
			0.034,
		);
		cyl(p, tar, fairlead, y + 0.187, z - 0.14, 0.114, 0.3);
		cyl(p, steel, fairlead, y + 0.34, z - 0.14, 0.146, 0.043);
	}
	drum(p, 0, y + 0.254, z, 0.251, tug ? 1.05 : 0.68, gold, steel);
	if (tug)
		railRun(
			p,
			[
				[-1.28, 1.14, -2.87],
				[-0.93, 1.17, -3.26],
				[0, 1.19, -3.41],
				[0.93, 1.17, -3.26],
				[1.28, 1.14, -2.87],
			],
			0.36,
			0.021,
			gold,
		);
	else {
		for (const sign of sides) {
			const x = sign * 0.738;
			ball(p, tar, x, 1.028, -3.169, 0.126, 0.85, 1.45);
			rod(p, steel, [x, 1.012, -3.206], [x, 0.716, -3.135], 0.04);
			rod(
				p,
				steel,
				[x - 0.13, 0.789, -3.139],
				[x + 0.13, 0.789, -3.139],
				0.042,
			);
		}
	}
}
function trawler(p: T.Object3D) {
	wheelhouse(p, false);
	foredeck(p, false);
	function gantry() {
		for (const side of sides) {
			const x = side * 0.98;
			rod(p, gold, [x, 0.97, 2.39], [x, 3.54, 1.88], 0.083);
			rod(p, gold, [x, 0.97, 0.48], [x, 3.27, 1.92], 0.06);
			rod(p, steel, [x, 3.51, 1.88], [x, 0.96, 2.78], 0.021);
			rod(p, gold, [x, 2.82, 2], [x * 0.45, 3.55, 1.88], 0.048);
			cyl(p, tar, x, 3.34, 1.88, 0.125, 0.129).rotation.z = PI / 2;
			tube(
				p,
				cream,
				[
					[side * 0.49, 1.48, 0.89],
					[x, 3.39, 1.91],
					[side * 1.35, 1.64, 3.21],
					[side * 1.68, 0.125, 4.62],
				],
				0.022,
			);
			for (let i = 0; i < 3; i++) {
				box(
					p,
					i === 1 ? teal : 0x26788b,
					side * 0.73,
					1.04 + i * 0.19,
					1.65,
					0.43,
					0.18,
					0.61,
				);
				box(
					p,
					0x6bb2a8,
					side * 0.73,
					1.125 + i * 0.19,
					1.65,
					0.46,
					0.032,
					0.64,
				);
			}
			for (let i = 0; i < 4; i++)
				ball(
					p,
					i % 2 ? signal : cream,
					side * 1.26,
					0.83,
					0.62 + i * 0.37,
					0.146,
					1.36,
					1,
				);
		}
	}
	gantry();
	rod(p, gold, [-1.09, 3.55, 1.88], [1.09, 3.55, 1.88], 0.088);
	drum(p, 0, 1.36, 0.71, 0.431, 1.54, signal, 0x348e79);
	drum(p, 0, 1.21, 2.49, 0.282, 1.72, steel, teak);
	cyl(p, tar, 0, 3.89, -1.08, 0.022, 1.22);
	for (const side of sides)
		cyl(
			p,
			0x080f13,
			0,
			4.06 + 0.21 * side,
			-1.08,
			side > 0 ? 0.004 : 0.231,
			0.42,
			side > 0 ? 0.231 : 0.004,
		);
	function netting() {
		const net = (u: number, v: number): [number, number, number] => [
			1.68 * (1 - v * 0.92) * u,
			0.08 + 0.048 * cos(4 * u + v * 6),
			4.6 + v * 3.1 + 0.19 * (1 - u * u),
		];
		for (let i = 0; i <= 12; i++)
			tube(
				p,
				0xcb8841,
				arr(6, (j) => net(i / 6 - 1, j / 5)),
				0.014,
				10,
			);
		for (let i = 0; i <= 9; i++)
			tube(
				p,
				0xf5c073,
				arr(9, (j) => net(j / 4 - 1, i / 9)),
				0.013,
				12,
			);
		for (let i = 0; i <= 10; i++)
			ball(p, i % 2 ? white : signal, ...net(i / 5 - 1, 0), 0.09);
	}
	netting();
}
function cargoDeck(p: T.Object3D) {
	const b = group(p, 0, 0, 9.64);
	box(b, 0x9a3726, 0, 0.03, 0, 2.94, 0.37, 5.87);
	box(b, marine, 0, 0.39, 0, 3, 0.57, 5.98);
	box(b, 0xb26231, 0, 0.695, 0, 3.02, 0.054, 6.03);
	box(b, 0x607a77, 0, 0.738, 0, 2.92, 0.06, 5.89);
	for (const side of sides) {
		for (const z of [-2.7, 2.7]) bitt(b, side * 1.24, 0.77, z);
		for (let i = 0; i < 6; i++)
			box(b, tar, 1.51 * side, 0.426, -2.62 + 1.056 * i, 0.087, 0.58, 0.172);
		railRun(
			b,
			[
				[side * 1.43, 0.77, -2.33],
				[side * 1.43, 0.77, -0.74],
				[side * 1.43, 0.77, 0.74],
				[side * 1.43, 0.77, 2.33],
			],
			0.29,
			0.018,
			gold,
		);
		tube(
			p,
			0xfad799,
			[
				[0, 1.22, 2.31],
				[side * 0.65, 0.82, 4.57],
				[side * 1.24, 0.9, 6.94],
			],
			0.04,
		);
	}
	for (let i = 0; i < 3; i++) {
		const z = -1.66 + i * 1.66,
			c = [0x087d82, 0xdb8120, 0xb33e29][i] ?? teal;
		box(b, c, 0, 1.294, z, 2.48, 1.025, 1.51);
		for (const side of sides) {
			function containerSide() {
				for (let j = -7; j <= 7; j++)
					box(b, c, j * 0.149, 1.3, z + side * 0.762, 0.06, 0.94, 0.045);
				for (const y of [0.823, 1.775])
					box(b, c, 0, y, z + side * 0.78, 2.53, 0.08, 0.063);
				for (let j = -2; j <= 2; j++)
					box(
						b,
						j === 0 ? tar : steel,
						side * 1.253,
						1.3,
						z + j * 0.309,
						0.036,
						0.96,
						0.036,
					);
				for (const row of [-1, 1]) {
					box(
						b,
						cream,
						side * 0.741,
						1.3 + row * 0.26,
						z + side * 0.799,
						0.45,
						0.087,
						0.015,
					);
					box(
						b,
						tar,
						side * 0.741,
						1.3 + row * 0.26,
						z + side * 0.811,
						0.36,
						0.025,
						0.014,
					);
				}
				for (const end of sides)
					box(b, cream, side * 1.235, 1.8, z + end * 0.738, 0.091, 0.069, 0.09);
			}
			containerSide();
		}
	}
}
function harbourTug(p: T.Object3D) {
	wheelhouse(p, true);
	foredeck(p, true);
	for (const side of sides) {
		const x = side * 0.929;
		box(p, tar, x, 1.63, 0.65, 0.59, 1.5, 0.57);
		for (let i = 0; i < 5; i++)
			box(
				p,
				steel,
				x + side * 0.3,
				1.29 + i * 0.123,
				0.65,
				0.034,
				0.048,
				0.399,
			);
		cyl(p, tar, x, 2.5, 0.65, 0.252, 0.82);
		cyl(p, red, x, 2.54, 0.65, 0.257, 0.24);
		rod(p, tar, [x, 2.85, 0.65], [x, 3.03, 0.82], 0.224);
		for (let j = 0; j < 5; j++) {
			const z = -1.79 + 0.957 * j;
			ring(p, 0x10181e, side * 1.52, 0.555, z, 0.275, 0.11).rotation.set(
				0,
				PI / 2,
				0,
			);
			for (const k of sides)
				rod(
					p,
					steel,
					[side * 1.51, 0.99, z + k * 0.17],
					[side * 1.562, 0.754, z + k * 0.15],
					0.021,
				);
		}
		railRun(
			p,
			[
				[side * 1.21, 1.96, 0.21],
				[side * 1.21, 1.96, -0.57],
				[side * 1.21, 1.96, -1.66],
			],
			0.28,
			0.018,
		);
		box(p, cream, side * 1.079, 1.937, -0.71, 0.32, 0.067, 1.96);
	}
	for (const y of [0.52, 0.83, 1.12])
		tube(
			p,
			tar,
			[
				[-1.44, y, -2.25],
				[-1.3, y, -2.93],
				[-0.65, y, -3.42],
				[0, y, -3.51],
				[0.65, y, -3.42],
				[1.3, y, -2.93],
				[1.44, y, -2.25],
			],
			0.155,
		);
	drum(p, 0, 1.357, 1.47, 0.378, 1.32, gold, 0x886140);
	for (const side of sides) cyl(p, gold, side * 0.26, 1.17, 2.31, 0.1, 0.49);
	rod(p, tar, [-0.39, 1.4, 2.31], [0.39, 1.4, 2.31], 0.077);
	cargoDeck(p);
}

import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function batchBoat(p: T.Object3D) {
	const batches = new Map<
		string,
		{ paint: T.Material; parts: T.BufferGeometry[] }
	>();
	p.updateMatrixWorld(true);
	p.traverse((o) => {
		if (!(o instanceof T.Mesh)) return;
		const m = o.material,
			g = o.geometry;
		const key = [
			m.type,
			m.map?.uuid,
			m.opacity,
			m.color.getHex(),
			m.metalness,
			m.roughness,
			m.side,
			!!g.index,
			!!g.attributes.uv,
		].join("/");
		if (!batches.has(key)) batches.set(key, { paint: m.clone(), parts: [] });
		batches.get(key)?.parts.push(g.applyMatrix4(o.matrixWorld));
	});
	p.clear();
	for (const { paint, parts } of batches.values())
		mesh(p, mergeGeometries(parts), paint);
	return p;
}
export function workboat(kind: Hull) {
	const p = new T.Group();
	boatShell(p, kind);
	({ open: launchBoat, sail: sailPlan, tug: harbourTug, fish: trawler })[kind](
		p,
	);
	return batchBoat(p);
}

function panelColor(front: boolean, j: number) {
	return front
		? ([0xde521a, 0xff9634, 0xffb64a, 0xffcc67][min(3, Math.floor(j / 3))] ??
				gold)
		: j === 8 || j === 10
			? marine
			: j === 9
				? teal
				: j % 2
					? 0xf9eed4
					: 0xfff9e8;
}
