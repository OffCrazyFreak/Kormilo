import * as T from "three";
import { coastline, islands } from "../../sea/adriatic-coast";
import { display } from "../instruments";
import {
	arrow,
	ball,
	cos,
	D,
	flat,
	gold,
	mesh,
	PI,
	ring,
	rnd,
	rod,
	sin,
	tube,
	V,
	white,
} from "../parts";
import type { IView, IWorld } from "../spec";

function terrain(scene: T.Scene) {
	const points = [
		[-320, 600],
		[-320, -350],
		[640, -350],
		[640, 600],
		[360, 600],
		...coastline.slice().reverse(),
		[240, 600],
	];
	const shape = new T.Shape(
		points.map(
			([x = 0, y = 0]) => new T.Vector2((x - 160) / 32, (170 - y) / 32),
		),
	);
	const geometry = new T.ExtrudeGeometry(shape, {
		depth: 0.15,
		bevelEnabled: true,
		bevelSize: 0.034,
		bevelThickness: 0.03,
		bevelSegments: 2,
	});
	mesh(scene, geometry, 0xb6b681).rotation.x = -PI / 2;
	tube(
		scene,
		flat(0xc3f6da),
		coastline.map(([x, y]) => [(x - 160) / 32, 0.085, (y - 170) / 32]),
		0.055,
		300,
	);
	for (const [x, y, rx, ry, angle] of islands) {
		ball(
			scene,
			0x899258,
			(x - 160) / 32,
			0.04,
			(y - 170) / 32,
			rx / 32,
			0.45,
			ry / rx,
		).rotation.y = -angle * D;
	}
	for (let j = 0; j < 90; j++) {
		const east = j % 2 === 0;
		const z = rnd(j) * 15 - 7;
		const x =
			z * 0.91 + (east ? 3.4 : -3.8) + (east ? 1 : -1) * rnd(j + 15) * 3;
		const h = 0.13 + rnd(2 * j) * 0.49;
		const mountain = mesh(
			scene,
			new T.DodecahedronGeometry(h),
			j % 3 === 0 ? 0x849461 : 0x9ca66d,
			x,
			0.07,
			z,
		);
		mountain.scale.set(0.93, 0.8, 2.1);
		mountain.rotation.y = 0.72;
	}
}
function currents({ scene, model: { shapes, kind } }: IWorld) {
	const paths: { name: string; points: number[][] }[] = [
		{
			name: "ulaz",
			points: [
				[306, 336],
				[302, 270],
			],
		},
		{
			name: "istok",
			points: [
				[302, 270],
				[286, 204],
				[209, 137],
				[147, 85],
				[88, 38],
			],
		},
		{
			name: "zapad",
			points: [
				[88, 38],
				[49, 64],
				[91, 113],
				[156, 173],
				[229, 230],
				[280, 287],
				[276, 336],
			],
		},
	];
	const pulses = paths.map(({ name, points }) => {
		const active = !kind || name === kind;
		const curve = new T.CatmullRomCurve3(
			points.map(([x = 0, y = 0]) => V((x - 160) / 32, 0.33, (y - 170) / 32)),
		);
		const color = flat(active ? gold : white, active ? 1 : 0.6);
		mesh(
			scene,
			new T.TubeGeometry(curve, 64, active ? 0.052 : 0.027, 8),
			color,
		);
		for (const t of name === "ulaz" ? [0.72] : [0.25, 0.62, 0.94]) {
			arrow(
				scene,
				color,
				curve.getPointAt(t - 0.2).toArray(),
				curve.getPointAt(t).toArray(),
				0.085,
			);
		}
		const markers = Array.from(
			{ length: active ? Math.ceil(curve.getLength() / 1.15) : 0 },
			() => ball(scene, flat(0xfff8cf), 0, 0, 0, 0.088),
		);
		return (time: number) =>
			markers.forEach((point, i) => {
				point.position.copy(
					curve.getPointAt(
						((time * 0.82) / curve.getLength() + i / markers.length) % 1,
					),
				);
			});
	});
	const locations = [
		[3.06, -2.61],
		[-3.14, 1.56],
		[2, 4.56],
	];
	shapes?.forEach((text, i) => {
		const [x = 0, z = 0] = locations[i] ?? [];
		const label = display(
			scene,
			text,
			x,
			0.93,
			z,
			Math.min(3.4, text.length * 0.26 + 0.6),
			0.61,
			"#143643",
			"#fffdf2",
		);
		if (label) label.rotation.x = -PI / 2;
	});
	return (time: number) => {
		for (const pulse of pulses) pulse(time);
	};
}
function rose({ scene, model: { shapes } }: IWorld) {
	ring(scene, flat(white, 0.87), 0, 0.91, 0, 3.98, 0.036);
	ring(scene, flat(white), 0, 0.91, 0, 0.67, 0.031);
	for (let i = 0; i < 72; i++) {
		const a = i * 5 * D;
		const near = i % 9 === 0 ? 3.57 : 3.85;
		rod(
			scene,
			flat(white),
			[near * sin(a), 0.92, -near * cos(a)],
			[3.98 * sin(a), 0.92, -3.98 * cos(a)],
			0.023,
		);
	}
	const gusts = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"].map((name, i) => {
		const a = i * 45 * D,
			active = shapes?.includes(String(i * 45));
		const face = display(
			scene,
			name,
			4.46 * sin(a),
			1,
			-4.46 * cos(a),
			name.length === 1 ? 0.79 : 1.04,
			0.71,
			active ? "#ffc265" : "#12384c",
			active ? "#082635" : "#ffffff",
		);
		if (face) face.rotation.x = -PI / 2;
		const vector = (r: number) => [r * sin(a), 0.93, -r * cos(a)];
		arrow(
			scene,
			flat(active ? gold : 0x113c55, active ? 1 : 0.47),
			vector(3.51),
			vector(0.82),
			active ? 0.14 : 0.067,
		);
		if (!active) return undefined;
		const marker = ball(scene, flat(white), 0, 0, 0, 0.085);
		return (time: number) =>
			marker.position.set(
				...(vector(3.5 - ((time * 1.52) % 2.4)) as [number, number, number]),
			);
	});
	return (time: number) => {
		for (const gust of gusts) gust?.(time);
	};
}
export function adriatic(world: IWorld): IView {
	terrain(world.scene);
	const flow = world.model.id === "adriatic-current";
	const update = flow ? currents(world) : rose(world);
	return {
		distance: flow ? 17.45 : 16.05,
		pitch: 78,
		yaw: 0,
		fixed: true,
		draw(_, t) {
			update(t);
		},
	};
}
