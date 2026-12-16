import { type ComponentType, createElement, lazy } from "react";
import type { VisualProps } from "@/components/custom/visuals/shared/visual-props";
import type { VisualId } from "@/content/types";

type VisualComponent = ComponentType<{ props?: VisualProps }>;

interface IVisualModule<P extends object> {
	default: ComponentType<P>;
	/** Turns the free-form content props into the visual's typed props, dropping unknown keys and values. */
	fromVisualProps: (props: VisualProps | undefined) => P;
}

function lazyVisual<P extends object>(
	load: () => Promise<IVisualModule<P>>,
): VisualComponent {
	return lazy(async () => {
		const module = await load();

		// biome-ignore lint/correctness/noComponentHookFactories: React.lazy caches this adapter once per visual at module scope.
		function LoadedVisual({ props }: { props?: VisualProps }) {
			return createElement(module.default, module.fromVisualProps(props));
		}

		return { default: LoadedVisual };
	});
}

export const VISUALS: Record<VisualId, VisualComponent> = {
	"iala-buoy-explorer": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/iala-buoy-explorer/iala-buoy-explorer"
			),
	),
	"chart-dividers": lazyVisual(
		() => import("@/components/custom/visuals/chart-dividers/chart-dividers"),
	),
	"chart-reading": lazyVisual(
		() => import("@/components/custom/visuals/chart-reading/chart-reading"),
	),
	"cardinal-quadrant": lazyVisual(
		() =>
			import("@/components/custom/visuals/cardinal-quadrant/cardinal-quadrant"),
	),
	"ship-lights-viewer": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/ship-lights-viewer/ship-lights-viewer"
			),
	),
	"day-shapes": lazyVisual(
		() => import("@/components/custom/visuals/day-shapes/day-shapes"),
	),
	"sound-signal-player": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/sound-signal-player/sound-signal-player"
			),
	),
	"collision-situations": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/collision-situations/collision-situations"
			),
	),
	"compass-course-calculator": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/compass-course-calculator/compass-course-calculator"
			),
	),
	"light-characteristic-reader": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/light-characteristic-reader/light-characteristic-reader"
			),
	),
	"vhf-radio-call": lazyVisual(
		() => import("@/components/custom/visuals/vhf-radio-call/vhf-radio-call"),
	),
	"phonetic-alphabet": lazyVisual(
		() =>
			import("@/components/custom/visuals/phonetic-alphabet/phonetic-alphabet"),
	),
	"adriatic-winds": lazyVisual(
		() => import("@/components/custom/visuals/adriatic-winds/adriatic-winds"),
	),
	"beaufort-scale": lazyVisual(
		() => import("@/components/custom/visuals/beaufort-scale/beaufort-scale"),
	),
	"four-stroke-engine": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/four-stroke-engine/four-stroke-engine"
			),
	),
	"navigation-areas-map": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/navigation-areas-map/navigation-areas-map"
			),
	),
	"chart-triangles": lazyVisual(
		() => import("@/components/custom/visuals/chart-triangles/chart-triangles"),
	),
	"bearing-fix": lazyVisual(
		() => import("@/components/custom/visuals/bearing-fix/bearing-fix"),
	),
	"wind-current-arrows": lazyVisual(
		() =>
			import(
				"@/components/custom/visuals/wind-current-arrows/wind-current-arrows"
			),
	),
	"propeller-walk": lazyVisual(
		() => import("@/components/custom/visuals/propeller-walk/propeller-walk"),
	),
	"man-overboard": lazyVisual(
		() => import("@/components/custom/visuals/man-overboard/man-overboard"),
	),
	"bilge-ventilation": lazyVisual(
		() =>
			import("@/components/custom/visuals/bilge-ventilation/bilge-ventilation"),
	),
	"cooling-circuit": lazyVisual(
		() => import("@/components/custom/visuals/cooling-circuit/cooling-circuit"),
	),
	"adriatic-current": lazyVisual(
		() =>
			import("@/components/custom/visuals/adriatic-current/adriatic-current"),
	),
	"harbour-entry": lazyVisual(
		() => import("@/components/custom/visuals/harbour-entry/harbour-entry"),
	),
	"first-aid-flow": lazyVisual(
		() => import("@/components/custom/visuals/first-aid-flow/first-aid-flow"),
	),
	"pan-pan-scenarios": lazyVisual(
		() =>
			import("@/components/custom/visuals/pan-pan-scenarios/pan-pan-scenarios"),
	),
	"overtaking-zone": lazyVisual(
		() => import("@/components/custom/visuals/overtaking-zone/overtaking-zone"),
	),
	"coast-distance": lazyVisual(
		() => import("@/components/custom/visuals/coast-distance/coast-distance"),
	),
	"anchoring-scope": lazyVisual(
		() => import("@/components/custom/visuals/anchoring-scope/anchoring-scope"),
	),
	"mooring-lines": lazyVisual(
		() => import("@/components/custom/visuals/mooring-lines/mooring-lines"),
	),
	"wave-heading": lazyVisual(
		() => import("@/components/custom/visuals/wave-heading/wave-heading"),
	),
	"chart-scale": lazyVisual(
		() => import("@/components/custom/visuals/chart-scale/chart-scale"),
	),
	"speed-over-ground": lazyVisual(
		() =>
			import("@/components/custom/visuals/speed-over-ground/speed-over-ground"),
	),
	"battery-wiring": lazyVisual(
		() => import("@/components/custom/visuals/battery-wiring/battery-wiring"),
	),
	"fuelling-order": lazyVisual(
		() => import("@/components/custom/visuals/fuelling-order/fuelling-order"),
	),
	"fire-wind": lazyVisual(
		() => import("@/components/custom/visuals/fire-wind/fire-wind"),
	),
	"manoeuvre-signals": lazyVisual(
		() =>
			import("@/components/custom/visuals/manoeuvre-signals/manoeuvre-signals"),
	),
	"vhf-channels": lazyVisual(
		() => import("@/components/custom/visuals/vhf-channels/vhf-channels"),
	),
	"pressure-systems": lazyVisual(
		() =>
			import("@/components/custom/visuals/pressure-systems/pressure-systems"),
	),
	"boat-types": lazyVisual(
		() => import("@/components/custom/visuals/boat-types/boat-types"),
	),
	"boat-dimensions": lazyVisual(
		() => import("@/components/custom/visuals/boat-dimensions/boat-dimensions"),
	),
	"knot-steps": lazyVisual(
		() => import("@/components/custom/visuals/knot-steps/knot-steps"),
	),
};
