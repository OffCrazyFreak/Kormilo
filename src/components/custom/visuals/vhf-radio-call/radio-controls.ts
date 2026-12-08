export const CONTROL_IDS = [
	"volume",
	"squelch",
	"channel",
	"sixteen",
	"power",
	"dual-watch",
	"dimmer",
	"ptt",
	"distress",
] as const;

export type ControlId = (typeof CONTROL_IDS)[number];
