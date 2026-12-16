import type { Scene } from "three";
import type { VisualId } from "@/content/types";
import type { KnotId } from "../../knot-steps/knots";
import type { vesselLights } from "../../ship-lights-viewer/vessel-lights";
import type { IMark } from "../buoy/buoy-marks";

interface IPose {
	x: number;
	y: number;
	heading: number;
	kind?: string;
}
export interface IModel {
	id: VisualId;
	knot?: KnotId;
	kind?: string;
	variant?: string;
	mark?: IMark;
	shapes?: readonly string[];
	weight?: number;
	water?: number;
	wind?: number;
	tracks?: { points: { x: number; y: number }[]; giveWay: boolean }[];
	norths?: { offset: number; color: string }[];
	rescue?: {
		fall: { x: number; y: number };
		boat: { x: number; y: number };
		person: { x: number; y: number };
		lookout: boolean;
		buoy: boolean;
		mark: boolean;
		engineStopped: boolean;
	};
	limits?: number[];
	reach?: number;
}
export interface IFrame {
	radio?: {
		text: string;
		indicator: string;
		tx: boolean;
		dim?: boolean;
		on?: boolean;
		squelch?: number;
	};
	norths?: IModel["norths"];
	daylight?: number;
	elevation?: number;
	waveHeight?: number;
	onMotion?: (pitch: number, roll: number) => void;
	value?: number;
	track?: number;
	color?: string;
	lit?: boolean;
	lightSet?: ReturnType<typeof vesselLights>;
	boats?: IPose[];
	lines?: { x: number; y: number }[];
	lift?: number;
	intake?: number;
	exhaust?: number;
}
export interface IView {
	elevation?: () => number;
	distance: number;
	yaw: number;
	pitch: number;
	center?: [number, number, number];
	fixed?: boolean;
	draw?: (frame: IFrame, elapsed: number) => void;
}
export interface IWorld {
	ocean?: ReturnType<typeof import("./ocean").ocean>["u"];
	scene: Scene;
	model: IModel;
	small: boolean;
}
