import * as T from "three";
import { cruiser } from "@/components/custom/visuals/shared/offshore/cruiser";
import { bowSpray } from "@/components/custom/visuals/shared/offshore/lessons/bow-spray";
import {
	ball,
	flat,
	group,
	ring,
	rod,
} from "@/components/custom/visuals/shared/offshore/parts";
import { hullMotion } from "@/components/custom/visuals/wave-heading/motion";

function anchor(boat: T.Object3D) {
	const links = Array.from({ length: 28 }, (_, i) => {
		const link = ring(boat, 0xd6c6a2, 0, 0, 0, 0.043, 0.013);
		link.rotation.set(Math.PI / 2, ((i % 2) * Math.PI) / 2, 0);
		return link;
	});
	const iron = group(boat);
	rod(iron, 0xafb6bf, [0, 0, 0], [0, -0.52, 0], 0.035);
	for (const d of [-1, 1]) {
		rod(iron, 0xbcbfc0, [0, -0.51, 0], [d * 0.25, -0.32, 0], 0.041);
		rod(
			iron,
			0xdee0dd,
			[d * 0.25, -0.32, 0],
			[d * 0.23, -0.21, 0],
			0.071,
			0.002,
		);
	}
	iron.rotation.y = Math.PI / 2;
	return function lower(progress: number) {
		const depth = T.MathUtils.smoothstep(progress, 14, 14.95) * 1.95;
		links.forEach((link, j) => {
			link.position.set(0, 0.92 - j * 0.074, -3.69 - j * 0.012);
			link.visible = j * 0.074 < depth;
		});
		iron.position.set(0, 0.92 - depth, -3.69 - depth * 0.16);
	};
}

export function vessel(scene: T.Scene) {
	const boat = cruiser();
	scene.add(boat);
	const spray = bowSpray(scene, boat);
	const bulb = ball(boat, flat(0xfff2bf), 0, 3.105, -0.24, 0.073);
	const glow = new T.PointLight(0xffcd86, 0, 6);
	glow.position.set(0, 2.55, 1.3);
	boat.add(glow);
	const lower = anchor(boat);
	const windows: T.MeshStandardMaterial[] = [];
	boat.traverse((child) => {
		child.layers.set(1);
		if (
			child instanceof T.Mesh &&
			child.material instanceof T.MeshStandardMaterial &&
			child.material.color.getHex() === 0x134056
		) {
			child.material.emissive.set(0xffaa4d);
			windows.push(child.material);
		}
	});
	return function sail(
		progress: number,
		time: number,
		yaw: number,
		amplitude: number,
		speed: number,
		night: number,
	) {
		const motion = hullMotion(yaw, time, amplitude);
		boat.rotation.set(motion.pitch, yaw, motion.roll, "YXZ");
		boat.position.y = motion.heave;
		spray(time, amplitude * speed);
		bulb.visible = night > 0.5;
		glow.intensity = night * 6;
		for (const material of windows) material.emissiveIntensity = night * 0.72;
		lower(progress);
	};
}
