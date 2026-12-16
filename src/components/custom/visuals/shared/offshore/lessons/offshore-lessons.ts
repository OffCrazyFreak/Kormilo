import type { VisualId } from "@/content/types";

const lessons = new Set<VisualId>([
	"wave-heading",
	"ship-lights-viewer",
	"four-stroke-engine",
	"speed-over-ground",
	"bearing-fix",
	"light-characteristic-reader",
	"iala-buoy-explorer",
	"anchoring-scope",
	"knot-steps",
	"boat-dimensions",
]);

export function isOffshoreLesson(id: VisualId) {
	return lessons.has(id);
}
