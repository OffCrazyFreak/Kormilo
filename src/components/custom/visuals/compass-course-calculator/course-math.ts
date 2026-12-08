import type { useFormatter } from "use-intl";
import { normalizeDegrees } from "@/components/custom/visuals/shared/bearing";

const POINT_CODES = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;

/** Nearest of the eight main points, e.g. 135 is SE. */
export function pointCode(course: number): (typeof POINT_CODES)[number] {
	return POINT_CODES[Math.round(normalizeDegrees(course) / 45) % 8] ?? "N";
}

const QUADRANTS = ["I", "II", "III", "IV"] as const;

/** Quadrant I is 0 to 90, II 90 to 180 and so on; exactly 0, 90, 180 or 270 sits on a border between two. */
export function quadrantsAt(course: number): {
	first: string;
	second?: string;
} {
	const degrees = normalizeDegrees(course);

	if (degrees % 90 === 0) {
		const index = degrees / 90;

		return {
			first: QUADRANTS[(index + 3) % 4] ?? "IV",
			second: QUADRANTS[index],
		};
	}

	return { first: QUADRANTS[Math.floor(degrees / 90)] ?? "I" };
}

export function reciprocal(course: number): number {
	return normalizeDegrees(course + 180);
}

/** East variation and deviation are plus, west minus; going from chart to compass you subtract them. */
export function magneticFromTrue(
	trueCourse: number,
	variation: number,
): number {
	return normalizeDegrees(trueCourse - variation);
}

export function compassFromMagnetic(
	magneticCourse: number,
	deviation: number,
): number {
	return normalizeDegrees(magneticCourse - deviation);
}

type Formatter = ReturnType<typeof useFormatter>;

export function formatCourse(course: number, format: Formatter): string {
	const rounded = Math.round(normalizeDegrees(course) * 10) / 10;

	return `${format.number(rounded, { minimumIntegerDigits: 3, maximumFractionDigits: 1 })}°`;
}

/** Signed with E or W, the way it is printed beside the compass rose on a chart. */
export function formatCorrection(value: number, format: Formatter): string {
	if (value === 0) {
		return "0°";
	}

	const degrees = format.number(Math.abs(value), { maximumFractionDigits: 10 });

	return `${value > 0 ? "+" : "-"}${degrees}° ${value > 0 ? "E" : "W"}`;
}
