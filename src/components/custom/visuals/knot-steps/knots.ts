export const KNOT_IDS = [
	"pasnjak",
	"muski",
	"zastavni",
	"vrzni",
	"sidreni",
	"osmica",
] as const;

export type KnotId = (typeof KNOT_IDS)[number];
