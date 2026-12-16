export interface IPoint {
	x: number;
	y: number;
}

export const SIZE = 340;
export const CENTER: IPoint = { x: SIZE / 2, y: SIZE / 2 };
export const RING_OUTER = 72;
export const RING_INNER = 60;
/** How far the course line lies from the rose centre, so the slide is exactly this long. */
export const SLIDE = 92;

/** Half the hypotenuse of the 45/45 first triangle, which is also its height. */
const HALF = 64;
/** Sliding along a 45° leg moves the triangle as far along the course as towards the rose, so it starts this far back. */
const START_SHIFT = SLIDE / 2;
const ROUTE_FROM = -100;
const ROUTE_TO = 10;

/** Unit vector of a bearing in screen coordinates, where y grows downwards. */
export function bearingVector(bearing: number): IPoint {
	const radians = (bearing * Math.PI) / 180;

	return { x: Math.sin(radians), y: -Math.cos(radians) };
}

export function toPoints(points: IPoint[]): string {
	return points.map((point) => `${point.x},${point.y}`).join(" ");
}

interface ILayout {
	/** Points from the rose centre towards the course line. */
	away: IPoint;
	start: IPoint;
	end: IPoint;
	/** First triangle, hypotenuse first, after sliding `offset` pixels towards the rose. */
	firstTriangle: (offset: number) => IPoint[];
	secondTriangle: IPoint[];
}

/**
 * Works in course coordinates: `u` along the course, `n` away from the rose centre.
 * Every corner stays within 165 px of the centre, so nothing leaves the 340 px frame at any course.
 */
export function layoutFor(bearing: number): ILayout {
	const along = bearingVector(bearing);
	const away = bearingVector(bearing - 90);

	function point(u: number, n: number): IPoint {
		return {
			x: CENTER.x + along.x * u + away.x * n,
			y: CENTER.y + along.y * u + away.y * n,
		};
	}

	return {
		away,
		start: point(ROUTE_FROM, SLIDE),
		end: point(ROUTE_TO, SLIDE),
		firstTriangle: (offset) => {
			const u = offset - START_SHIFT;
			const n = SLIDE - offset;

			return [point(u - HALF, n), point(u + HALF, n), point(u, n + HALF)];
		},
		// Its long side lies on the line of the first triangle's forward leg, where u + n stays constant.
		secondTriangle: [point(-10, 120), point(130, -20), point(29, 159)],
	};
}

/** Projects a drag in screen pixels onto the direction towards the rose and keeps it inside the slide. */
export function slideFromDrag(
	startOffset: number,
	dx: number,
	dy: number,
	away: IPoint,
): number {
	const moved = -(dx * away.x + dy * away.y);

	return Math.min(SLIDE, Math.max(0, startOffset + moved));
}

export function triangleOpening(points: IPoint[]) {
	const center = points.reduce(
		(sum, p) => ({ x: sum.x + p.x / 3, y: sum.y + p.y / 3 }),
		{ x: 0, y: 0 },
	);
	return points.map((p) => ({
		x: p.x + (center.x - p.x) * 0.52,
		y: p.y + (center.y - p.y) * 0.52,
	}));
}

export function triangleOutline(points: IPoint[]) {
	return `M${toPoints(points)}Z M${toPoints(triangleOpening(points))}Z`;
}

export const plottingTime = {
	line: 1600,
	first: 1700,
	second: 3850,
	slide: 6000,
	read: 11200,
	end: 14200,
};
export function plottingPose(ms: number) {
	function ease(start: number, length: number) {
		const t = Math.max(0, Math.min(1, (ms - start) / length));
		return t * t * (3 - 2 * t);
	}
	return {
		line: ease(0, plottingTime.line),
		first: ease(plottingTime.first, 2000),
		second: ease(plottingTime.second, 2000),
		reading: ease(plottingTime.read, 750),
	};
}
