import * as T from "three";
import {
	arrow,
	ball,
	cos,
	D,
	flat,
	gold,
	mesh,
	PI,
	rnd,
	sin,
	tube,
	V,
	white,
} from "../parts";
import { boat } from "../seamanship";
import type { IView, IWorld } from "../spec";

export function seaState(world: IWorld): IView {
	const {
		model: { id, weight = 0 },
	} = world;
	const craft = boat(world);
	const amplitude = id === "wave-heading" ? 0.52 : 0.018 + weight * 0.073;
	return {
		distance: 11.72,
		yaw: -32,
		pitch: 11,
		center: [0, 1, 0],
		draw({ value = 0 }, t) {
			const yaw = -value * D;
			function sample(u: number, v: number) {
				const x = u * cos(yaw) + v * sin(yaw),
					z = v * cos(yaw) - u * sin(yaw);
				return (
					amplitude *
					(sin(z * 0.68 - t * 1.63) +
						0.32 * sin(x * 1.12 + z * 0.65 - t * 1.24) +
						0.14 * sin(z * 1.36 - t * 3.26))
				);
			}
			const fore = sample(0, -2.95),
				aft = sample(0, 2.95),
				left = sample(-1, 0),
				right = sample(1, 0);
			craft.position.y =
				(sample(0, 0) + 3 * fore + 3 * aft + left + right) / 9 - 0.04;
			craft.rotation.set(
				Math.atan2(fore - aft, 5.9),
				yaw,
				Math.atan2(right - left, 2),
				"YXZ",
			);
		},
	};
}
export function adriatic({
	scene,
	model: { kind, id, shapes },
}: IWorld): IView {
	const land = new T.Shape();
	land.moveTo(-7, -3.6);
	land.lineTo(-7, 6);
	land.lineTo(7, 6);
	land.lineTo(7, -4);
	land.lineTo(4, -4);
	for (let i = 0; i <= 52; i++) {
		const v = i / 52;
		land.lineTo(
			4 - v * 6.92 + 0.19 * rnd(i),
			-3.54 + v * 7.68 + 0.3 * rnd(i + 120),
		);
	}
	land.lineTo(-4.3, 3.69);
	land.lineTo(-3.92, 2.16);
	land.lineTo(2.15, -3.68);
	land.lineTo(2, -5.55);
	land.lineTo(-7, -5.55);
	const geo = new T.ExtrudeGeometry(land, { depth: 0.23, bevelEnabled: false });
	mesh(scene, geo, 0xa3a877).rotation.x = -PI / 2;
	for (let i = 0; i < 15; i++) {
		const a = i * 0.39;
		ball(
			scene,
			0x829458,
			a - 1.65,
			0.06,
			a - 1.68 + rnd(i) * 0.78,
			0.139,
			0.93,
			2.4,
		).rotation.y = 0.72;
	}
	if (id === "adriatic-current") {
		const legs: [string, number[][]][] = [
			[
				"ulaz",
				[
					[3.41, 0.4, 5.14],
					[3.3, 0.4, 3.84],
				],
			],
			[
				"istok",
				[
					[3.3, 0.4, 3.84],
					[2.65, 0.4, 2.52],
					[0.8, 0.4, 0.58],
					[-2.92, 0.4, -3.57],
				],
			],
			[
				"zapad",
				[
					[-2.92, 0.4, -3.57],
					[-3.61, 0.4, -2.52],
					[-0.63, 0.4, 0.53],
					[2.7, 0.4, 4.84],
				],
			],
		];
		for (const [leg, pts] of legs) {
			const c = flat(!kind || leg === kind ? gold : white);
			tube(scene, c, pts, 0.045);
			const path = new T.CatmullRomCurve3(pts.map((p) => V(...p)));
			arrow(
				scene,
				c,
				path.getPointAt(0.48).toArray(),
				path.getPointAt(0.75).toArray(),
				0.077,
			);
		}
	} else
		for (const a of shapes ?? []) {
			const r = Number(a) * D;
			arrow(
				scene,
				flat(gold),
				[sin(r) * 4, 0.65, -cos(r) * 4],
				[sin(r) * 0.33, 0.65, -cos(r) * 0.33],
				0.12,
			);
		}
	return { distance: 17.2, pitch: 72, yaw: 0, fixed: true };
}
