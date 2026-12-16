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
	tube,
	V,
	white,
} from "../parts";
import { boat } from "../seamanship";
import type { IView, IWorld } from "../spec";
import { person, rescuer } from "./person";

export function fire(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	const jet = kind === "jet";
	const plume = group(scene);
	const view = jet ? undefined : crew(world);
	if (jet) {
		extinguisherDetails(scene);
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
		for (const side of [-1, 1])
			arrow(
				scene,
				flat(white),
				[4 * side, 0.26, -3],
				[4 * side, 0.26, 1],
				0.106,
			);
	}
	const at = jet ? V(1.48, 0, 0) : V(0, 1.16, 0);
	function flamesAndSmoke() {
		for (let i = 0; i < 13; i++) {
			const h = rnd(i) * 1.62 + 0.49;
			cyl(
				plume,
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
					plume,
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
					plume,
					flat(0x343342, 0.43),
					at.x + 0.55 * (rnd(i) - 0.5),
					at.y + 1 + i * 0.11,
					at.z + i * 0.39,
					0.42 + 0.057 * i,
				);
	}
	flamesAndSmoke();
	return {
		distance: jet ? 12.5 : 18.5,

		pitch: jet ? 14 : 83,
		yaw: 0,
		center: [0, jet ? 1.14 : 0.57, 0],
		fixed: !jet,
		draw({ value = 0 }) {
			if (!view) return;
			view(value);
			plume.position
				.set(0, 0, FIRE_LOCAL.y * 0.048)
				.applyAxisAngle(V(0, 1, 0), -value * D);
		},
	};
}
function compressionHands(scene: IWorld["scene"]) {
	const hands = group(scene, -0.82, 0.79, 0);
	for (const sign of [-1, 1]) {
		const h = group(hands, sign * 0.028, sign > 0 ? 0.137 : 0.034, 0);
		ball(h, 0x65cae5, 0, 0, 0, 0.15, 0.53, 1.31);
		for (let i = 0; i < 4; i++)
			rod(
				h,
				0x65cae5,
				[(i - 1.5) * 0.064, 0, -0.108],
				[(i - 1.5) * 0.064, -0.048, -0.268],
				0.035,
			);
		rod(
			h,
			0x65cae5,
			[sign * 0.102, 0.019, 0.04],
			[sign * 0.178, -0.02, -0.114],
			0.052,
			0.033,
		);
		rod(
			h,
			0xe3aa80,
			[sign * 0.106, 0.117, 0.086],
			[sign * 0.197, 0.928, 0.132],
			0.096,
			0.16,
		);
		rod(
			h,
			0x3c97b9,
			[sign * 0.095, 0.048, 0.077],
			[sign * 0.111, 0.23, 0.093],
			0.12,
			0.11,
		);
	}
}
function aidDeck(scene: IWorld["scene"]) {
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
}
export function aid(world: IWorld): IView {
	const {
		scene,
		model: { kind },
	} = world;
	aidDeck(scene);
	person(scene, kind);
	for (const [x, r] of [
		[-1.92, 0.47],
		[-0.44, 0.74],
		[0.52, 0.62],
		[1.84, 0.49],
		[3.14, 0.36],
	] as const) {
		const shadow = ball(
			scene,
			flat(0x001421, 0.26),
			x,
			-0.048,
			0,
			r,
			0.014,
			1.14,
		);
		shadow.scale.x = 1.77;
	}
	const goldLine = flat(gold);
	if (kind === "check-response")
		for (const sign of [-1, 1])
			ring(scene, goldLine, -1.18, 0.84, sign * 0.62, 0.288, 0.038);
	if (kind === "check-breathing")
		ring(scene, goldLine, -2, 0.99, 0, 0.58, 0.041);
	if (kind === "cpr") {
		ring(scene, goldLine, -0.87, 0.95, 0, 0.33, 0.039);
		compressionHands(scene);
		rescuer(scene);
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
		distance: kind === "cpr" ? 9.25 : 8.2,
		yaw: 0,
		pitch: kind === "cpr" ? 28 : kind === "recovery" ? 49 : 62,
		center: [0.32, kind === "cpr" ? 1.17 : 0.37, 0],
	};
}

function crew(world: IWorld) {
	const craft = boat(world);
	const deck = group(world.scene);
	const markers = PEOPLE_LOCAL.map((local) => {
		const x = local.x * 0.048,
			z = local.y * 0.048;
		const y = local.y === -16 && !world.small ? 2.54 : 1.04;
		ball(deck, 0xff8826, x, y + 0.31, z, 0.225, 1.45);
		ball(deck, 0xffce97, x, y + 0.63, z, 0.164);
		for (const side of [-1, 1])
			rod(
				deck,
				0x18334b,
				[x + side * 0.17, y + 0.39, z],
				[x + side * 0.23, y + 0.18, z - 0.06],
				0.067,
			);
		return {
			local,
			marker: ring(deck, flat(red), x, y + 0.77, z, 0.414, 0.056),
		};
	});
	return function orient(heading: number) {
		const flame = placeOnBoat(FIRE_LOCAL, heading);
		deck.rotation.y = craft.rotation.y = -heading * D;
		for (const { marker, local } of markers)
			marker.visible = isInSmoke(flame, placeOnBoat(local, heading));
	};
}
function extinguisherDetails(scene: IWorld["scene"]) {
	for (const y of [0.086, 1.84]) ring(scene, ink, -2.41, y, 0, 0.51, 0.034);
	cyl(scene, white, -2.41, 1.15, 0, 0.521, 0.78);
	for (const y of [0.91, 1.03, 1.15, 1.27])
		box(scene, ink, -2.41, y, 0.523, 0.41, 0.031, 0.016);
	cyl(scene, metal, -2.41, 2.27, 0.216, 0.145, 0.09).rotation.x = Math.PI / 2;
	cyl(scene, white, -2.41, 2.27, 0.27, 0.112, 0.026).rotation.x = Math.PI / 2;
	rod(scene, red, [-2.41, 2.27, 0.289], [-2.36, 2.34, 0.289], 0.012);
	box(scene, ink, -2.62, 2.61, 0, 0.64, 0.057, 0.137).rotation.z = -0.22;
}
