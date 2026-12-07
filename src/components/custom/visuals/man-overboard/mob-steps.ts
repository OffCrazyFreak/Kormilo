export const FALL_SIDES = ["desno", "lijevo"] as const;

export type FallSide = (typeof FALL_SIDES)[number];

export interface IPoint {
	x: number;
	y: number;
}

export interface IPose extends IPoint {
	/** Degrees clockwise from up; the wind blows from the top of the drawing. */
	heading: number;
}

export interface IMobStep {
	/** The lesson's "Redoslijed" line for this step, in its own words. */
	text: string;
	boat: IPose;
	person: IPoint;
	/** Index into TRACK of the last point the boat has passed. */
	trackEnd: number;
	buoy: boolean;
	lookout: boolean;
	mark: boolean;
	engineStopped: boolean;
}

export const SCENE_WIDTH = 320;
export const SCENE_TOP = 110;
export const SCENE_HEIGHT = 190;

/** Spot where the person went in, drawn for a fall on the right (desno) side. */
export const FALL_POINT: IPoint = { x: 166, y: 214 };

/** A rough loop, on purpose: the lesson says "u krugu", not a measured circle. */
const TRACK: IPoint[] = [
	{ x: 150, y: 240 },
	{ x: 150, y: 222 },
	{ x: 158, y: 188 },
	{ x: 186, y: 160 },
	{ x: 224, y: 150 },
	{ x: 256, y: 174 },
	{ x: 266, y: 214 },
	{ x: 246, y: 252 },
	{ x: 210, y: 270 },
	{ x: 174, y: 272 },
	{ x: 152, y: 256 },
	{ x: 149, y: 234 },
];

const BASE_STEPS: [IMobStep, ...IMobStep[]] = [
	{
		text: 'Kormilo na stranu pada i viči "Čovjek u moru!".',
		boat: { x: 158, y: 188, heading: 28 },
		person: { x: 166, y: 216 },
		trackEnd: 2,
		buoy: false,
		lookout: false,
		mark: false,
		engineStopped: false,
	},
	{
		text: "Baci kolut ili bilo što što pluta.",
		boat: { x: 186, y: 160, heading: 62 },
		person: { x: 166, y: 219 },
		trackEnd: 3,
		buoy: true,
		lookout: false,
		mark: false,
		engineStopped: false,
	},
	{
		text: "Jedna osoba samo gleda i pokazuje rukom gdje je osoba u moru i ne skida pogled s nje.",
		boat: { x: 224, y: 150, heading: 105 },
		person: { x: 167, y: 222 },
		trackEnd: 4,
		buoy: true,
		lookout: true,
		mark: false,
		engineStopped: false,
	},
	{
		text: "Označi poziciju (tipka MOB na GPS-u, ako je imaš).",
		boat: { x: 256, y: 174, heading: 155 },
		person: { x: 167, y: 225 },
		trackEnd: 5,
		buoy: true,
		lookout: true,
		mark: true,
		engineStopped: false,
	},
	{
		text: "Smanji brzinu i vrati se u krugu na mjesto pada. To je obični okret.",
		boat: { x: 210, y: 270, heading: 255 },
		person: { x: 167, y: 228 },
		trackEnd: 8,
		buoy: true,
		lookout: true,
		mark: true,
		engineStopped: false,
	},
	{
		text: "Priđi polako, po mogućnosti pramcem u vjetar i val, tako da je osoba uz bok kraj tebe.",
		boat: { x: 149, y: 234, heading: 0 },
		person: { x: 166, y: 231 },
		trackEnd: 11,
		buoy: true,
		lookout: true,
		mark: true,
		engineStopped: false,
	},
	{
		text: "Prije nego je dohvatiš, ugasi motor ili ga stavi u ler, da je vijak ne ozlijedi.",
		boat: { x: 149, y: 234, heading: 0 },
		person: { x: 166, y: 232 },
		trackEnd: 11,
		buoy: true,
		lookout: true,
		mark: true,
		engineStopped: true,
	},
];

export const STEP_COUNT = BASE_STEPS.length;

function mirrorPoint<T extends IPoint>(point: T): T {
	return { ...point, x: SCENE_WIDTH - point.x };
}

function mirrorPose(pose: IPose): IPose {
	return { ...mirrorPoint(pose), heading: -pose.heading };
}

function mirrorStep(step: IMobStep): IMobStep {
	return {
		...step,
		boat: mirrorPose(step.boat),
		person: mirrorPoint(step.person),
	};
}

/** A fall on the left is the same manoeuvre mirrored: helm to the left, loop to the left. */
export function stepAt(side: FallSide, index: number): IMobStep {
	const step = BASE_STEPS[index] ?? BASE_STEPS[0];

	return side === "desno" ? step : mirrorStep(step);
}

export function trackFor(side: FallSide): IPoint[] {
	return side === "desno" ? TRACK : TRACK.map(mirrorPoint);
}

export function fallPointFor(side: FallSide): IPoint {
	return side === "desno" ? FALL_POINT : mirrorPoint(FALL_POINT);
}
