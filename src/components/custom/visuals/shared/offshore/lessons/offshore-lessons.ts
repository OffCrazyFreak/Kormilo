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
	"cardinal-quadrant",
	"day-shapes",
	"sound-signal-player",
	"collision-situations",
	"compass-course-calculator",
	"vhf-radio-call",
	"phonetic-alphabet",
	"adriatic-winds",
	"beaufort-scale",
	"navigation-areas-map",
	"chart-triangles",
	"wind-current-arrows",
	"propeller-walk",
	"man-overboard",
	"bilge-ventilation",
	"cooling-circuit",
	"adriatic-current",
	"harbour-entry",
	"first-aid-flow",
	"pan-pan-scenarios",
]);

export function isOffshoreLesson(id: VisualId) {
	return lessons.has(id);
}
