import type { useTranslations } from "use-intl";
import { formatDegrees } from "@/components/custom/visuals/chart-triangles/reading-mark";
import { normalizeDegrees } from "@/components/custom/visuals/shared/bearing";

export interface ITrianglesStep {
	title: string;
	text: string;
}

interface IRoute {
	/** The course drawn from A to B, as the lesson's example 070°. */
	course: number;
	/** Sailing back from B to A: the reading is the back course. */
	reverse: boolean;
}

export function travelBearing({ course, reverse }: IRoute): number {
	return reverse ? normalizeDegrees(course + 180) : course;
}

function backCourseSum(course: number): string {
	const back = normalizeDegrees(course + 180);

	return course < 180
		? `${course} + 180 = ${back}°`
		: `${course} - 180 = ${back}°`;
}

/** Steps in the order of the lesson block "Kurs s karte očitaš s dva trokuta". */
export function trianglesSteps(
	route: IRoute,
	t: ReturnType<typeof useTranslations<"visuals.chart-triangles">>,
): ITrianglesStep[] {
	const from = route.reverse ? "B" : "A";
	const to = route.reverse ? "A" : "B";
	const reading = formatDegrees(travelBearing(route));
	const opposite = formatDegrees(travelBearing(route) + 180);

	return [
		{
			title: t("steps.join.title"),
			text: t("steps.join.text", { from, to }),
		},
		{ title: t("steps.first.title"), text: t("steps.first.text") },
		{ title: t("steps.second.title"), text: t("steps.second.text") },
		{ title: t("steps.slide.title"), text: t("steps.slide.text") },
		{
			title: t("steps.read.title"),
			text: route.reverse
				? t("steps.read.reverse", {
						sum: backCourseSum(route.course),
						reading,
						opposite,
					})
				: t("steps.read.forward", { to, reading, opposite }),
		},
	];
}
