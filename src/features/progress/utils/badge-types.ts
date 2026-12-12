import type { ExamLevel, ICourse } from "@/content/course-types";
import type { IProgressState } from "@/lib/progress/progress-schema";

export interface IBadgeContext {
	progress: IProgressState;
	course: ICourse;
	level: ExamLevel;
}

/** How a progress value is written: "37 od 100" for a count, "72 % od 85 %" for a share. */
export type BadgeUnit = "count" | "percent";

export interface IBadgeProgress {
	current: number;
	goal: number;
	unit: BadgeUnit;
}

/** The value never passes its goal, so a bar and a label stay inside 100 %. */
export function badgeProgress(
	current: number,
	goal: number,
	unit: BadgeUnit = "count",
): IBadgeProgress {
	return { current: Math.min(current, goal), goal, unit };
}

export function isReached({ current, goal }: IBadgeProgress): boolean {
	return current >= goal;
}
