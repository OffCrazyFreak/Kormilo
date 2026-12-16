import type { Object3D } from "three";
import type {
	VesselId,
	vesselLights,
} from "../../../ship-lights-viewer/vessel-lights";
import { wheelhouseLayout } from "../fleet";
import { cyl, metal } from "../parts";

type Light = ReturnType<typeof vesselLights>[number];
type Mount = [x: number, y: number, z: number, base: number];

export function nightVessel(kind: VesselId) {
	if (kind.includes("sailing")) return "sail";
	if (kind === "fishing" || kind === "trawler") return "fish";
	if (kind === "towing") return "tug";
	if (kind.startsWith("power-under-") || kind === "rowing") return "open";
	return "large";
}

function mount(id: VesselId, lamp: Light): Mount {
	const hull = nightVessel(id);
	const side = Math.sign(lamp.across);
	const height = lamp.height * 5.7;
	if (hull === "open")
		return side ? [side * 0.96, 1.08, -1.46, 0.74] : [0, 2.52, -1.46, 2.4];
	if (lamp.kind === "stern" || lamp.kind === "towing") {
		return hull === "large" ? [0, 1.6, 2.74, 1.46] : [0, height, 2.84, 0.68];
	}
	if (hull === "sail")
		return side
			? [side * 0.72, 1.15, -2.16, 0.65]
			: [0, height, -0.7, height - 0.12];
	if (hull === "fish" || hull === "tug") {
		const { z, w, y: roof } = wheelhouseLayout(hull === "tug");
		return side
			? [side * w, roof + 0.67, z - 0.82, roof + 0.52]
			: [0, height, z, roof + 1.12];
	}
	return cruiserMount(id, lamp, side, height);
}

function cruiserMount(
	id: VesselId,
	lamp: Light,
	side: number,
	height: number,
): Mount {
	if (side) return [side * 0.95, 2.2, -0.87, 2.08];
	if (id === "power-12-50m") return [0, 3.14, -0.24, 3];
	if (id === "restricted" && lamp.kind === "masthead")
		return [0, 2.77, -1.78, 0.8];
	if (lamp.along === 0.8) return [0, height, -2.58, 0.81];
	if (lamp.kind === "masthead")
		return lamp.along > 0 ? [0, height, -1.78, 0.8] : [0, height, 0.97, 2];
	return [0, height, -0.24, 3];
}

export function runningLights(
	craft: Object3D,
	id: VesselId,
	lights: readonly Light[],
) {
	const posts = new Map<string, Mount>();
	const fixtures = lights.map((spec) => {
		const position = mount(id, spec);
		const [x, y, z] = position;
		const key = `${x},${z}`;
		if ((posts.get(key)?.[1] ?? 0) < y) posts.set(key, position);
		cyl(craft, metal, x, y - 0.09, z, 0.104, 0.074);
		return { spec, x, y, z };
	});
	for (const [x, y, z, base] of posts.values()) {
		cyl(craft, metal, x, (base + y) / 2, z, 0.043, y - base);
	}
	return fixtures;
}
