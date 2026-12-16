import * as T from "three";
import { batchBoat } from "@/components/custom/visuals/shared/offshore/fleet";
import { ball, mat } from "@/components/custom/visuals/shared/offshore/parts";
import { surface } from "@/components/custom/visuals/wave-heading/motion";

function sailor() {
	const duck = new T.Group();
	const gold = 0xffbf13,
		lemon = 0xffd735,
		ink = 0x092544,
		white = 0xfff9e9;
	function oval(
		color: number,
		x: number,
		y: number,
		z: number,
		w: number,
		h: number,
		d: number,
		tilt = 0,
	) {
		const piece = ball(
			duck,
			mat(color, { roughness: 0.43, emissive: color, emissiveIntensity: 0.22 }),
			x,
			y,
			z,
			w,
			h / w,
			d / w,
		);
		piece.rotation.z = tilt;
	}
	oval(gold, -0.15, -0.34, 0, 0.98, 0.59, 0.65);
	oval(gold, -0.94, -0.17, 0, 0.45, 0.2, 0.26, -0.48);
	oval(lemon, 0.39, 0.45, 0, 0.63, 0.604, 0.61);
	for (const s of [-1, 1]) {
		oval(0xf4a313, -0.37, -0.326, s * 0.477, 0.6, 0.317, 0.21, -0.19);
		oval(lemon, -0.37, -0.272, s * 0.505, 0.586, 0.296, 0.215, -0.19);
		oval(ink, 0.732, 0.55, s * 0.49, 0.084, 0.112, 0.079);
		oval(white, 0.751, 0.594, s * 0.554, 0.026, 0.026, 0.023);
		oval(0xff982e, 0.564, 0.36, s * 0.567, 0.124, 0.053, 0.025);
	}
	oval(0xd94a0c, 1.061, 0.234, 0, 0.294, 0.099, 0.272, 0.05);
	oval(0xff741a, 1.064, 0.311, 0, 0.314, 0.11, 0.286, 0.042);
	for (const s of [-1, 1])
		oval(0x923112, 1.136, 0.414, 0.111 * s, 0.03, 0.012, 0.02);
	oval(ink, 0.293, 0.943, 0, 0.489, 0.144, 0.5, 0.18);
	oval(white, 0.257, 1.078, 0, 0.566, 0.215, 0.566, 0.18);
	oval(ink, 0.209, 1.304, 0, 0.092, 0.049, 0.09);
	oval(ink, 0.225, 1.061, 0.55, 0.13, 0.131, 0.044);
	oval(gold, 0.225, 1.069, 0.593, 0.069, 0.069, 0.018);
	return batchBoat(duck);
}

export function companion(scene: T.Scene) {
	const duck = sailor();
	scene.add(duck);
	return function swim(
		camera: T.Camera,
		p: number,
		time: number,
		amp: number,
		mobile: boolean,
	) {
		const angle = Math.atan2(camera.position.x, camera.position.z);
		const start = 1 - T.MathUtils.smoothstep(p, 0, 1.35),
			sunset = Math.exp(-((p - 6) ** 2));
		const anchor = T.MathUtils.smoothstep(p, 13, 15);
		const distance = mobile
			? 6.6 - 3.1 * anchor
			: 2.55 - 1.42 * anchor + 1.76 * start - 1.6 * sunset;
		const side =
			(mobile ? -2.94 : -3.24 - 0.85 * anchor + 3 * start - 0.95 * sunset) +
			0.19 * Math.sin(time * 0.49);
		const x = distance * Math.sin(angle) + side * Math.cos(angle);
		const z = distance * Math.cos(angle) - side * Math.sin(angle);
		const level = surface(x, z, time, amp);
		duck.scale.setScalar(mobile ? 0.174 : 0.116 - 0.025 * start);
		duck.position.set(x, level + (mobile ? 0.069 : 0.044), z);
		duck.rotation.set(
			0.062 * Math.sin(time * 1.35),
			angle - 0.49 + 0.26 * Math.sin(time * 0.72),
			0.08 * Math.sin(time * 1.84),
			"YXZ",
		);
	};
}
