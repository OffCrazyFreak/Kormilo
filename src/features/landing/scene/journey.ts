import * as T from "three";
import { D } from "@/components/custom/visuals/shared/offshore/parts";

const { smoothstep, clamp } = T.MathUtils;

function east(distance: number) {
	return (
		16 * smoothstep(distance, 12, 48) -
		17 * smoothstep(distance, 55, 83) +
		6 * smoothstep(distance, 85, 109) -
		5 * smoothstep(distance, 111, 140)
	);
}

export function chartRoute(world: T.Group) {
	const dots = new T.InstancedMesh(
		new T.SphereGeometry(1, 7, 5),
		new T.MeshBasicMaterial({ color: 0xfff1a8 }),
		86,
	);
	world.add(dots);
	const dot = new T.Object3D();
	for (let j = 0; j < dots.count; j++) {
		const z = 8 + j * 1.04;
		dot.position.set(east(z), 0.27, -z);
		dot.scale.setScalar(j % 10 === 0 ? 0.285 : 0.125);
		dot.updateMatrix();
		dots.setMatrixAt(j, dot.matrix);
	}
	dots.computeBoundingSphere();
	return function move(progress: number) {
		const distance = Math.min(
			153,
			sample(
				progress,
				[
					0, 13, 26, 52, 71, 82, 89, 101, 110, 120, 128, 134, 141, 148, 153,
					153,
				],
			),
		);
		world.position.set(-east(distance), 0, distance);
		dots.visible = progress > 1.5 && progress < 4.64;
		dots.count = clamp(
			Math.floor((distance - 10) / 1.04),
			0,
			dots.instanceMatrix.count,
		);
		return -Math.atan2(east(distance + 0.4) - east(distance - 0.4), 0.8);
	};
}

// Catmull-Rom interpolation keeps each section's framing while carrying velocity across boundaries.
function sample(progress: number, values: number[]) {
	const i = Math.min(values.length - 2, Math.floor(progress)),
		a = progress - i;
	function value(index: number) {
		return values[clamp(index, 0, values.length - 1)] ?? 0;
	}
	const l = value(i - 1),
		b = value(i),
		c = value(i + 1),
		d = value(i + 2);
	return (
		b +
		0.5 *
			a *
			(c - l + a * (2 * l - 5 * b + 4 * c - d + a * (3 * (b - c) + d - l)))
	);
}

export function positionCamera(
	camera: T.PerspectiveCamera,
	progress: number,
	width: number,
	height: number,
) {
	const mobile = width < 768;
	function at(values: number[]) {
		return sample(progress, values);
	}
	const offset = at(
		mobile
			? [0, -0.04, 0, 0.305, 0.302, 0, 0, 0, 0, 0.02, 0, 0, 0, 0, 0, 0]
			: [
					0.107, -0.13, 0, 0.221, 0.23, -0.2, 0, 0, -0.174, -0.208, 0.1, 0.16,
					0, -0.15, 0, 0,
				],
	);
	const y = at(
		mobile
			? [
					0.485, 0.31, 0.52, 0.52, 0.465, 0.33, 0.41, 0.42, 0.49, 0.281, 0.26,
					0.4, 0.59, 0.56, 0.63, 0.66,
				]
			: [
					0.585, 0.4, 0.52, 0.46, 0.47, 0.37, 0.45, 0.48, 0.48, 0.45, 0.5, 0.4,
					0.61, 0.49, 0.62, 0.65,
				],
	);
	const angle =
		at([66, 42, 16, 5, 14, 39, 68, 101, 82, 101, 60, 35, 110, 128, 111, 113]) *
		D;
	function minDistance() {
		return Math.max(
			at([10.3, 14, 13, 9, 13, 15, 12, 10.8, 14, 12, 16, 18, 14, 12, 11, 12]),
			((mobile
				? 13.5
				: at([
						16.5, 20, 22, 18, 17, 18, 21, 17, 17, 21, 16, 18, 18, 19, 18, 18,
					])) *
				height) /
				width,
		);
	}
	const distance = minDistance();
	const elevation =
		at([1.65, 14, 32, 55, 17, 6, 3, 3.7, 4.4, 3.1, 14, 26, 4, 8, 3, 2.7]) *
		(mobile ? 1.18 : 1);
	camera.position.set(
		Math.sin(angle) * distance,
		elevation,
		Math.cos(angle) * distance,
	);
	camera.lookAt(0, 1.1, 0);
	camera.setViewOffset(
		width,
		height,
		-width * offset,
		height * (0.5 - y),
		width,
		height,
	);
}
