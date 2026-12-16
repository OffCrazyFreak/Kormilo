import { hullMotion } from "../../../wave-heading/motion";
import { D } from "../parts";
import { boat } from "../seamanship";
import type { IView, IWorld } from "../spec";
import { bowSpray } from "./bow-spray";

export function seaState(world: IWorld): IView {
	const {
		model: { id },
	} = world;
	const craft = boat(world);
	const wave = id === "wave-heading";
	const spray = bowSpray(world.scene, craft);
	return {
		distance: 11.72,
		yaw: -32,
		pitch: 11,
		center: [0, 1.05, 0],
		draw({ value = 0, waveHeight = 1.15, onMotion }, t) {
			const yaw = wave ? value * D : 0;
			const amplitude = waveHeight / 2;
			const { heave, pitch, roll } = hullMotion(yaw, t, amplitude);
			craft.position.y = wave ? heave : heave + 0.04;
			craft.rotation.set(pitch, yaw, roll, "YXZ");
			spray(t, amplitude);
			onMotion?.(pitch / D, roll / D);
		},
	};
}
