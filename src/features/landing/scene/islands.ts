import * as T from "three";
import type { ocean } from "@/components/custom/visuals/shared/offshore/ocean";
import { coastRadius, shoal, steps } from "./shoal";
import type { ShoreParts } from "./shore-parts";

const { sin, cos, PI } = Math;
const locations = [
	[-31, -31, 10, 5],
	[-27, -138, 14, 7],
	[-34, 5, 12, 6],
	[-24, -179, 11, 5],
	[52, -111, 10, 5],
	[28, -37, 8, 4],
	[3, -53, 6.6, 3.8],
	[32, -69, 6, 3],
	[-13, -61, 5, 3],
	[-23, -84, 5.5, 2.4],
	[39, -44, 4, 2.7],
	[47, -89, 7, 4],
] as const;

function plant(
	{ rand, part, trees, pine }: ShoreParts,
	x: number,
	y: number,
	z: number,
	i: number,
	a: number,
) {
	const size = 0.49 + rand() * 0.75;
	if (rand() < 0.21) pine(x, y, z, size * 1.35);
	else
		part(
			trees,
			i % 4 ? 0x436442 : 0x5c773d,
			x,
			y - 0.08,
			z,
			0.63 * size,
			0.44 * size,
			0.68 * size,
			a,
		);
}

function rocks(
	{ rand, part, stone }: ShoreParts,
	x: number,
	y: number,
	z: number,
	r: number,
	i: number,
	a: number,
) {
	for (let b = 0; b < 2; b++) {
		const l = (0.021 + rand() * 0.061) * r;
		const color = [0xbcad97, 0xe3cfaa, 0x988b78][(b + i) % 3] ?? 0xbcad97;
		part(
			stone,
			color,
			x + rand() * 0.13,
			y - 0.11,
			z,
			l,
			0.25 + l * 0.35,
			l * 1.65,
			a,
			0.35 * rand(),
		);
	}
}

function terrainColor(u: number, noise: number) {
	if (u > 0.87) return 0xd4c19e;
	if (u > 0.79) return 0x9a9672;
	return noise > 0.06 ? 0x718147 : 0x465f38;
}

function wooded(j: number, i: number) {
	return j > 2 && j < 15 && i % 2 === 0;
}
function connectRing(indices: number[], j: number) {
	for (let i = 0; i < steps; i++) {
		const b = j * steps + i,
			c = j * steps + ((i + 1) % steps);
		indices.push(b - steps, c - steps, b, b, c - steps, c);
	}
}
function terrain(
	parts: ShoreParts,
	x: number,
	z: number,
	r: number,
	h: number,
	phase: number,
) {
	const rings = 18,
		xyz: number[] = [],
		col: number[] = [],
		indices: number[] = [];
	function dress(
		j: number,
		i: number,
		x: number,
		y: number,
		z: number,
		a: number,
	) {
		if (wooded(j, i) && parts.rand() < 0.155) plant(parts, x, y, z, i, a);
		if ([16, 17].includes(j)) rocks(parts, x, y, z, r, i, a);
	}
	const rgb = new T.Color();
	for (let j = 1; j <= rings; j++) connectRing(indices, j);
	for (let j = 0; j <= rings; j++)
		for (let i = 0; i < steps; i++) {
			const u = j / rings,
				a = (2 * PI * i) / steps,
				coast = coastRadius(a, phase);
			const dx = r * u * coast * cos(a),
				dz = r * u * coast * 1.41 * sin(a);
			const noise =
				0.12 * cos(0.7 * dx + phase) * sin(dz * 0.53) +
				0.07 * sin(1.34 * dz + dx) +
				0.035 * cos(2.3 * dx + 1.4 * dz);
			const yy =
				j === rings
					? -0.9
					: h * (1 - u ** 1.67) * (0.87 + noise) + 0.09 * sin(9 * a) * u;
			xyz.push(x + dx, yy, z + dz);
			rgb
				.set(terrainColor(u, noise))
				.multiplyScalar(0.76 + parts.rand() * 0.32);
			col.push(rgb.r, rgb.g, rgb.b);
			dress(j, i, x + dx, yy, z + dz, a);
		}
	const geo = new T.BufferGeometry();
	geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
	geo.setAttribute("color", new T.Float32BufferAttribute(col, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();
	return geo;
}

export function islands(
	world: T.Group,
	parts: ShoreParts,
	uniforms: ReturnType<typeof ocean>["u"],
) {
	const surface = new T.MeshStandardMaterial({
		vertexColors: true,
		side: T.DoubleSide,
	});
	for (const [x, z, r, h] of locations) {
		const phase = parts.rand() * 6.28;
		world.add(shoal(x, z, r, phase, uniforms));
		world.add(new T.Mesh(terrain(parts, x, z, r, h, phase), surface));
	}
}
