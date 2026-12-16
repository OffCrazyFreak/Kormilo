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
const skin = 0xeeb588;
const navy = 0x203c5a;

function casualty({ scene, model: { kind } }: IWorld) {
	const side = kind === "recovery",
		open = kind === "responds";
	const body = group(scene, 0, 0.47, 0);
	if (side) body.rotation.x = Math.PI / 2;
	const shirt = ball(body, teal, -0.47, 0, 0, 0.64, 0.65, 1.04);
	shirt.scale.x = 1.84;
	ball(body, teal, -1.12, 0, 0, 0.47, 0.86, 1.52);
	rod(body, skin, [-1.28, 0, 0], [-1.98, 0, 0], 0.25);
	rod(body, navy, [0.24, 0, 0], [0.67, 0, 0], 0.38, 0.42).scale.z = 1.47;
	rod(body, ink, [0.26, 0, 0], [0.38, 0, 0], 0.41).scale.z = 1.43;
	box(body, metal, 0.32, 0.399, 0, 0.13, 0.04, 0.16);
	const eyeRadius = open ? 0.043 : 0.014;
	const head = group(body, -2.01, side ? 0.22 : 0, 0);
	head.rotation.z = kind === "check-breathing" || side ? 0.35 : 0;
	ball(head, skin, 0, 0, 0, 0.49, 0.93, 0.8);
	ball(head, 0x423029, -0.19, -0.078, 0, 0.42, 1.12, 0.99);
	ball(head, skin, 0.043, 0.446, 0, 0.073, 0.96, 0.8);
	ball(head, 0xa04836, 0.21, 0.4, 0, 0.033, 0.78, 2.38);
	for (const sign of [-1, 1]) {
		ball(head, skin, 0, 0, 0.387 * sign, 0.093, 1.24, 0.5);
		ball(
			head,
			ink,
			-0.067,
			0.425,
			0.146 * sign,
			eyeRadius,
			1,
			0.048 / eyeRadius,
		);
		const bent = side && sign < 0;
		const knee: [number, number, number] = [
			1.81,
			bent ? 1.26 : 0,
			sign * 0.295,
		];
		const ankle: [number, number, number] = [
			bent ? 2.16 : 3.13,
			0,
			sign * 0.29,
		];
		rod(body, navy, [0.52, 0, 0.292 * sign], knee, 0.298, 0.23);
		ball(body, navy, ...knee, 0.23);
		rod(body, navy, knee, ankle, 0.23, 0.162);
		const shoe = group(body, ...ankle);
		ball(shoe, ink, 0.12, 0.105, 0, 0.225, 1.54, 0.8);
		ball(shoe, white, 0.28, 0.105, 0, 0.086, 3.98, 1.93);
		for (const y of [0.07, 0.17, 0.27])
			rod(shoe, metal, [-0.08, y, -0.09], [-0.08, y, 0.09], 0.023);
	}
}
function arms({ scene, model: { kind } }: IWorld) {
	const side = kind === "recovery";
	for (const sign of [-1, 1]) {
		const near = sign === 1;
		const shoulder = side
			? [-1.19, 0.47 - sign * 0.51, 0]
			: [-1.19, 0.46, 0.575 * sign];
		const elbow: [number, number, number] = side
			? near
				? [-1.18, 0.01, 1.02]
				: [-1.09, 0.48, 0.95]
			: [-0.41, 0.335, sign * 0.92];
		const hand: [number, number, number] = side
			? near
				? [-2.15, 0.016, 1.07]
				: [-1.88, 0.038, 0.39]
			: [0.51, 0.281, 0.89 * sign];
		rod(scene, teal, shoulder, elbow, 0.225, 0.165);
		ball(scene, teal, ...elbow, 0.168);
		rod(scene, skin, elbow, hand, 0.166, 0.101);
		ball(scene, skin, ...hand, 0.19, 0.58, 0.77);
	}
}
export function aid(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	box(scene, 0x102738, 0.35, -0.3, 0, 8.52, 0.38, 4.52);
	for (let i = 0; i < 12; i++)
		box(scene, 0x3c5965, 0.35, -0.09, (i - 5.5) * 0.371, 8.48, 0.06, 0.354);
	for (const sign of [-1, 1]) {
		box(scene, metal, 0.35, -0.045, sign * 2.15, 8.48, 0.03, 0.046);
		for (const x of [-3.61, 4.33])
			cyl(scene, ink, x, -0.036, sign * 2.15, 0.051, 0.056);
	}
	const kit = group(scene, -3.23, 0.14, -1.38);
	box(kit, 0x047761, 0, 0, 0, 0.91, 0.38, 0.77);
	box(kit, white, 0, 0.2, 0, 0.48, 0.026, 0.153);
	box(kit, white, 0, 0.2, 0, 0.15, 0.027, 0.49);
	for (const x of [-0.3, 0.3])
		box(kit, metal, x, 0.03, 0.39, 0.117, 0.15, 0.026);
	casualty(world);
	arms(world);
	const goldLine = flat(gold);
	if (kind === "check-response")
		for (const sign of [-1, 1])
			ring(scene, goldLine, -1.18, 0.84, sign * 0.62, 0.288, 0.038);
	if (kind === "check-breathing")
		ring(scene, goldLine, -2, 0.99, 0, 0.58, 0.041);
	if (kind === "cpr") {
		ring(scene, goldLine, -0.87, 0.95, 0, 0.33, 0.039);
		arrow(scene, goldLine, [-0.87, 2, 0], [-0.87, 0.99, 0], 0.064);
	}
	if (kind === "responds")
		for (const x of [-0.22, 0, 0.22])
			rod(
				scene,
				flat(0x78edc6),
				[-2 + x, 0.98, 0],
				[-2 + x * 1.6, 1.28, 0],
				0.035,
			);
	return {
		distance: 9.16,
		yaw: 0,
		pitch: kind === "recovery" ? 42 : 55,
		center: [0.32, 0.37, 0],
	};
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
