import { SIGNAL } from "@/components/custom/visuals/shared/visual-palette";

export const MARK_IDS = [
	"port",
	"starboard",
	"preferred-channel-starboard",
	"preferred-channel-port",
	"north",
	"east",
	"south",
	"west",
	"isolated-danger",
	"safe-water",
	"special",
	"new-danger",
] as const;

export type MarkId = (typeof MARK_IDS)[number];

export type MarkGroup =
	| "lateral"
	| "cardinal"
	| "isolated-danger"
	| "safe-water"
	| "special"
	| "new-danger";

export type BuoyShape = "can" | "cone" | "pillar";

export type Topmark =
	| "can"
	| "cone-up"
	| "cones-up"
	| "cones-down"
	| "cones-base-to-base"
	| "cones-point-to-point"
	| "two-spheres"
	| "sphere"
	| "x"
	| "cross";

/** The mark's texts are in `visuals.shared-buoy.marks.<id>`: name, color, topmark, meaning, pass. */
export interface IMark {
	id: MarkId;
	group: MarkGroup;
	shape: BuoyShape;
	/** Horizontal bands from top to bottom, or vertical stripes left to right. */
	paint: { kind: "bands" | "stripes"; colors: string[] };
	topmark: Topmark;
	topmarkColor: string;
	/** Light characteristic in international notation; `lightAlt` is the slower variant some marks use. */
	light: string;
	lightAlt?: string;
}

const { red, green, yellow, black, white, blue } = SIGNAL;

export const MARKS: Record<MarkId, IMark> = {
	port: {
		id: "port",
		group: "lateral",
		shape: "can",
		paint: { kind: "bands", colors: [red] },
		topmark: "can",
		topmarkColor: red,
		light: "Fl R 4s",
	},
	starboard: {
		id: "starboard",
		group: "lateral",
		shape: "cone",
		paint: { kind: "bands", colors: [green] },
		topmark: "cone-up",
		topmarkColor: green,
		light: "Fl G 4s",
	},
	"preferred-channel-starboard": {
		id: "preferred-channel-starboard",
		group: "lateral",
		shape: "can",
		paint: { kind: "bands", colors: [red, green, red] },
		topmark: "can",
		topmarkColor: red,
		light: "Fl(2+1) R 10s",
	},
	"preferred-channel-port": {
		id: "preferred-channel-port",
		group: "lateral",
		shape: "cone",
		paint: { kind: "bands", colors: [green, red, green] },
		topmark: "cone-up",
		topmarkColor: green,
		light: "Fl(2+1) G 10s",
	},
	north: {
		id: "north",
		group: "cardinal",
		shape: "pillar",
		paint: { kind: "bands", colors: [black, yellow] },
		topmark: "cones-up",
		topmarkColor: black,
		light: "VQ",
		lightAlt: "Q",
	},
	east: {
		id: "east",
		group: "cardinal",
		shape: "pillar",
		paint: { kind: "bands", colors: [black, yellow, black] },
		topmark: "cones-base-to-base",
		topmarkColor: black,
		light: "VQ(3) 5s",
		lightAlt: "Q(3) 10s",
	},
	south: {
		id: "south",
		group: "cardinal",
		shape: "pillar",
		paint: { kind: "bands", colors: [yellow, black] },
		topmark: "cones-down",
		topmarkColor: black,
		light: "VQ(6)+LFl 10s",
		lightAlt: "Q(6)+LFl 15s",
	},
	west: {
		id: "west",
		group: "cardinal",
		shape: "pillar",
		paint: { kind: "bands", colors: [yellow, black, yellow] },
		topmark: "cones-point-to-point",
		topmarkColor: black,
		light: "VQ(9) 10s",
		lightAlt: "Q(9) 15s",
	},
	"isolated-danger": {
		id: "isolated-danger",
		group: "isolated-danger",
		shape: "pillar",
		paint: { kind: "bands", colors: [black, red, black] },
		topmark: "two-spheres",
		topmarkColor: black,
		light: "Fl(2) W 5s",
	},
	"safe-water": {
		id: "safe-water",
		group: "safe-water",
		shape: "pillar",
		paint: { kind: "stripes", colors: [red, white, red, white] },
		topmark: "sphere",
		topmarkColor: red,
		light: "Iso W 4s",
		lightAlt: "LFl W 10s",
	},
	special: {
		id: "special",
		group: "special",
		shape: "pillar",
		paint: { kind: "bands", colors: [yellow] },
		topmark: "x",
		topmarkColor: yellow,
		light: "Fl Y 5s",
	},
	"new-danger": {
		id: "new-danger",
		group: "new-danger",
		shape: "pillar",
		paint: {
			kind: "stripes",
			colors: [blue, yellow, blue, yellow, blue, yellow],
		},
		topmark: "cross",
		topmarkColor: yellow,
		light: "OcAlBY 3s",
	},
};
