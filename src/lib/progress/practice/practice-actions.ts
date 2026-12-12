import { toStudyDay } from "@/lib/dates/study-day";
import { nextLeitnerEntry } from "@/lib/progress/leitner";
import type { IProgressState } from "@/lib/progress/progress-schema";

/** "Znam" moves an oral card up a Leitner box, "Ne znam" sends it back to box 1. */
export function gradeCard(
	progress: IProgressState,
	cardId: string,
	known: boolean,
	now: number,
): IProgressState {
	const current = progress.cardBoxes[cardId];

	const next = nextLeitnerEntry(current, known, toStudyDay(new Date(now)));

	return {
		...progress,
		cardBoxes: {
			...progress.cardBoxes,
			// An unchanged entry was not answered in a way that counts, so it keeps its time.
			[cardId]: next === current ? next : { ...next, reviewedAt: now },
		},
	};
}
