import type { FlowStep } from "@/components/custom/visuals/first-aid-flow/first-aid-steps";

export type NodeKind = "action" | "question" | "end";

export interface IFlowNode {
	id: string;
	kind: NodeKind;
	x: number;
	y: number;
	w: number;
	h: number;
	lines: readonly string[];
	/** Steps whose path has reached this node. */
	reachedIn: readonly FlowStep[];
}

export interface IFlowEdge {
	id: string;
	d: string;
	label?: { text: string; x: number; y: number };
	reachedIn: readonly FlowStep[];
}

const ALL_STEPS: readonly FlowStep[] = [
	"check-response",
	"responds",
	"check-breathing",
	"recovery",
	"cpr",
];

const PAST_RESPONSE: readonly FlowStep[] = [
	"check-breathing",
	"recovery",
	"cpr",
];

export const NODES: readonly IFlowNode[] = [
	{
		id: "start",
		kind: "action",
		x: 20,
		y: 6,
		w: 320,
		h: 46,
		lines: ["Mjesto je sigurno? Glasno pozovi", "i lagano protresi za ramena."],
		reachedIn: ALL_STEPS,
	},
	{
		id: "responds",
		kind: "question",
		x: 100,
		y: 78,
		w: 160,
		h: 40,
		lines: ["Reagira?"],
		reachedIn: ALL_STEPS,
	},
	{
		id: "end-responds",
		kind: "end",
		x: 280,
		y: 74,
		w: 74,
		h: 48,
		lines: ["Reagira"],
		reachedIn: ["responds"],
	},
	{
		id: "call",
		kind: "action",
		x: 20,
		y: 146,
		w: 320,
		h: 62,
		lines: [
			"Zovi 112 (na moru 195). Zabaci glavu,",
			"podigni bradu, najviše 10 s gledaj,",
			"slušaj i osjećaj.",
		],
		reachedIn: PAST_RESPONSE,
	},
	{
		id: "breathes",
		kind: "question",
		x: 90,
		y: 234,
		w: 180,
		h: 40,
		lines: ["Diše normalno?"],
		reachedIn: PAST_RESPONSE,
	},
	{
		id: "end-recovery",
		kind: "end",
		x: 8,
		y: 316,
		w: 168,
		h: 64,
		lines: ["Bočni (stabilni)", "položaj"],
		reachedIn: ["recovery"],
	},
	{
		id: "end-cpr",
		kind: "end",
		x: 184,
		y: 316,
		w: 168,
		h: 64,
		lines: ["Oživljavanje", "30 : 2"],
		reachedIn: ["cpr"],
	},
];

export const EDGES: readonly IFlowEdge[] = [
	{ id: "start-responds", d: "M180 52 V78", reachedIn: ALL_STEPS },
	{
		id: "responds-yes",
		d: "M260 98 H280",
		label: { text: "Da", x: 270, y: 92 },
		reachedIn: ["responds"],
	},
	{
		id: "responds-no",
		d: "M180 118 V146",
		label: { text: "Ne", x: 192, y: 136 },
		reachedIn: PAST_RESPONSE,
	},
	{ id: "call-breathes", d: "M180 208 V234", reachedIn: PAST_RESPONSE },
	{
		id: "breathes-yes",
		d: "M180 274 V292 H92 V316",
		label: { text: "Da", x: 112, y: 288 },
		reachedIn: ["recovery"],
	},
	{
		id: "breathes-no",
		d: "M180 274 V292 H268 V316",
		label: { text: "Ne", x: 248, y: 288 },
		reachedIn: ["cpr"],
	},
];
