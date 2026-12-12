import type { ReadinessSubjectId } from "@/content/voditelj-brodice/subjects";
import {
	badgeProgress,
	type IBadgeContext,
	type IBadgeProgress,
} from "@/features/progress/utils/badge-types";
import { subjectStanding } from "@/features/progress/utils/subject-standing";
import { subjectGroups } from "@/lib/content/question-groups";
import { measuredAttempts } from "@/lib/progress/accuracy";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IAttempt, IProgressState } from "@/lib/progress/progress-schema";

const FIRST_TRY_GOAL = 25;

const FIXED_MISTAKES_GOAL = 20;

const TOP_BOX_GOAL = 30;

const MASTER_MIN_QUESTIONS = 15;

const MASTER_ACCURACY_GOAL = 85;

function oldestFirst(attempts: readonly IAttempt[]): IAttempt[] {
	return [...attempts].sort(
		(first, second) => first.answeredAt - second.answeredAt,
	);
}

/** Questions whose very first measured answer was right; a lesson check follows the explanation, so it does not count. */
export function firstTryCorrect({ progress }: IBadgeContext): IBadgeProgress {
	const first = new Map<string, boolean>();

	for (const attempt of oldestFirst(measuredAttempts(progress.attempts))) {
		if (!first.has(attempt.questionId)) {
			first.set(attempt.questionId, attempt.correct);
		}
	}

	const correct = [...first.values()].filter(Boolean).length;

	return badgeProgress(correct, FIRST_TRY_GOAL);
}

// The right answer has to come in a later set than the mistake, because a repeat right after the explanation proves little.
function fixedMistakes(progress: IProgressState): number {
	const byQuestion = Map.groupBy(
		oldestFirst(measuredAttempts(progress.attempts)),
		(attempt) => attempt.questionId,
	);

	let fixed = 0;

	for (const attempts of byQuestion.values()) {
		const mistake = attempts.findIndex((attempt) => !attempt.correct);

		const mistakeAttempt = attempts[mistake];

		if (
			mistakeAttempt &&
			attempts
				.slice(mistake + 1)
				.some(
					(attempt) =>
						attempt.correct && attempt.sessionId !== mistakeAttempt.sessionId,
				)
		) {
			fixed += 1;
		}
	}

	return fixed;
}

export function mistakesFixed({ progress }: IBadgeContext): IBadgeProgress {
	return badgeProgress(fixedMistakes(progress), FIXED_MISTAKES_GOAL);
}

// Box 3 is the last Leitner box; an item gets there only by two right answers on different days.
export function topBoxItems({ progress }: IBadgeContext): IBadgeProgress {
	const inTopBox = [
		...Object.values(progress.questionBoxes),
		...Object.values(progress.cardBoxes),
	].filter((entry) => entry.box === 3).length;

	return badgeProgress(inTopBox, TOP_BOX_GOAL);
}

// The window of 20 can hold a lucky streak, so the badge also needs enough different questions in the subject.
export function subjectMaster(subject: ReadinessSubjectId) {
	return function subjectMasterProgress({
		progress,
		course,
		level,
	}: IBadgeContext): IBadgeProgress {
		const group = subjectGroups(course, level, {
			firstAidExempt: isFirstAidExempt(progress, level),
		}).find((candidate) => candidate.id === subject);

		const { distinct, accuracy } = subjectStanding(
			measuredAttempts(progress.attempts),
			group?.questionIds ?? [],
		);

		if (distinct < MASTER_MIN_QUESTIONS || accuracy === null) {
			return badgeProgress(distinct, MASTER_MIN_QUESTIONS);
		}

		// Rounded down, so "85 %" on the label never sits next to a locked badge.
		return badgeProgress(
			Math.floor(accuracy * 100 + 1e-9),
			MASTER_ACCURACY_GOAL,
			"percent",
		);
	};
}
