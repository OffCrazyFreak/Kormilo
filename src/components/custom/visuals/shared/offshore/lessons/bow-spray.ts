import { InstancedMesh, Object3D, type Scene, SphereGeometry } from "three";
import { surface } from "../../../wave-heading/motion";
import { flat, PI, rnd, sin } from "../parts";

export function bowSpray(scene: Scene, craft: Object3D) {
	const spray = new InstancedMesh(
		new SphereGeometry(1, 6, 4),
		flat(0xe5ffff, 0.79),
		120,
	);
	const drop = new Object3D();
	spray.frustumCulled = false;
	scene.add(spray);
	return function draw(t: number, amplitude: number) {
		for (let i = 0; i < spray.count; i++) {
			const phase = (rnd(i) + t * 1.35) % 1;
			const x = (i % 2 ? 1 : -1) * (0.79 + phase * (0.4 + rnd(i + 77)));
			drop.position
				.set(x, 0, -2.12 + phase * 2.7)
				.applyQuaternion(craft.quaternion)
				.add(craft.position);
			const height = surface(drop.position.x, drop.position.z, t, amplitude);
			const impact = Math.max(
				0,
				Math.min(1.2, 0.54 + (height - drop.position.y) * 1.3),
			);
			drop.position.y =
				height + 0.02 + sin(phase * PI) * amplitude * (0.5 + rnd(i)) * impact;
			drop.scale.setScalar((0.014 + rnd(i) * 0.041) * (1 - phase) * impact);
			drop.updateMatrix();
			spray.setMatrixAt(i, drop.matrix);
		}
		spray.instanceMatrix.needsUpdate = true;
	};
}
