import * as T from "three";
import { batchBoat, rescueRing } from "./fleet";
import {
	ball,
	box,
	cos,
	cyl,
	ink,
	mat,
	max,
	mesh,
	PI,
	ring,
	rod,
	teal,
	tube,
	white,
} from "./parts";
export function cruiser() {
	const p = new T.Group(),
		glass = mat(0x134056, { roughness: 0.075, metalness: 0.48 }),
		wood = 0xb97844,
		rail = mat(0xc8d7dc, { metalness: 0.38, roughness: 0.24 });
	const profile: [number, number][] = [
		[0, -3.65],
		[0.46, -3.06],
		[0.82, -2.36],
		[1.04, -1.34],
		[1.13, -0.25],
		[1.12, 1.56],
		[0.99, 3.04],
		[-0.99, 3.04],
		[-1.12, 1.56],
		[-1.13, -0.25],
		[-1.04, -1.34],
		[-0.82, -2.36],
		[-0.46, -3.06],
	];
	function edge(y: number, w: number, l: number, bow: number) {
		return profile.map(([x, z]): [number, number, number] => [
			x * w,
			y + bow * max(0, -z - 1.6),
			z * l,
		]);
	}
	function layer(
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
		strip(0, 6);
		strip(6, 7);
		strip(7, 13);
		geo.setIndex(indices);
		geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
		geo.computeVertexNormals();
		mesh(p, geo, mat(c, { side: T.DoubleSide }));
	}
	const keel = edge(-0.71, 0.24, 0.71, 0),
		wl = edge(-0.04, 0.89, 0.92, 0.012),
		chine = edge(0.4, 0.99, 0.97, 0.06),
		top = edge(0.78, 1, 1, 0.13);
	layer(keel, wl, 0xab362b);
	layer(wl, chine, 0x09365e);
	layer(chine, top, 0xf5ebd6);
	const rim = edge(0.83, 1.02, 1.01, 0.13);
	layer(top, rim, 0x152d42);
	const deck = new T.Shape(rim.map(([x, , z]) => new T.Vector2(x, -z)));
	const surface = mesh(
		p,
		new T.ExtrudeGeometry(deck, { depth: 0.045, bevelEnabled: false }),
		wood,
		0,
		0.81,
		0,
	);
	const vertices = surface.geometry.getAttribute("position");
	for (let i = 0; i < vertices.count; i++)
		vertices.setZ(
			i,
			vertices.getZ(i) + 0.13 * max(0, vertices.getY(i) / 1.01 - 1.6),
		);
	surface.geometry.computeVertexNormals();
	surface.rotation.x = -PI / 2;
	for (const sign of [-1, 1]) {
		const side = top.filter(([x]) => sign * x >= 0).sort((a, b) => a[2] - b[2]);
		const rails = side.map(([x, y, z]) => [x, y + 0.37, z]);
		tube(p, rail, rails, 0.022);
		for (const [x, y, z] of side)
			rod(p, rail, [x, y, z], [x, y + 0.37, z], 0.017);
		for (let i = 0; i < 5; i++) {
			const z = -1.24 + i * 0.67;
			ball(p, glass, sign * (1.055 + 0.053 * cos(z)), 0.602, z, 0.1, 0.9, 1.85);
		}
		box(p, white, sign * 0.91, 1.03, 1.95, 0.18, 0.39, 1.89);
		for (let i = 0; i < 4; i++) {
			const post = box(
				p,
				white,
				sign * 0.806,
				1.65,
				-0.95 + i * 0.66,
				0.075,
				0.68,
				0.069,
			);
			post.rotation.x = i === 0 ? 0.34 : 0;
		}
		rod(p, rail, [sign * 0.81, 1.1, 2.38], [sign * 0.81, 2.02, 1.47], 0.035);
		box(p, 0xf0cd91, sign * 0.54, 1.02, -1.88, 0.8, 0.15, 0.86);
	}
	box(p, white, 0, 1.05, -0.18, 1.85, 0.49, 2.86);
	box(p, glass, 0, 1.61, 0.05, 1.61, 0.64, 2.02);
	box(p, glass, 0, 1.63, -1.02, 1.6, 0.64, 0.14).rotation.x = 0.34;
	box(p, white, 0, 1.986, 0.15, 1.95, 0.145, 2.78);
	box(p, ink, 0, 2.07, 0.23, 1.46, 0.045, 1.43);
	box(p, teal, 0, 1.05, 2.52, 1.61, 0.37, 0.45);
	box(p, white, 0, 1.31, 2.74, 1.65, 0.42, 0.18);
	box(p, wood, 0, 0.5, 3.16, 1.92, 0.1, 0.39);
	for (let i = 0; i < 9; i++)
		box(p, 0x784c35, i * 0.19 - 0.76, 0.866, 1.96, 0.012, 0.014, 1.81);
	cyl(p, rail, 0, 2.55, -0.24, 0.052, 1.05, 0.029);
	cyl(p, white, 0, 2.26, 0.62, 0.235, 0.29, 0.19);
	box(p, white, 0, 2.66, -0.24, 0.82, 0.055, 0.06);
	rod(p, ink, [0.34, 2.66, -0.24], [0.34, 3.24, -0.24], 0.014);
	for (const sign of [-1, 1])
		cyl(p, ink, sign * 0.95, 2.09, -0.87, 0.074, 0.115);

	deckFittings(p, rail);
	return batchBoat(p);
}
function deckFittings(p: T.Group, rail: T.Material) {
	for (const sign of [-1, 1]) {
		for (const z of [-1.23, 1.48, 2.77]) {
			const x = sign * (z > 2 ? 0.925 : 0.98);
			box(p, rail, x, 0.89, z, 0.074, 0.04, 0.18);
			rod(p, rail, [x, 0.94, z - 0.13], [x, 0.94, z + 0.13], 0.023);
		}
		for (let i = 0; i < 5; i++) {
			const z = -1.24 + i * 0.67;
			const rim = ring(
				p,
				rail,
				sign * (1.09 + 0.053 * cos(z)),
				0.602,
				z,
				0.104,
				0.012,
			);
			rim.rotation.set(0, PI / 2, 0);
			rim.scale.set(1.7, 0.87, 1);
		}
		for (let i = 0; i < 9; i++)
			box(
				p,
				0x345069,
				sign * 0.366,
				2.097,
				0.23 + (i - 4) * 0.154,
				0.701,
				0.012,
				0.14,
			);
		for (let i = 0; i < 2; i++)
			box(
				p,
				0x13777d,
				sign * 0.39,
				1.258,
				2.43 + i * 0.135,
				0.738,
				0.067,
				0.117,
			);
		rod(p, rail, [sign * 0.77, 1.49, 2.82], [sign * 0.77, 0.58, 3.2], 0.023);
	}
	swimPlatform(p, rail);
}
function swimPlatform(p: T.Group, rail: T.Material) {
	for (let j = 0; j < 4; j++)
		box(p, 0x6a483d, 0, 0.554, 3.02 + j * 0.084, 1.89, 0.008, 0.01);
	for (let i = 0; i < 2; i++)
		rod(
			p,
			rail,
			[0.32 + i * 0.34, 0.57, 3.26],
			[0.32 + i * 0.34, 0.12, 3.29],
			0.018,
		);
	for (let i = 0; i < 3; i++)
		rod(
			p,
			rail,
			[0.32, 0.18 + i * 0.15, 3.29],
			[0.66, 0.18 + i * 0.15, 3.29],
			0.018,
		);
	rescueRing(p, -0.47, 1.27, 2.87);
}
