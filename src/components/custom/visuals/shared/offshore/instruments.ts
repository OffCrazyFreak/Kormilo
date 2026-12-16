import * as T from "three";
import {
	arr,
	arrow,
	ball,
	box,
	cos,
	cyl,
	D,
	flat,
	gold,
	green,
	group,
	ink,
	mesh,
	metal,
	PI,
	red,
	ring,
	rod,
	sin,
	tube,
	white,
} from "./parts";
import type { IView, IWorld } from "./spec";

export function display(
	p: T.Object3D,
	text: string,
	x: number,
	y: number,
	z: number,
	w: number,
	h: number,
	bg = "#aff6da",
	color = "#11252e",
) {
	const canvas = document.createElement("canvas");
	canvas.width = text.length === 1 ? 192 : 512;
	canvas.height = 192;
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, 512, 192);
	ctx.fillStyle = color;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.font = "bold 130px monospace";
	ctx.fillText(text, canvas.width / 2, 104, canvas.width - 12);
	const texture = new T.CanvasTexture(canvas);
	texture.colorSpace = T.SRGBColorSpace;
	return mesh(
		p,
		new T.PlaneGeometry(w, h),
		new T.MeshBasicMaterial({ map: texture }),
		x,
		y,
		z,
	);
}
export function radio({
	scene,
	model: { kind = "16", id, variant },
}: IWorld): IView {
	const p = group(scene);
	box(p, 0x263645, 0, 0, 0, 6.52, 2.88, 1.81);
	box(p, ink, 0, 0, 1, 6.42, 2.72, 0.35);
	box(p, 0x456372, -0.45, 0.31, 1.22, 3.8, 1.62, 0.19);
	display(
		p,
		kind,
		-0.45,
		0.3,
		1.33,
		3.57,
		1.38,
		variant === "off" ? "#19292c" : "#a5e5bb",
	);
	function knobs() {
		for (const s of [-1, 1]) {
			const x = s === -1 ? -2.82 : 2.73;
			for (const k of [-1, 1]) {
				const y = k * 0.654;
				cyl(p, metal, x, y, 1.24, 0.39, 0.2).rotation.x = PI / 2;
				cyl(p, ink, x, y, 1.48, 0.346, 0.4).rotation.x = PI / 2;
				const knob = group(p, x, y, 1.688);
				knob.rotation.z = s * k * 0.67;
				box(knob, white, 0, 0.24, 0, 0.058, 0.17, 0.028);
			}
			for (const j of [-1, 1])
				cyl(
					p,
					metal,
					s * 3.056,
					j * 1.196,
					1.207,
					0.047,
					0.09,
					0.047,
					6,
				).rotation.x = PI / 2;
		}
	}
	knobs();
	for (let j = 0; j < 7; j++)
		box(
			p,
			j === 0 ? red : 0x567487,
			-2.015 + 0.521 * j,
			-0.906,
			1.26,
			0.404,
			0.37,
			0.22,
		);
	for (let i = 0; i < 11; i++)
		box(p, 0x57717a, 1.917, 1.041 - i * 0.196, 1.2, 0.646, 0.069, 0.056);
	const mic = group(p, 3.79, -0.56, 1.93);
	mic.rotation.z = -0.29;
	box(mic, 0x354858, 0, 0, 0, 1.09, 1.63, 0.69);
	box(mic, ink, 0, -0.96, 0, 0.72, 0.69, 0.52);
	for (let i = 0; i < 6; i++)
		box(mic, ink, 0, 0.48 - i * 0.158, 0.365, 0.81, 0.068, 0.04);
	box(mic, variant === "tx" ? red : metal, -0.564, 0.21, 0, 0.12, 0.61, 0.41);
	tube(
		p,
		tar,
		arr(140, (i) => [
			3.4 - i * 0.023,
			-1.76 - 0.42 * sin((i / 139) * PI) + 0.105 * cos(i * 0.86),
			1.86 + 0.105 * sin(i * 0.86),
		]),
		0.053,
		196,
	);
	const lamp = ball(
		p,
		flat(variant === "tx" ? red : green),
		1.68,
		-1,
		1.26,
		0.095,
	);
	if (id === "phonetic-alphabet") lamp.scale.setScalar(1.25);
	return { yaw: -10, pitch: 14, distance: 10.4, center: [0.46, -0.156, 0.78] };
}
const tar = 0x101b22;
export function sound({ scene, model: { kind } }: IWorld): IView {
	const bell = kind === "bell" || kind === "stroke";
	cyl(scene, metal, -1.54, -0.34, 0, 0.144, 3.24);
	box(scene, 0x476879, -1.51, -1.99, 0, 2.14, 0.167, 1);
	if (bell) {
		cyl(scene, 0xd18c35, -1.46, 0.21, 0, 1.04, 1.4, 0.51);
		ring(scene, gold, -1.46, -0.49, 0, 1, 0.088);
		ball(scene, ink, -1.46, -0.63, 0, 0.154);
	} else
		for (const y of [-0.05, 1.28]) {
			rod(scene, metal, [-2.8, y, 0], [-1.42, y, 0], 0.256);
			rod(scene, white, [-1.42, y, 0], [0.07, y, 0], 0.139, 0.58);
			rod(scene, ink, [0.063, y, 0], [0.083, y, 0], 0.535);
			ring(scene, metal, 0.1, y, 0, 0.553, 0.047).rotation.set(0, PI / 2, 0);
		}
	const pulses = arr(5, (i) =>
		ring(
			scene,
			flat(0x49eee8),
			0.54 + i * 0.61,
			0.62,
			0,
			0.48 + i * 0.199,
			0.033,
		),
	);
	return {
		distance: 10.35,
		yaw: 25,
		pitch: 15,
		draw({ lit, value = 0 }) {
			pulses.forEach((v, i) => {
				v.rotation.set(0, PI / 2, 0);
				v.visible = !!lit;
				v.position.x = 0.42 + i * 0.61 + ((value * 3) % 1);
			});
		},
	};
}
export function compass({
	scene,
	model: { kind, variant, norths },
}: IWorld): IView {
	const pressure = kind === "ciklona" || kind === "anticiklona";
	cyl(scene, ink, 0, 0, 0, 3.41, 0.7);
	ring(scene, 0xe5ac4e, 0, 0.36, 0, 3.25, 0.148);
	cyl(scene, 0x163a50, 0, 0.39, 0, 3.08, 0.12);
	function tickMarks() {
		for (let j = 0; j < 72; j++) {
			const a = group(scene);
			a.rotation.y = -j * 5 * D;
			box(
				a,
				j % 18 === 0 ? gold : white,
				0,
				0.49,
				-2.87,
				0.025,
				0.04,
				j % 6 === 0 ? 0.34 : 0.145,
			);
		}
	}
	tickMarks();
	if (pressure) {
		function pressureArrows() {
			const high = kind === "anticiklona";
			for (let i = 0; i < 4; i++) {
				const points = arr(19, (j) => {
					const a = (i * PI) / 2 + j * 0.106 * (high ? 1 : -1),
						r = high ? 0.77 + j * 0.097 : 2.51 - j * 0.097;
					return [sin(a) * r, 0.65, -cos(a) * r];
				});
				tube(scene, high ? gold : 0x53e6ee, points, 0.048);
				arrow(scene, flat(white), points[15] ?? [], points[18] ?? [], 0.082);
			}
			const face = display(
				scene,
				variant ?? "",
				0,
				0.56,
				0,
				1.1,
				0.94,
				"#163a50",
				"#ffffff",
			);
			if (face) face.rotation.x = -PI / 2;
		}
		pressureArrows();
	} else
		for (const [j, l] of ["N", "E", "S", "W"].entries()) {
			const a = (j * PI) / 2,
				face = display(
					scene,
					l,
					2.29 * sin(a),
					0.52,
					-2.29 * cos(a),
					0.698,
					0.643,
					"#163a50",
					j === 0 ? "#ffbb52" : "#ffffff",
				);
			if (face) face.rotation.x = -PI / 2;
		}
	const drift = courseReferences(scene, norths);
	const needle = group(scene);
	needle.visible = !pressure;
	for (const side of [-1, 1])
		rod(
			needle,
			side < 0 ? red : white,
			[0, 0.64, 0],
			[0, 0.64, side * 1.94],
			0.216,
			0.001,
			4,
		);
	cyl(needle, gold, 0, 0.84, 0, 0.146, 0.11);
	return {
		distance: 11.42,
		yaw: 0,
		pitch: 67,
		fixed: true,
		draw({ value = 0, track }) {
			drift.visible = track !== undefined;
			drift.rotation.y = -(track ?? 0) * D;
			needle.rotation.y = -value * D;
		},
	};
}

function courseReferences(scene: T.Scene, norths: IWorld["model"]["norths"]) {
	for (const ref of norths ?? []) {
		const g = group(scene);
		g.rotation.y = -ref.offset * D;
		arrow(g, flat(ref.color), [0, 0.62, 0], [0, 0.62, -2.62], 0.043);
	}
	const track = group(scene);
	for (let i = 1; i <= 8; i++)
		rod(
			track,
			flat(gold),
			[0, 0.76, -i * 0.31],
			[0, 0.76, -i * 0.31 - 0.16],
			0.035,
		);
	return track;
}
