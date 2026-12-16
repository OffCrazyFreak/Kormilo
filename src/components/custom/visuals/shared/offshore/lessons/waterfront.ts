import * as T from "three";
import { batchBoat } from "../fleet";
import { box, cyl, group, ink, mesh, rnd, rod, white } from "../parts";

export function outcrop(radius: number, seed: number, roughness = 0.16) {
	const rock = new T.SphereGeometry(radius, 16, 10);
	const points = rock.attributes.position;
	if (!points) return rock;
	const v = new T.Vector3();
	for (let i = 0; i < points.count; i++) {
		v.fromBufferAttribute(points, i).normalize();
		const { x, y, z } = v;
		const ridge =
			Math.sin(4 * x + seed + 2 * y) * Math.cos(3 * z - 2 * y) +
			0.4 * Math.sin(7 * z + 5 * x + seed);
		v.multiplyScalar(radius * (1 + roughness * ridge));
		points.setXYZ(i, v.x, v.y, v.z);
	}
	rock.computeVertexNormals();
	return rock;
}
function cottage(parent: T.Group, x: number, z: number, seed: number) {
	const home = group(parent, x, 0, z);
	const walls = [0xffe6bc, 0xf7cb90, 0xe9d5b6, 0xffefd8];
	const plaster = walls[Math.floor(rnd(seed) * 4)] ?? white;
	const roof = rnd(seed + 7) > 0.5 ? 0xbf4f2c : 0x9e3f23;
	const height = rnd(seed + 4) > 0.42 ? 1.13 : 0.77;
	box(home, plaster, 0, height / 2, 0, 0.92, height, 1.05);
	const peak = new T.Shape();
	peak.moveTo(-0.46, 0);
	peak.lineTo(0.46, 0);
	peak.lineTo(0, 0.248);
	mesh(
		home,
		new T.ExtrudeGeometry(peak, { depth: 1.04, bevelEnabled: false }),
		plaster,
		0,
		height,
		-0.52,
	);
	const windows = height > 1 ? [0.272, 0.802] : [0.358];
	for (const side of [-1, 1]) {
		const tile = group(home, side * 0.258, height + 0.132, 0);
		tile.rotation.z = -side * 0.49;
		box(tile, roof, 0, 0, 0, 0.599, 0.055, 1.17);
		for (let j = -5; j <= 5; j++)
			box(tile, 0xe57845, 0, 0.032, j * 0.103, 0.586, 0.014, 0.028);
		for (const y of windows) {
			const dx = side * 0.274;
			box(home, ink, dx, y, 0.532, 0.138, 0.235, 0.026);
			box(home, white, dx, y, 0.555, 0.013, 0.235, 0.023);
			box(home, white, dx, y - 0.134, 0.554, 0.207, 0.03, 0.069);
			for (const k of [-1, 1])
				box(home, 0x236260, dx + k * 0.104, y, 0.54, 0.055, 0.245, 0.023);
			for (const dz of [-0.26, 0.26])
				box(home, 0x255566, side * 0.465, y, dz, 0.026, 0.228, 0.184);
		}
	}
	rod(home, roof, [0, height + 0.28, -0.601], [0, height + 0.28, 0.601], 0.041);
	box(home, 0x644331, 0, 0.224, 0.535, 0.186, 0.448, 0.038);
	box(home, plaster, 0.263, height + 0.265, -0.237, 0.124, 0.43, 0.142);
	box(home, roof, 0.263, height + 0.49, -0.237, 0.163, 0.068, 0.17);
}
export function waterfront(
	scene: T.Object3D,
	x: number,
	z: number,
	floor: number,
	count: number,
	spacing: number,
) {
	const row = group(scene);
	for (let i = 0; i < count; i++) {
		const dx = (i - (count - 1) * 0.5) * spacing + x,
			seed = i + Math.abs(x) * 2 + z * 0.71;
		const house = group(row, dx, floor, z - rnd(seed) * 0.6);
		house.scale.setScalar(spacing * (0.74 + 0.135 * rnd(seed + 5)));
		house.rotation.y = 0.16 * (rnd(seed + 14) - 0.5);
		cottage(house, 0, 0, seed);
		if (i % 3 !== 1) {
			const h = 0.86 + rnd(i) * 0.97;
			const tree = dx + spacing * 0.45;
			cyl(row, 0x624a38, tree, floor + 0.21, z + 0.49, 0.047, 0.45);
			const crown = mesh(
				row,
				outcrop(0.16, i, 0.11),
				i % 2 ? 0x2a5b41 : 0x34593c,
				tree,
				floor + h * 0.53 + 0.13,
				z + 0.49,
			);
			crown.scale.y = h * 2.85;
			crown.rotation.z = (rnd(i + 4) - 0.5) * 0.12;
		}
	}
	batchBoat(row);
}

export function headland(
	scene: T.Object3D,
	x: number,
	z: number,
	span: number,
) {
	const rocks = group(scene);
	for (let i = 0; i < 36; i++) {
		const h = 0.16 + rnd(i + 5) * 0.49;
		const dx = x + (i / 35 - 0.5) * span;
		const rock = mesh(
			rocks,
			outcrop(h, i),
			i % 3 === 0 ? 0xab9f87 : 0xd9cbb4,
			dx,
			0.002,
			z + rnd(i) * 0.37,
		);
		rock.scale.set(1.48, 0.77, 1.2);
		rock.rotation.y = i;
		if (i % 2 === 0)
			mesh(
				rocks,
				outcrop(h * 0.82, i + 9),
				i % 4 ? 0x45623b : 0x75814b,
				dx,
				h * 0.54,
				z - 0.24,
			);
	}
	batchBoat(rocks);
}
export function hillside(scene: T.Object3D, x: number, z: number) {
	const slope = group(scene);
	for (let i = 0; i < 36; i++) {
		const dx = (i % 12) * 0.88 - 4.9,
			dz = Math.floor(i / 12),
			h = 0.65 + rnd(i) * 1.01 + dz * 0.31;
		const hill = mesh(
			slope,
			outcrop(h, i, 0.12),
			[0x718147, 0x899455, 0x58683f][i % 3] ?? 0x768143,
			x + dx,
			h * 0.27,
			z - dz * 0.98,
		);
		hill.scale.set(1.38, 0.68, 0.99);
		hill.rotation.y = i;
		for (let j = 0; j < 3; j++) {
			const offset = dx + (rnd(i * 3 + j) - 0.5) * 0.81;
			const pine = mesh(
				slope,
				outcrop(0.35 + rnd(i + j) * 0.31, i + j),
				j === 1 ? 0x385d3c : 0x527644,
				x + offset,
				h * 0.79,
				z + 0.43 - dz,
			);
			pine.scale.y = 1.28;
		}
	}
	batchBoat(slope);
}
