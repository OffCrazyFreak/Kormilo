import type { ExamLevel, ICourse } from "@/content/course-types";
import {
	firstAttempts,
	measuredAttempts,
} from "@/lib/progress/metrics/accuracy";
import type { IAttempt, IProgressState } from "@/lib/progress/progress-schema";

export interface IBadgeContext {
	progress: IProgressState;
	course: ICourse;
	level: ExamLevel;
	/** Practice and exam attempts, oldest first; worked out once so the rules do not each repeat it. */
	measured: IAttempt[];
	/** The first answer to each question per set, oldest first. */
	firstMeasured: IAttempt[];
}

export function createBadgeContext(
	progress: IProgressState,
	course: ICourse,
	level: ExamLevel,
): IBadgeContext {
	const measured = measuredAttempts(progress.attempts).sort(
		(first, second) => first.answeredAt - second.answeredAt,
	);

	return {
		progress,
		course,
		level,
		measured,
		firstMeasured: firstAttempts(measured),
	};
}

/** How a progress value is written: "37 od 100" for a count, "72 % od 85 %" for a share. */
type BadgeUnit = "count" | "percent";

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
