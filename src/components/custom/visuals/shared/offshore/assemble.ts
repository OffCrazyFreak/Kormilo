import * as T from "three";
import { fix, shore, streams, traditional } from "./coastal";
import { compass, radio, sound } from "./instruments";
import { ropes } from "./lessons/ropes";
import { aid, fire } from "./lessons/safety";
import { adriatic, seaState } from "./lessons/weather";
import { batteries, cylinder, equipment } from "./mechanics";
import { beacon, day, lookout, markScene } from "./navigation";
import { coast, light, ocean } from "./ocean";
import { D } from "./parts";
import { anchor, dimensions, encounter, mooring } from "./seamanship";
import type { IView, IWorld } from "./spec";

const studio: Partial<Record<IWorld["model"]["id"], (world: IWorld) => IView>> =
	{
		"four-stroke-engine": cylinder,
		"knot-steps": ropes,
		"boat-dimensions": dimensions,
		"anchoring-scope": anchor,
		"battery-wiring": batteries,
		"bilge-ventilation": equipment,
		"cooling-circuit": equipment,
		"propeller-walk": equipment,
		"first-aid-flow": aid,
		"vhf-radio-call": radio,
		"vhf-channels": radio,
		"pan-pan-scenarios": radio,
		"phonetic-alphabet": radio,
		"compass-course-calculator": compass,
		"pressure-systems": compass,
		"sound-signal-player": sound,
	};
const atSea: Partial<Record<IWorld["model"]["id"], (world: IWorld) => IView>> =
	{
		"wave-heading": seaState,
		"beaufort-scale": seaState,
		"ship-lights-viewer": lookout,
		"iala-buoy-explorer": markScene,
		"cardinal-quadrant": markScene,
		"boat-types": traditional,
		"day-shapes": day,
		"light-characteristic-reader": beacon,
		"fire-wind": fire,
		"adriatic-winds": adriatic,
		"adriatic-current": adriatic,
		"bearing-fix": fix,
		"speed-over-ground": streams,
		"wind-current-arrows": streams,
		"collision-situations": encounter,
		"harbour-entry": encounter,
		"man-overboard": encounter,
		"overtaking-zone": encounter,
		"mooring-lines": mooring,
		"coast-distance": shore,
		"navigation-areas-map": shore,
		"fuelling-order": shore,
		"manoeuvre-signals": shore,
	};
export function assemble(w: IWorld): IView {
	const {
		scene,
		model: { id, weight = 0 },
	} = w;
	const indoor =
		id === "fire-wind" && w.model.kind === "jet" ? fire(w) : studio[id]?.(w);
	if (indoor) {
		light(scene);
		scene.fog = null;
		scene.background = new T.Color(0x102e44);
		return indoor;
	}
	const night =
		id === "ship-lights-viewer" || id === "light-characteristic-reader";
	const wave = id === "wave-heading",
		amp = wave
			? 0.52
			: id === "beaufort-scale"
				? 0.018 + weight * 0.073
				: 0.031;
	const { u } = ocean(scene, night, amp);
	coast(scene, night);
	const build = atSea[id];
	if (!build) throw new Error(id);
	const view = build(w);
	return {
		...view,
		draw(frame, t) {
			u.t.value = t;
			u.wake.value = wave ? 1 : 0;
			u.yaw.value = -(frame.value ?? 0) * D;
			view.draw?.(frame, t);
		},
	};
}
