import type { ReadinessSubjectId } from "@/content/voditelj-brodice/subjects";
import {
	badgeProgress,
	type IBadgeContext,
	type IBadgeProgress,
} from "@/features/progress/utils/badge-types";
import { subjectStanding } from "@/features/progress/utils/subject-standing";
import { examPool } from "@/lib/content/exam-questions";
import { subjectGroups } from "@/lib/content/question-groups";
import { groupBy } from "@/lib/group-by";
import { ALL_DECKS, deckCards } from "@/lib/practice/flashcard-deck";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IAttempt } from "@/lib/progress/progress-schema";

const FIRST_TRY_GOAL = 25;

const FIXED_MISTAKES_GOAL = 20;

const TOP_BOX_GOAL = 30;

const MASTER_MIN_QUESTIONS = 15;

const MASTER_ACCURACY_GOAL = 85;

/** Questions whose very first measured answer was right; a lesson check follows the explanation, so it does not count. */
export function firstTryCorrect({ measured }: IBadgeContext): IBadgeProgress {
	const first = new Map<string, boolean>();

	for (const attempt of measured) {
		if (!first.has(attempt.questionId)) {
			first.set(attempt.questionId, attempt.correct);
		}
	}

	const correct = [...first.values()].filter(Boolean).length;

	return badgeProgress(correct, FIRST_TRY_GOAL);
}

// The right answer has to come in a later set than the mistake, because a repeat right after the explanation proves little.
function fixedMistakes(measured: readonly IAttempt[]): number {
	const byQuestion = groupBy(measured, (attempt) => attempt.questionId);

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

export function mistakesFixed({ measured }: IBadgeContext): IBadgeProgress {
	return badgeProgress(fixedMistakes(measured), FIXED_MISTAKES_GOAL);
}

// Box 3 is the last Leitner box; an item gets there only by two right answers on different days.
export function topBoxItems({
	progress,
	course,
	level,
}: IBadgeContext): IBadgeProgress {
	// Boxes keep ids of questions and cards that left the course or belong to the other category, which must not count.
	const known = new Set([
		...examPool(course, level).map((question) => question.id),
		...deckCards(course, level, ALL_DECKS).map((card) => card.id),
	]);

	const inTopBox = [
		...Object.entries(progress.questionBoxes),
		...Object.entries(progress.cardBoxes),
	].filter(([id, entry]) => entry.box === 3 && known.has(id)).length;

	return badgeProgress(inTopBox, TOP_BOX_GOAL);
}

// The window of 20 can hold a lucky streak, so the badge also needs enough different questions in the subject.
export function subjectMaster(subject: ReadinessSubjectId) {
	return function subjectMasterProgress({
		progress,
		course,
		level,
		measured,
		firstMeasured,
	}: IBadgeContext): IBadgeProgress {
		const group = subjectGroups(course, level, {
			firstAidExempt: isFirstAidExempt(progress, level),
		}).find((candidate) => candidate.id === subject);

		const { distinct, accuracy } = subjectStanding(
			measured,
			firstMeasured,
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
