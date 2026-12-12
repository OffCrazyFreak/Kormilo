import type { ExamLevel, ICourse } from "@/content/course-types";
import {
	type IPracticeContext,
	weakAreaSlugs,
} from "@/lib/practice/practice-pool";

/** Titles of the weak areas, weakest first, for the card and sheet of "Slaba područja". */
export function weakAreaNames(
	course: ICourse,
	level: ExamLevel,
	progress: IPracticeContext["progress"],
): string[] {
	return weakAreaSlugs(course, level, progress).flatMap(
		(slug) => course.areas.find((area) => area.slug === slug)?.title ?? [],
	);
}
