import {
	FIRE_LOCAL,
	isInSmoke,
	PEOPLE_LOCAL,
	placeOnBoat,
} from "../../../fire-wind/fire-wind-geometry";
import {
	arrow,
	ball,
	box,
	cyl,
	D,
	flat,
	gold,
	group,
	ink,
	metal,
	red,
	ring,
	rnd,
	rod,
	teal,
	tube,
	V,
	white,
} from "../parts";
import { boat } from "../seamanship";
import type { IView, IWorld } from "../spec";

export function fire(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	const jet = kind === "jet";
	if (jet) {
		box(scene, 0x51707d, 0, -0.184, 0, 9, 0.36, 3.62);
		cyl(scene, red, -2.41, 1, 0, 0.516, 2);
		ball(scene, red, -2.41, 1.98, 0, 0.52, 0.52);
		cyl(scene, ink, -2.41, 2.31, 0, 0.19, 0.25);
		box(scene, metal, -2.34, 2.49, 0, 0.92, 0.097, 0.18);
		tube(
			scene,
			ink,
			[
				[-2.21, 2.4, 0],
				[-1.88, 1.36, 0.1],
				[-1.14, 1.58, 0.1],
			],
			0.076,
		);
		rod(scene, ink, [-1.21, 1.58, 0.1], [-0.88, 1.66, 0.1], 0.099, 0.19);
	} else {
		const craft = boat(world);
		crew(world);
		craft.rotation.y = -(world.model.weight ?? 0) * D;
		arrow(scene, flat(white), [-3, 0.26, -2], [-3, 0.26, 2], 0.109);
	}
	const at = jet
		? V(1.48, 0, 0)
		: V(0, 1.16, 2.32).applyAxisAngle(
				V(0, 1, 0),
				-(world.model.weight ?? 0) * D,
			);
	function flamesAndSmoke() {
		for (let i = 0; i < 13; i++) {
			const h = rnd(i) * 1.62 + 0.49;
			cyl(
				scene,
				flat(i % 3 ? 0xff532a : gold),
				at.x + 0.83 * (rnd(i + 44) - 0.5),
				at.y + h / 2,
				at.z + rnd(i + 23) * 0.55,
				0.29,
				h,
				0.001,
			);
		}
		if (jet)
			for (let i = 0; i < 8; i++)
				rod(
					scene,
					flat(white, 0.65),
					[-0.88, 1.68, 0.1],
					[
						at.x + rnd(i) * 0.3,
						world.model.variant === "base" ? 0.17 : 1.88,
						rnd(i + 85) * 0.58,
					],
					0.026,
				);
		else
			for (let i = 0; i < 10; i++)
				ball(
					scene,
					flat(0x343342, 0.43),
					at.x + 0.55 * (rnd(i) - 0.5),
					at.y + 1 + i * 0.11,
					at.z + i * 0.39,
					0.42 + 0.057 * i,
				);
	}
	flamesAndSmoke();
	return {
		distance: jet ? 10 : 17,
		pitch: jet ? 14 : 67,
		yaw: 0,
		center: [0, jet ? 1.14 : 0.57, 0],
		fixed: !jet,
	};
}
export function aid({ scene, model: { kind } }: IWorld): IView {
	box(scene, 0x475f74, 0, -0.42, 0, 8.52, 0.38, 4);
	const p = group(scene, 0, 0.29, 0);
	if (kind === "recovery") p.rotation.x = 1.36;
	ball(p, teal, -0.47, 0, 0, 0.7, 0.74, 1.02).scale.x = 1.83;
	const head = group(p, -2.31, 0, 0);
	head.rotation.z = kind === "check-breathing" ? 0.38 : 0;
	ball(head, 0xe6a174, 0, 0, 0, 0.57, 0.97, 0.86);
	ball(head, ink, -0.25, 0.014, 0, 0.43, 1.16, 1.16);
	ball(head, 0xe6a174, 0.07, 0.542, 0, 0.111);
	for (const s of [-1, 1]) {
		const k = kind === "recovery" && s === -1;
		const knee: [number, number, number] = [1.69, k ? 0.97 : 0, s * 0.31];
		rod(p, ink, [0.41, 0, s * 0.33], knee, 0.39, 0.26);
		rod(p, ink, knee, [k ? 2.16 : 3, 0.04, s * 0.33], 0.263, 0.176);
		ball(p, 0x212c37, k ? 2.22 : 3.14, 0.18, s * 0.33, 0.235, 1.52);
		function arm() {
			const elbow: [number, number, number] = [-0.6, k ? 0.91 : 0, s * 0.89];
			rod(p, teal, [-1.28, 0, s * 0.47], elbow, 0.215, 0.167);
			rod(
				p,
				0xe6a174,
				elbow,
				[k ? -1.98 : 0.45, k ? 0.53 : 0.01, s * 0.82],
				0.17,
				0.112,
			);
		}
		arm();
	}
	const x =
		kind === "check-breathing" ? -2.27 : kind === "cpr" ? -0.841 : -1.28;
	ring(scene, gold, x, 1.47, 0, 0.73, 0.038);
	return { distance: 10.47, yaw: 0, pitch: 51, center: [0, 0.39, 0] };
}

function crew({ scene, model: { weight = 0 } }: IWorld) {
	const flame = placeOnBoat(FIRE_LOCAL, weight);
	const deck = group(scene);
	deck.rotation.y = -weight * D;
	for (const local of PEOPLE_LOCAL) {
		const exposed = isInSmoke(flame, placeOnBoat(local, weight));
		const x = local.x * 0.048,
			z = local.y * 0.048;
		const y = local.y === -16 ? 2.54 : 1.04;
		ball(deck, 0xff8826, x, y + 0.31, z, 0.225, 1.45);
		ball(deck, 0xffce97, x, y + 0.63, z, 0.164);
		if (exposed) ring(deck, flat(red), x, y + 0.77, z, 0.414, 0.056);
	}
}
