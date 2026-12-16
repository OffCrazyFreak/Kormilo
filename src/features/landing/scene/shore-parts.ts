import * as T from "three";

interface IBatch {
	geometry: T.BufferGeometry;
	color: number;
	matrices: T.Matrix4[];
}

export function shoreParts() {
	const batches = new Map<string, IBatch>();
	const stone = new T.DodecahedronGeometry(1, 0),
		trees = new T.IcosahedronGeometry(1, 1),
		block = new T.BoxGeometry();
	const transform = new T.Object3D();
	// Rebuild the same coastline after a context loss or a second visit.
	let seed = 232;
	function rand() {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	}

	function part(
		shape: T.BufferGeometry,
		color: number,
		x: number,
		y: number,
		z: number,
		w: number,
		h: number,
		d: number,
		turn = 0,
		tilt = 0,
		roll = 0,
	) {
		// Separate stretches of coast let the camera cull distant batches.
		const key = [shape.uuid, color, Math.floor(z / 45)].join(":");
		let batch = batches.get(key);
		if (!batch) {
			batch = { geometry: shape, color, matrices: [] };
			batches.set(key, batch);
		}
		transform.position.set(x, y, z);
		transform.scale.set(w, h, d);
		transform.rotation.set(tilt, turn, roll);
		transform.updateMatrix();
		batch.matrices.push(transform.matrix.clone());
	}

	function crownColor(i: number) {
		return i % 2 ? 0x567235 : 0x476634;
	}
	function pine(x: number, y: number, z: number, k: number) {
		const tone = rand() > 0.45 ? 0x244932 : 0x34523b;
		part(block, 0x714833, x, y + 0.31 * k, z, k * 0.067, k * 0.88, k * 0.067);
		for (let i = 0; i < 6; i++) {
			const angle = i * 2.4,
				r = i === 5 ? 0 : 0.26 * k;
			const xx = x + r * Math.cos(angle),
				zz = z + r * Math.sin(angle),
				yy = y + k * (0.74 + 0.12 * rand() + 0.17 * Number(i === 5));
			part(trees, tone, xx, yy, zz, k * 0.335, k * 0.225, k * 0.31, angle);
			part(
				trees,
				crownColor(i),
				xx,
				yy + 0.09 * k,
				zz,
				k * 0.297,
				k * 0.188,
				k * 0.27,
				angle,
			);
		}
	}

	function install(world: T.Group) {
		for (const { geometry, color, matrices } of batches.values()) {
			const instances = new T.InstancedMesh(
				geometry,
				new T.MeshStandardMaterial({ color, flatShading: true }),
				matrices.length,
			);
			matrices.forEach((matrix, index) => {
				instances.setMatrixAt(index, matrix);
			});
			world.add(instances);
		}
		batches.clear();
	}

	return { block, stone, trees, part, pine, install, rand };
}

export type ShoreParts = ReturnType<typeof shoreParts>;
