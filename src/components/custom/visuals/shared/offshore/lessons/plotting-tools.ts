import * as T from "three";
import {
	type IPoint,
	layoutFor,
	plottingPose,
	triangleOpening,
} from "../../../chart-triangles/triangles-geometry";
import { box, flat, group, mat, mesh, PI, rod } from "../parts";
import type { IView, IWorld } from "../spec";

function ruler(scene: T.Scene, points: IPoint[], color: number, edge: number) {
	const body = group(scene, -170, 0, -170);
	const vertices = points.map(({ x, y }) => new T.Vector2(x, -y));
	const outline = new T.Shape(vertices);
	const center = vertices
		.reduce((v, p) => v.add(p), new T.Vector2())
		.divideScalar(3);
	const opening = triangleOpening(points).map((p) => new T.Vector2(p.x, -p.y));
	outline.holes.push(new T.Path(opening.reverse()));
	const plate = new T.ExtrudeGeometry(outline, {
		depth: 2.6,
		bevelSegments: 2,
		bevelThickness: 0.5,
		bevelSize: 0.6,
	});
	plate.rotateX(-PI / 2);
	mesh(
		body,
		plate,
		mat(color, {
			roughness: 0.19,
			metalness: 0.06,
			transparent: true,
			opacity: 0.37,
			depthWrite: false,
			side: T.DoubleSide,
		}),
	);
	const shadow = mesh(
		body,
		new T.ShapeGeometry(outline),
		flat(0x102436, 0.12),
		1.6,
		-0.65,
		2.4,
	);
	shadow.rotation.x = -PI / 2;
	const rim = flat(edge, 0.82);
	for (const [i, p] of points.entries()) {
		const next = points[(i + 1) % 3];
		if (!next) continue;
		rod(body, rim, [p.x, 3, p.y], [next.x, 3, next.y], i === 0 ? 1.12 : 0.52);
	}
	const [a, b] = points;
	if (a && b) {
		const dx = b.x - a.x,
			dy = b.y - a.y;
		const length = Math.hypot(dx, dy);
		const edgeGroup = group(body, a.x, 3.4, a.y);
		edgeGroup.rotation.y = -Math.atan2(dy, dx);
		const direction = Math.sign(dx * (-center.y - a.y) - dy * (center.x - a.x));
		for (let i = 2; i < length / 2 - 1; i++) {
			const h = i % 5 ? 2.45 : 5;
			box(edgeGroup, rim, i * 2, 0.1, (direction * h) / 2, 0.56, 0.2, h);
		}
	}
	const materials = new Map<T.Material, number>();
	body.traverse((o) => {
		if (!(o instanceof T.Mesh)) return;
		const surfaces = Array.isArray(o.material) ? o.material : [o.material];
		for (const material of surfaces) materials.set(material, material.opacity);
	});
	return function place(amount: number, x: number, z: number) {
		body.visible = amount > 0;
		body.position.set(x - 170, 0, z - 170);
		for (const [material, opacity] of materials) {
			material.transparent = true;
			material.opacity = opacity * amount;
		}
	};
}

export function plottingTools({ scene, model }: IWorld): IView {
	const layout = layoutFor(model.weight ?? 70);
	const points = layout.firstTriangle(0);
	const first = ruler(scene, points, 0xffbb39, 0x985608);
	const second = ruler(scene, layout.secondTriangle, 0x40b8fc, 0x075678);
	const start = points[0],
		end = layout.firstTriangle(1)[0];
	return {
		fixed: true,
		pitch: 90,
		distance: 200,
		yaw: 0,
		draw({ value = 0, track = 0 }) {
			const pose = plottingPose(track);
			second(pose.second, (1 - pose.second) * 24, 0);
			if (start && end)
				first(
					pose.first,
					value * (end.x - start.x),
					value * (end.y - start.y) - (1 - pose.first) * 24,
				);
		},
	};
}
