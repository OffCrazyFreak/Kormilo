import {
	bearingFrom,
	normalizeDegrees,
} from "@/components/custom/visuals/shared/bearing";

export const SIZE = 360;
export const CENTER = SIZE / 2;

/** 22,5° abaft the beam on each side (COLREG 13(b)), as relative bearings from the other vessel's bow. */
export const SECTOR_FROM = 112.5;
export const SECTOR_TO = 247.5;

/** Half width of the band around the boundary where the angle cannot be judged for sure. */
export const EDGE_SOFTNESS = 6;

const ORBIT = 118;

export const POSITIONS = ["head-on", "crossing", "overtaking"] as const;
export type PositionId = (typeof POSITIONS)[number];

export const POSITION_ANGLES: Record<PositionId, number> = {
	"head-on": 0,
	crossing: 60,
	overtaking: 160,
};

export const OWN_KINDS = ["power", "sail"] as const;
export type OwnKind = (typeof OWN_KINDS)[number];

export type ZoneId = "overtaking" | "edge" | "ahead";

export interface IOwnPose {
	x: number;
	y: number;
	heading: number;
	/** Relative bearing of your boat as seen from the other vessel's bow, clockwise. */
	angle: number;
}

export function zoneAt(angle: number): ZoneId {
	const fromStern = Math.abs(normalizeDegrees(angle) - 180);
	const limit = 180 - SECTOR_FROM;

	if (fromStern < limit - EDGE_SOFTNESS) {
		return "overtaking";
	}

	return fromStern <= limit + EDGE_SOFTNESS ? "edge" : "ahead";
}

export function pointAt(angle: number, radius: number) {
	const radians = (angle * Math.PI) / 180;

	return {
		x: CENTER + Math.sin(radians) * radius,
		y: CENTER - Math.cos(radians) * radius,
	};
}

/** Your boat on a ring around the other vessel, heading towards it. */
export function orbitPose(angle: number): IOwnPose {
	const point = pointAt(angle, ORBIT);

	return { ...point, heading: normalizeDegrees(angle + 180), angle };
}

const LANE_X = 72;
const PASS_FROM = 150;
const PASS_TO = -150;
const CLEAR_AT = -110;

export const LANE = {
	x: CENTER + LANE_X,
	fromY: CENTER + PASS_FROM,
	toY: CENTER + PASS_TO,
};

function passOffset(progress: number): number {
	return PASS_FROM + (PASS_TO - PASS_FROM) * progress;
}

/** Your boat overtaking on a parallel lane, from astern to well ahead; `progress` runs from 0 to 1. */
export function passPose(progress: number): IOwnPose {
	const dy = passOffset(progress);

	return {
		x: CENTER + LANE_X,
		y: CENTER + dy,
		heading: 0,
		angle: bearingFrom(LANE_X, dy),
	};
}

export function passIsClear(progress: number): boolean {
	return passOffset(progress) <= CLEAR_AT;
}
