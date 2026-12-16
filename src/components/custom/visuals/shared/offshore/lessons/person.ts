import * as T from "three";
import { batchBoat } from "../fleet";
import {
	ball,
	box,
	group,
	ink,
	mesh,
	metal,
	rod,
	TAU,
	tube,
	white,
} from "../parts";

type Point = [number, number, number];
const skin = 0xd79062,
	hair = 0x39251d,
	navy = 0x19304c,
	cloth = 0x0b8191,
	cuff = 0x074f66;

function profile(p: T.Object3D, color: number, sections: Point[]) {
	const vertices: number[] = [],
		indices: number[] = [];
	for (const [i, [x, h, w]] of sections.entries()) {
		for (let j = 0; j < 24; j++) {
			const a = (j * TAU) / 24,
				k = i * 24 + j,
				n = i * 24 + ((j + 1) % 24);
			vertices.push(x, h * Math.cos(a), w * Math.sin(a));
			if (i) indices.push(k - 24, n - 24, k, k, n - 24, n);
		}
	}
	const geo = new T.BufferGeometry();
	geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();
	mesh(p, geo, color);
}
function face(p: T.Group, open: boolean) {
	profile(p, skin, [
		[-0.48, 0.01, 0.01],
		[-0.44, 0.2, 0.17],
		[-0.33, 0.324, 0.286],
		[-0.18, 0.39, 0.33],
		[-0.035, 0.406, 0.34],
		[0.04, 0.386, 0.333],
		[0.17, 0.35, 0.291],
		[0.31, 0.27, 0.222],
		[0.385, 0.145, 0.145],
		[0.41, 0.03, 0.025],
	]);
	ball(p, hair, -0.224, -0.083, 0, 0.33, 1.08, 1.09);
	ball(p, hair, -0.359, 0.117, 0, 0.219, 1.02, 1.41);
	for (let i = 0; i < 8; i++) {
		const z = (i - 3.5) * 0.077;
		ball(
			p,
			hair,
			-0.32 + Math.abs(z) * 0.21,
			0.297 - z * z * 1.83,
			z,
			0.114,
			1.12,
			0.8,
		).rotation.z = 0.28;
	}
	for (const s of [-1, 1]) {
		ball(p, skin, 0.028, 0, s * 0.33, 0.079, 1.31, 0.47);
		ball(p, hair, -0.09, 0.049, s * 0.316, 0.092, 1.58, 0.33);
		const z = s * 0.146;
		tube(
			p,
			hair,
			[
				[-0.106, 0.379, z * 0.51],
				[-0.121, 0.368, z],
				[-0.094, 0.33, z * 1.47],
			],
			0.016,
			8,
		);
		tube(
			p,
			hair,
			[
				[-0.025, 0.392, z * 0.58],
				[-0.016, 0.366, z],
				[-0.029, 0.344, z * 1.38],
			],
			0.011,
			8,
		);
		if (open) ball(p, ink, -0.027, 0.371, z, 0.028);
	}
	ball(p, skin, 0.066, 0.384, 0, 0.059, 1.39, 0.76).rotation.z = -0.42;
	tube(
		p,
		0x923f33,
		[
			[0.206, 0.319, -0.084],
			[0.211, 0.332, 0],
			[0.206, 0.319, 0.084],
		],
		0.014,
		9,
	);
}
function hand(p: T.Object3D, wrist: Point, elbow: Point, s: number) {
	const palm = group(p, ...wrist);
	palm.quaternion.setFromUnitVectors(
		new T.Vector3(1, 0, 0),
		new T.Vector3(...wrist).sub(new T.Vector3(...elbow)).normalize(),
	);
	ball(palm, skin, 0.096, 0, 0, 0.133, 0.52, 0.86);
	for (let i = 0; i < 4; i++) {
		const z = (i - 1.5) * 0.052;
		rod(
			palm,
			skin,
			[0.143, 0, z],
			[0.34 - 0.022 * Math.abs(i - 1), -0.026, z * 1.1],
			0.031,
			0.022,
		);
	}
	rod(
		palm,
		skin,
		[0.058, 0, -s * 0.078],
		[0.203, 0.006, -s * 0.151],
		0.046,
		0.029,
	);
}
function arm(p: T.Group, s: number, side: boolean, sea: boolean) {
	const near = s === 1;
	const shoulder: Point = side
		? [-1.16, 0.54 - s * 0.435, 0]
		: [-1.16, 0.39, s * 0.544];
	const elbow: Point = side
		? near
			? [-1.14, 0.107, 0.899]
			: [-1.03, 0.68, 0.886]
		: [-0.41, 0.224, s * (sea ? 1.12 : 0.88)];
	const wrist: Point = side
		? near
			? [-1.92, 0.057, 0.96]
			: [-1.676, 0.215, 0.487]
		: [0.35, 0.122, s * (sea ? 1.34 : 0.83)];
	const seam = new T.Vector3(...shoulder)
		.lerp(new T.Vector3(...elbow), 0.64)
		.toArray();
	ball(p, cloth, ...shoulder, 0.218);
	rod(p, cloth, shoulder, seam, 0.215, 0.181);
	rod(p, skin, seam, elbow, 0.151, 0.127);
	ball(p, skin, ...elbow, 0.132);
	rod(p, skin, elbow, wrist, 0.131, 0.079);
	rod(
		p,
		cuff,
		seam,
		new T.Vector3(...seam).lerp(new T.Vector3(...elbow), 0.19).toArray(),
		0.184,
		0.18,
	);
	hand(p, wrist, elbow, s);
}
function leg(p: T.Group, s: number, side: boolean) {
	const bent = side && s === -1;
	const hip: Point = side
		? [0.55, 0.52 - s * 0.233, 0]
		: [0.55, 0.335, s * 0.264];
	const knee: Point = bent ? [1.24, 0.231, 1.22] : [1.87, 0.197, s * 0.314];
	const ankle: Point = bent ? [2.48, 0.15, 0.65] : [3.18, 0.126, s * 0.332];
	if (side && !bent) {
		knee[2] = -0.19;
		ankle[2] = -0.35;
	}
	rod(p, navy, hip, knee, 0.274, 0.189);
	ball(p, navy, ...knee, 0.19);
	const calf = new T.Vector3(...knee)
		.lerp(new T.Vector3(...ankle), 0.37)
		.toArray();
	rod(p, navy, knee, calf, 0.188, 0.207);
	rod(p, navy, calf, ankle, 0.207, 0.124);
	const shoe = group(p, ...ankle);
	shoe.rotation.x = side ? 1.42 : s * 0.222;
	ball(shoe, ink, 0.055, 0.134, 0, 0.173, 1.89, 0.84);
	ball(shoe, white, 0.184, 0.131, 0, 0.065, 5.08, 2.24);
	for (let j = 0; j < 4; j++)
		rod(
			shoe,
			metal,
			[-0.11, 0.082 + j * 0.057, -0.074],
			[-0.11, 0.082 + j * 0.057, 0.074],
			0.012,
		);
}
export function person(parent: T.Object3D, pose?: string) {
	const side = pose === "recovery",
		sea = pose === "sea";
	const p = group(parent),
		body = group(p, 0, side ? 0.54 : 0.38, 0);
	if (side) body.rotation.x = Math.PI / 2;
	profile(body, cloth, [
		[-1.48, 0.1, 0.19],
		[-1.36, 0.274, 0.515],
		[-1.19, 0.347, 0.605],
		[-0.83, 0.384, 0.536],
		[-0.49, 0.348, 0.474],
		[0.02, 0.332, 0.435],
		[0.21, 0.351, 0.487],
		[0.29, 0.306, 0.451],
	]);
	profile(body, navy, [
		[0.18, 0.331, 0.455],
		[0.43, 0.347, 0.521],
		[0.62, 0.31, 0.52],
		[0.79, 0.215, 0.37],
		[0.82, 0.05, 0.06],
	]);
	profile(body, ink, [
		[0.19, 0.358, 0.488],
		[0.29, 0.358, 0.493],
	]);
	box(body, metal, 0.24, 0.359, 0, 0.095, 0.03, 0.15);
	rod(body, skin, [-1.34, 0, 0], [-1.84, 0, 0], 0.184, 0.159);
	rod(body, cuff, [-1.39, 0, 0], [-1.461, 0, 0], 0.228, 0.211);
	const head = group(body, -1.92, side ? 0.133 : 0, side ? 0.199 : 0);
	head.rotation.z = pose === "check-breathing" || side || sea ? -0.22 : 0;
	face(head, pose === "responds" || sea);
	for (const s of [-1, 1]) {
		arm(p, s, side, sea);
		leg(p, s, side);
		if (sea) {
			ball(body, 0xff5605, -0.88, 0.313, s * 0.349, 0.273, 0.98, 1.06).scale.x =
				2.61;
			box(body, white, -1.1, 0.571, s * 0.353, 0.186, 0.035, 0.275);
		}
	}
	return batchBoat(p);
}

