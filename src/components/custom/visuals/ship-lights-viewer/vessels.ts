import type { VesselId } from "@/components/custom/visuals/ship-lights-viewer/vessel-lights";

export type VesselGroup = "power-driven" | "sailing" | "special";

interface IVessel {
	group: VesselGroup;
	hull: "power" | "sail" | "small";
}

export const VESSELS: Record<VesselId, IVessel> = {
	"power-under-7m": {
		group: "power-driven",
		hull: "small",
	},
	"power-under-12m": {
		group: "power-driven",
		hull: "small",
	},
	"power-12-50m": {
		group: "power-driven",
		hull: "power",
	},
	"power-over-50m": {
		group: "power-driven",
		hull: "power",
	},
	"sailing-under-20m": {
		group: "sailing",
		hull: "sail",
	},
	"motor-sailing": {
		group: "sailing",
		hull: "sail",
	},
	rowing: {
		group: "sailing",
		hull: "small",
	},
	trawler: {
		group: "special",
		hull: "power",
	},
	fishing: {
		group: "special",
		hull: "power",
	},
	towing: {
		group: "special",
		hull: "power",
	},
	pilot: {
		group: "special",
		hull: "power",
	},
	"not-under-command": {
		group: "special",
		hull: "power",
	},
	restricted: {
		group: "special",
		hull: "power",
	},
	anchored: {
		group: "special",
		hull: "power",
	},
	aground: {
		group: "special",
		hull: "power",
	},
};
