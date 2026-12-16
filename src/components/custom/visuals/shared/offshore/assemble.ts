import * as T from "three";
import { fix, shore, streams, traditional } from "./coastal";
import { compass, radio, sound } from "./instruments";
import { adriatic } from "./lessons/basin";
import { isOffshoreLesson } from "./lessons/offshore-lessons";
import { plottingTools } from "./lessons/plotting-tools";
import { ropes } from "./lessons/ropes";
import { aid, fire } from "./lessons/safety";
import { seaState } from "./lessons/weather";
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
		model: { id },
	} = w;
	const night =
		id === "ship-lights-viewer" || id === "light-characteristic-reader";
	if (isOffshoreLesson(id)) ambience(scene, night);
	if (id === "chart-triangles") {
		light(scene);
		scene.fog = null;
		scene.background = null;
		return plottingTools(w);
	}
	const indoor =
		id === "fire-wind" && w.model.kind === "jet" ? fire(w) : studio[id]?.(w);
	if (indoor) {
		light(scene);
		scene.fog = null;
		scene.background = new T.Color(0x102e44);
		return indoor;
	}

	const wave = id === "wave-heading",
		amp = wave ? 0.52 : 0.031;
	const { u } = ocean(scene, night, amp);
	w.ocean = u;
	coast(scene, night);
	const build = atSea[id];
	if (!build) throw new Error(id);
	const view = build(w);
	return {
		...view,
		draw(frame, t) {
			u.t.value = t;
			if (frame.daylight !== undefined)
				scene.environmentIntensity = 0.1 + 0.43 * frame.daylight;
			u.wake.value = wave ? 1 : 0;
			if (id === "beaufort-scale") u.force.value = frame.value ?? 0;
			if (wave || id === "beaufort-scale")
				u.amp.value = (frame.waveHeight ?? 1.15) / 2;
			u.yaw.value = (frame.value ?? 0) * D;
			view.draw?.(frame, t);
		},
	};
}

function ambience(scene: T.Scene, night: boolean) {
	const texture = document.createElement("canvas");
	texture.width = 512;
	texture.height = 256;
	const g = texture.getContext("2d");
	if (!g) return;
	const bg = g.createLinearGradient(0, 0, 0, 256);
	const palette = night
		? ["#1b2a57", "#30456e", "#9485ac", "#173655", "#08152b"]
		: ["#328bd2", "#9edaed", "#ffc390", "#237e91", "#0b344b"];
	palette.forEach((color, index) => {
		bg.addColorStop([0, 0.34, 0.494, 0.51, 1][index] ?? 1, color);
	});
	g.fillStyle = bg;
	g.fillRect(0, 0, 512, 256);
	g.fillStyle = night ? "#b9d8ff" : "#fff3d4";
	g.fillRect(150, 85, 56, 35);
	g.fillRect(415, 62, 18, 53);
	g.fillRect(36, 102, 72, 8);
	const map = new T.CanvasTexture(texture);
	map.mapping = T.EquirectangularReflectionMapping;
	map.colorSpace = T.SRGBColorSpace;
	scene.environment = map;
	scene.environmentIntensity = night ? 0.34 : 0.53;
}
