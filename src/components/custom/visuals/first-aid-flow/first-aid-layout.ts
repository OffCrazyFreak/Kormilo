import type { FlowStep } from "@/components/custom/visuals/first-aid-flow/first-aid-steps";

type NodeKind = "action" | "question" | "end";

export interface IFlowNode {
	/** The box text is `visuals.first-aid-flow.nodes.<id>`, one drawn line per line break. */
	id:
		| "start"
		| "responds"
		| "end-responds"
		| "call"
		| "breathes"
		| "end-recovery"
		| "end-cpr";
	kind: NodeKind;
	x: number;
	y: number;
	w: number;
	h: number;
	/** Steps whose path has reached this node. */
	reachedIn: readonly FlowStep[];
}

interface IFlowEdge {
	id: string;
	d: string;
	label?: { answer: "yes" | "no"; x: number; y: number };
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
		reachedIn: ALL_STEPS,
	},
	{
		id: "responds",
		kind: "question",
		x: 100,
		y: 78,
		w: 160,
		h: 40,
		reachedIn: ALL_STEPS,
	},
	{
		id: "end-responds",
		kind: "end",
		x: 280,
		y: 74,
		w: 74,
		h: 48,
		reachedIn: ["responds"],
	},
	{
		id: "call",
		kind: "action",
		x: 20,
		y: 146,
		w: 320,
		h: 62,
		reachedIn: PAST_RESPONSE,
	},
	{
		id: "breathes",
		kind: "question",
		x: 90,
		y: 234,
		w: 180,
		h: 40,
		reachedIn: PAST_RESPONSE,
	},
	{
		id: "end-recovery",
		kind: "end",
		x: 8,
		y: 316,
		w: 168,
		h: 64,
		reachedIn: ["recovery"],
	},
	{
		id: "end-cpr",
		kind: "end",
		x: 184,
		y: 316,
		w: 168,
		h: 64,
		reachedIn: ["cpr"],
	},
];

export const EDGES: readonly IFlowEdge[] = [
	{ id: "start-responds", d: "M180 52 V78", reachedIn: ALL_STEPS },
	{
		id: "responds-yes",
		d: "M260 98 H280",
		label: { answer: "yes", x: 270, y: 92 },
		reachedIn: ["responds"],
	},
	{
		id: "responds-no",
		d: "M180 118 V146",
		label: { answer: "no", x: 192, y: 136 },
		reachedIn: PAST_RESPONSE,
	},
	{ id: "call-breathes", d: "M180 208 V234", reachedIn: PAST_RESPONSE },
	{
		id: "breathes-yes",
		d: "M180 274 V292 H92 V316",
		label: { answer: "yes", x: 112, y: 288 },
		reachedIn: ["recovery"],
	},
	{
		id: "breathes-no",
		d: "M180 274 V292 H268 V316",
		label: { answer: "no", x: 248, y: 288 },
		reachedIn: ["cpr"],
	},
];
