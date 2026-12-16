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
	limits?: number[];
	reach?: number;
}
export interface IFrame {
	value?: number;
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
	distance: number;
	yaw: number;
	pitch: number;
	center?: [number, number, number];
	fixed?: boolean;
	draw?: (frame: IFrame, elapsed: number) => void;
}
export interface IWorld {
	scene: Scene;
	model: IModel;
	small: boolean;
}
