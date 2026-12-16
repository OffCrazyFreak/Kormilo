import * as T from "three";
import {
	batchBoat,
	workboat,
} from "@/components/custom/visuals/shared/offshore/fleet";
import { lighthouse } from "@/components/custom/visuals/shared/offshore/navigation";
import {
	coast,
	type ocean,
} from "@/components/custom/visuals/shared/offshore/ocean";
import { group } from "@/components/custom/visuals/shared/offshore/parts";
import { dock } from "@/components/custom/visuals/shared/offshore/seamanship";
import { islands } from "./islands";
import { shoreParts } from "./shore-parts";
import { waterfront } from "./waterfront";

const moorings = [
	["sail", -6, -10, 0.83],
	["open", -5, 1, 0.75],
	["tug", -11, -41, 0.92],
	["sail", -7, -87, 1.15],
	["fish", -11, -119, 1.1],
	["open", -9, -150, 0.8],
] as const;

function marina(world: T.Group) {
	const pier = new T.Group();
	for (const z of [5, -6, -16]) dock(pier, -10, z, 11);
	world.add(batchBoat(pier));
	for (const [kind, x, z, size] of moorings) {
		const boat = workboat(kind);
		boat.position.set(x, -0.06, z);
		boat.rotation.y = { sail: 0.32, tug: 0.62, open: 1.75, fish: 1.75 }[kind];
		boat.scale.setScalar(size);
		world.add(boat);
	}
}

export function scenery(
	scene: T.Scene,
	uniforms: ReturnType<typeof ocean>["u"],
) {
	const world = group(scene);
	const parts = shoreParts();
	coast(scene);
	islands(world, parts, uniforms);
	waterfront(parts);
	parts.install(world);
	marina(world);
	const tower = group(world, -16, 0, -109);
	tower.scale.setScalar(0.78);
	const illuminate = lighthouse(tower, uniforms);
	function signal(progress: number) {
		illuminate(progress > 7.38, "#fff4bb");
	}
	return { world, signal };
}