export function rescuer(scene: T.Scene) {
	const helper = group(scene);
	const jacket = 0x155293;
	const waist = new T.Vector3(-0.82, 1.18, -1.62),
		neck = new T.Vector3(-0.82, 2.52, -0.04);
	const trunk = group(helper, ...waist.toArray());
	trunk.quaternion.setFromUnitVectors(
		new T.Vector3(-1, 0, 0),
		neck.clone().sub(waist).normalize(),
	);
	profile(trunk, jacket, [
		[-2.08, 0.14, 0.196],
		[-1.95, 0.32, 0.54],
		[-1.75, 0.355, 0.61],
		[-1.41, 0.379, 0.549],
		[-0.83, 0.354, 0.476],
		[-0.33, 0.339, 0.467],
		[0, 0.32, 0.465],
	]);
	profile(trunk, white, [
		[-0.62, 0.36, 0.484],
		[-0.51, 0.359, 0.484],
	]);
	ball(helper, navy, -0.82, 1.122, -1.62, 0.517, 0.65, 0.76);
	rod(helper, skin, neck.toArray(), [-0.82, 2.72, 0.24], 0.19, 0.175);
	const head = group(helper, -0.82, 2.71, 0.382);
	head.rotation.y = -1.57;
	head.rotation.x = 2.47;
	face(head, true);
	for (const side of [-1, 1]) {
		const x = -0.82 + side * 0.31;
		const knee: Point = [x, 0.215, -1.13];
		rod(helper, navy, [x, 1.12, -1.62], knee, 0.277, 0.221);
		ball(helper, navy, ...knee, 0.225);
		rod(helper, navy, knee, [x, 0.14, -2.16], 0.21, 0.153);
		ball(helper, ink, x, 0.179, -2.2, 0.179, 1.23, 0.89);
		const shoulder: Point = [-0.82 + side * 0.528, 2.335, -0.203];
		const elbow: Point = [
			-0.82 + side * 0.197,
			side === 1 ? 1.855 : 1.75,
			0.132,
		];
		ball(helper, jacket, ...shoulder, 0.218);
		rod(helper, jacket, shoulder, elbow, 0.218, 0.153);
		ball(helper, skin, ...elbow, 0.156);
		rod(
			helper,
			white,
			elbow,
			new T.Vector3(...elbow).lerp(new T.Vector3(...shoulder), 0.16).toArray(),
			0.162,
			0.176,
		);
	}
	batchBoat(helper);
}
