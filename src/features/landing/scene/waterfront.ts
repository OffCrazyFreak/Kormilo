import type { ShoreParts } from "./shore-parts";

function balcony(
	{ part, block, trees }: ShoreParts,
	x: number,
	h: number,
	z: number,
) {
	part(block, 0xf6e6c6, x + 1.79, h - 0.78, z, 0.72, 0.091, 2.4);
	for (let j = 0; j <= 12; j++)
		part(
			block,
			0x263e43,
			x + 2.12,
			h - 0.54,
			z - 1.13 + j * 0.188,
			0.022,
			0.49,
			0.022,
		);
	part(block, 0x263e43, x + 2.12, h - 0.29, z, 0.036, 0.034, 2.36);
	for (const j of [-0.85, 0.85]) {
		part(block, 0x9b472a, x + 2.02, h - 0.67, z + j, 0.16, 0.17, 0.48);
		part(trees, 0x47722d, x + 2.03, h - 0.56, z + j, 0.16, 0.13, 0.29);
		for (let n = 0; n < 5; n++)
			part(
				trees,
				0xce4346,
				x + 2.18,
				h - 0.59 + Math.sin(n) * 0.06,
				z + j + (n - 2) * 0.08,
				0.063,
				0.06,
				0.062,
			);
	}
}

const quay = -17;
function quayWall({ part, block }: ShoreParts) {
	part(block, 0xada18d, quay - 3, 0.05, 0, 9, 0.96, 49);
	for (let i = 0; i < 62; i++) {
		const z = i * 0.78 - 23.8;
		part(
			block,
			i % 2 ? 0xd3c6b1 : 0xeadabd,
			quay + 1.49,
			0.24,
			z,
			0.46,
			0.56,
			0.77,
		);
		part(block, 0xf2e5cb, quay + 1.49, 0.56, z, 0.57, 0.11, 0.778);
		if (i % 6 === 0)
			part(block, 0x253b40, quay + 1.43, 0.74, z, 0.14, 0.29, 0.2);
	}
}
export function waterfront(parts: ShoreParts) {
	const { part, trees, pine, rand } = parts;
	quayWall(parts);
	for (let i = 0; i < 15; i++) {
		const z = 21 - i * 3.1,
			x = quay - 1.6 - rand() * 0.52,
			h = 3.35 + rand() * 0.82;
		if (i % 4 === 0) {
			pine(quay - 0.96, 0.52, z, 3.1);
			for (const j of [-1, 1])
				part(trees, 0x244938, quay - 2.27, 1.97, z + j * 0.93, 0.37, 1.57, 0.4);
			continue;
		}
		house(parts, x, h, z, i);
	}
}
function house(parts: ShoreParts, x: number, h: number, z: number, i: number) {
	const { part, block, pine } = parts;
	part(
		block,
		[0xffedcd, 0xe5bd8d, 0xf6d8b8, 0xf6e6c8, 0xeecfb5][i % 5] ?? 0xffedcd,
		x,
		0.52 + h / 2,
		z,
		2.84,
		h,
		3.06,
	);
	part(block, 0xffefd7, x, h + 0.52, z, 3.02, 0.16, 3.18);
	roof(parts, x, h, z);
	facade(parts, x, h, z, i);
	if (i % 3 === 0) {
		balcony(parts, x, h, z);
		pine(quay + 0.78, 0.54, z + 1.29, 2.33);
	}
}

function roof({ part, block }: ShoreParts, x: number, h: number, z: number) {
	for (const sign of [-1, 1]) {
		part(
			block,
			0xb95638,
			x + 0.75 * sign,
			h + 0.91,
			z,
			1.73,
			0.14,
			3.23,
			0,
			0,
			-sign * 0.4,
		);
		for (let j = 0; j < 21; j++)
			part(
				block,
				j % 3 ? 0xb45035 : 0xc96a46,
				x + sign * 0.75,
				h + 0.99,
				z - 1.52 + j * 0.152,
				1.72,
				0.05,
				0.04,
				0,
				0,
				-sign * 0.4,
			);
	}
	part(block, 0xeed6b0, x + 0.46, h + 1.39, z + 0.85, 0.31, 0.89, 0.34);
	part(block, 0xa54b30, x + 0.46, h + 1.83, z + 0.85, 0.4, 0.12, 0.43);
}
function facade(
	{ part, block }: ShoreParts,
	x: number,
	h: number,
	z: number,
	i: number,
) {
	for (const j of [-0.97, 0, 0.97]) {
		const y = h - 0.23;
		part(block, 0xfff0ce, x + 1.43, y, z + j, 0.09, 0.92, 0.52);
		part(block, 0x16353f, x + 1.49, y, z + j, 0.07, 0.81, 0.41);
		part(block, 0xe4d9b8, x + 1.54, y, z + j, 0.04, 0.81, 0.034);
		part(block, 0xf1dfbc, x + 1.54, y - 0.45, z + j, 0.21, 0.08, 0.67);
		for (const d of [-0.34, 0.34])
			part(
				block,
				i % 2 ? 0x366257 : 0x315062,
				x + 1.49,
				y,
				z + j + d,
				0.09,
				0.82,
				0.18,
			);
		part(block, 0x594230, x + 1.44, 1.35, z + j, 0.1, 1.69, 0.67);
		part(block, 0x193742, x + 1.51, 1.38, z + j, 0.06, 1.45, 0.56);
	}
	part(block, 0xf1dfbf, x + 1.56, 2.37, z, 0.36, 0.12, 3.04);
	if (i % 3) awning(part, block, x, z, i % 2 ? 0x388376 : 0xb44f36);
}
function awning(
	part: ShoreParts["part"],
	block: ShoreParts["block"],
	x: number,
	z: number,
	stripe: number,
) {
	for (let j = 0; j < 15; j++)
		part(
			block,
			j % 2 ? 0xffefcf : stripe,
			x + 1.93,
			2.24,
			z + (j - 7) * 0.19,
			1.03,
			0.095,
			0.193,
			0,
			0,
			-0.23,
		);
}
