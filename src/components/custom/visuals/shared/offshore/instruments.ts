import * as T from "three";
import { paintScreen } from "../../vhf-radio-call/radio-screen";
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
	mat,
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
export function radio({ scene, model: { kind = "16" } }: IWorld): IView {
	const p = group(scene);
	box(p, 0x263645, 0, 0, 0, 6.52, 2.88, 1.81);
	box(p, ink, 0, 0, 1, 6.42, 2.72, 0.35);
	box(p, 0x456372, -0.45, 0.31, 1.22, 3.8, 1.62, 0.19);
	const screen = document.createElement("canvas");
	screen.width = 800;
	screen.height = 300;
	const ctx = screen.getContext("2d");
	if (!ctx) throw new Error("Canvas");
	const map = new T.CanvasTexture(screen);
	map.colorSpace = T.SRGBColorSpace;
	mesh(
		p,
		new T.PlaneGeometry(3.57, 1.38),
		new T.MeshBasicMaterial({ map }),
		-0.45,
		0.3,
		1.33,
	);
	const dial = group(p);
	function knobs() {
		for (const s of [-1, 1]) {
			const x = s === -1 ? -2.82 : 2.73;
			for (const k of [-1, 1]) {
				const y = k * 0.654;
				cyl(p, metal, x, y, 1.24, 0.39, 0.2).rotation.x = PI / 2;
				cyl(p, ink, x, y, 1.48, 0.346, 0.4).rotation.x = PI / 2;
				const knob = s === -1 && k === -1 ? dial : group(p);
				knob.position.set(x, y, 1.688);
				for (let i = 0; i < 18; i++) {
					const a = (i * PI) / 9;
					box(
						knob,
						0x405969,
						0.337 * cos(a),
						0.337 * sin(a),
						-0.2,
						0.026,
						0.037,
						0.348,
					).rotation.z = a;
				}
				cyl(knob, 0x244458, 0, 0, 0.002, 0.29, 0.008).rotation.x = PI / 2;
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
	const ptt = radioCabinet(p);
	const led = flat(green);
	ball(p, led, 1.68, -1, 1.26, 0.095);
	return {
		yaw: -8,
		pitch: 10,
		distance: 9.8,
		center: [0.34, -0.21, 0.78],
		draw({ radio = { text: kind, indicator: "VHF", tx: false } }) {
			paintScreen(ctx, radio);
			map.needsUpdate = true;
			led.color.set(radio.on === false ? 0x30414d : radio.tx ? red : green);
			ptt.position.x = radio.tx ? -0.515 : -0.564;
			dial.rotation.z = ((radio.squelch ?? 3) - 5) * -25 * D;
		},
	};
}
const tar = 0x101b22;
export function sound({ scene, model: { kind } }: IWorld): IView {
	const bell = kind === "bell" || kind === "stroke";
	cyl(scene, metal, -1.54, -0.34, 0, 0.144, 3.24);
	box(scene, 0x476879, -1.51, -1.99, 0, 2.14, 0.167, 1);
	const source = group(scene, -1.54, 1.28, 0);
	if (bell) {
		const brass = mat(0xe4a348, { metalness: 0.78, roughness: 0.27 });
		source.position.x = -0.5;
		source.position.y = 1.48;
		rod(scene, metal, [-1.54, 1.72, 0], [-0.5, 1.72, 0], 0.1);
		rod(scene, metal, [-1.54, 1.12, 0], [-0.82, 1.72, 0], 0.054);
		rod(scene, metal, [-1.54, -1.9, 0], [-1.54, 1.72, 0], 0.132);
		ring(scene, brass, -0.5, 1.52, 0, 0.2, 0.069).rotation.x = 0;
		cyl(source, brass, 0, -0.17, 0, 0.245, 0.34);
		cyl(source, brass, 0, -0.44, 0, 0.631, 0.27, 0.25);
		cyl(source, brass, 0, -1.01, 0, 0.758, 0.91, 0.63);
		cyl(source, brass, 0, -1.65, 0, 1.0, 0.38, 0.758);
		ring(source, brass, 0, -1.84, 0, 1, 0.088);
		for (const y of [-0.61, -0.68, -1.42])
			ring(source, gold, 0, y, 0, 0.63 + (-y - 0.55) * 0.14, 0.026);
		cyl(source, ink, 0, -1.84, 0, 0.941, 0.013);
		rod(source, metal, [0, -1.83, 0], [0, -2.14, 0], 0.053);
		ball(source, brass, 0, -2.14, 0, 0.16);
	} else {
		for (const y of [-0.05, 1.28]) {
			const chrome = mat(0xd0e6ea, { roughness: 0.19, metalness: 0.65 });
			rod(scene, chrome, [-2.8, y, 0], [-1.42, y, 0], 0.256);
			for (const x of [-2.64, -2.51, -2.38, -2.25, -1.63, -1.43])
				rod(scene, ink, [x, y, 0], [x + 0.053, y, 0], 0.286);
			rod(scene, chrome, [-1.42, y, 0], [-0.42, y, 0], 0.139, 0.25, 32);
			rod(scene, chrome, [-0.42, y, 0], [0.07, y, 0], 0.25, 0.58, 32);
			rod(scene, ink, [0.063, y, 0], [0.083, y, 0], 0.535, 0.535, 32);
			ring(scene, metal, 0.1, y, 0, 0.553, 0.047).rotation.set(0, PI / 2, 0);
			ring(scene, 0x405e72, 0.09, y, 0, 0.35, 0.022).rotation.set(0, PI / 2, 0);
			tube(
				scene,
				0x213345,
				[
					[-2.8, y, 0],
					[-3, y - 0.21, 0],
					[-2.62, y - 0.58, 0],
					[-1.56, y - 0.52, 0],
				],
				0.045,
			);
		}
	}
	for (const x of [-2.31, -0.77])
		for (const z of [-0.31, 0.31])
			cyl(scene, metal, x, -1.85, z, 0.088, 0.12, 0.088, 6);
	const pulses = arr(5, (i) =>
		ring(
			scene,
			flat(0x49eee8),
			0.54 + i * 0.61,
			bell ? 0 : 0.62,
			0,
			0.48 + i * 0.199,
			0.033,
		),
	);
	return {
		distance: bell ? 7.4 : 9.8,
		yaw: 25,
		pitch: 15,
		draw({ lit, value = 0 }) {
			if (bell) source.rotation.z = lit ? 0.165 * sin(value * 16) : 0;
			pulses.forEach((v, i) => {
				v.rotation.set(0, PI / 2, 0);
				v.visible = !!lit;
				v.position.x = (bell ? 1.02 : 0.42) + (i + ((value * 3) % 1)) * 0.52;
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
	} else {
		compassBezel(scene);
	}
	const { track: drift, refs } = courseReferences(scene, norths);
	const needle = group(scene);
	needle.visible = !pressure;
	for (const side of [-1, 1])
		rod(
			needle,
			side < 0 ? gold : white,
			[0, 0.64, 0],
			[0, 0.64, side * 1.94],
			0.216,
			0.001,
			4,
		);
	cyl(needle, gold, 0, 0.84, 0, 0.146, 0.11);
	return {
		distance: pressure ? 11.42 : 10.91,
		yaw: 0,
		pitch: pressure ? 67 : 89.94,
		fixed: true,
		draw({ value = 0, track, norths: angles }) {
			refs.forEach((g, i) => {
				g.rotation.y = -(angles?.[i]?.offset ?? 0) * D;
			});
			drift.visible = track !== undefined;
			drift.rotation.y = -(track ?? 0) * D;
			needle.rotation.y = -value * D;
		},
	};
}

function courseReferences(scene: T.Scene, norths: IWorld["model"]["norths"]) {
	const refs = (norths ?? []).map((ref) => {
		const g = group(scene);

		arrow(g, flat(ref.color), [0, 0.62, 0], [0, 0.62, -2.05], 0.037);
		return g;
	});
	const track = group(scene);
	for (let i = 1; i <= 6; i++)
		rod(
			track,
			flat(0x8efcdf),
			[0, 0.91, -i * 0.31],
			[0, 0.91, -i * 0.31 - 0.16],
			0.035,
		);
	return { track, refs };
}

function compassBezel(scene: T.Scene) {
	ring(scene, metal, 0, 0.49, 0, 2.1, 0.018);
	ring(scene, metal, 0, 0.49, 0, 3.051, 0.022);
	for (let i = 0; i < 12; i++) {
		const a = i * 30 * D;
		const text = ["N", "E", "S", "W"][i / 3] ?? String(i * 30);
		const face = display(
			scene,
			text,
			2.37 * sin(a),
			0.52,
			-2.37 * cos(a),
			text.length === 1 ? 0.51 : 0.78,
			text.length === 1 ? 0.48 : 0.405,
			"#163a50",
			i === 0 ? "#ffbb52" : "#ffffff",
		);
		if (face) face.rotation.x = -PI / 2;
		const x = 3.25 * sin(a),
			z = -3.25 * cos(a);
		cyl(scene, metal, x, 0.504, z, 0.071, 0.028);
		box(scene, ink, x, 0.522, z, 0.095, 0.006, 0.02).rotation.y = a;
	}
}

function radioCabinet(p: T.Object3D) {
	for (let j = 0; j < 7; j++) {
		const bg = j === 0 ? "#aa302c" : "#254053";
		display(
			p,
			["16", "▲", "▼", "1/25", "DW", "☀", "SQL"][j] ?? "",
			-2.015 + 0.521 * j,
			-0.906,
			1.38,
			0.37,
			0.242,
			bg,
			"#ffefcc",
		);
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
	}
	for (let i = 0; i < 16; i++) {
		box(p, 0x405968, -2.9 + i * 0.38, 1.47, -0.22, 0.19, 0.076, 1.11);
		box(p, 0x071920, -2.9 + i * 0.38, -0.16, -0.915, 0.18, 1.61, 0.043);
	}
	for (const x of [-3.34, 3.34]) {
		box(p, ink, x, -0.32, -0.11, 0.15, 2.88, 1.2);
		rod(p, metal, [x, 0, 0], [x * 1.1, 0, 0], 0.46);
		rod(p, ink, [x * 1.1, 0, 0], [x * 1.125, 0, 0], 0.36);
	}
	box(p, ink, 0, -1.84, -0.11, 6.84, 0.17, 1.2);
	for (let i = 0; i < 11; i++)
		box(p, 0x57717a, 1.917, 1.041 - i * 0.196, 1.2, 0.646, 0.069, 0.056);
	const mic = group(p, 3.79, -0.56, 1.93);
	mic.rotation.z = -0.29;
	box(mic, 0x354858, 0, 0, 0, 1.09, 1.63, 0.69);
	box(mic, ink, 0, -0.96, 0, 0.72, 0.69, 0.52);
	for (let i = 0; i < 6; i++)
		box(mic, ink, 0, 0.48 - i * 0.158, 0.365, 0.81, 0.068, 0.04);
	const ptt = box(mic, metal, -0.564, 0.21, 0, 0.12, 0.61, 0.41);
	rod(p, metal, [1.95, -0.91, 1.19], [1.95, -0.91, 1.38], 0.144);
	rod(p, tar, [1.95, -0.91, 1.38], [1.95, -0.91, 1.61], 0.104);
	tube(
		p,
		tar,
		[
			[1.95, -0.91, 1.61],
			[1.91, -1.34, 1.91],
			[0.37, -1.48, 1.9],
			[0.203, -1.67, 1.86],
		],
		0.053,
	);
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
	return ptt;
}
