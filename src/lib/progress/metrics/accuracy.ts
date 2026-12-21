import type { IAttempt } from "@/lib/progress/progress-schema";

const RECENT_ANSWER_COUNT = 20;

export interface IQuestionGroup {
	id: string;
	questionIds: readonly string[];
}

interface IGroupAccuracy {
	/** First attempts in this group, all time. */
	answered: number;
	/** Share correct over the most recent first attempts, or null with none yet. */
	accuracy: number | null;
}

// Lesson checks come right after the explanation is read, so they are easy and would inflate any score that says how ready the learner is.
export function measuredAttempts(attempts: readonly IAttempt[]): IAttempt[] {
	return attempts.filter((attempt) => attempt.mode !== "check");
}

// A repeat inside the same session comes right after the explanation, so only the first answer per session measures what the learner knows.
export function firstAttempts(attempts: readonly IAttempt[]): IAttempt[] {
	const seen = new Set<string>();

	return attempts.filter((attempt) => {
		const key = `${attempt.sessionId}:${attempt.questionId}`;

		if (seen.has(key)) {
			return false;
		}

		seen.add(key);

		return true;
	});
}

export function coverage(
	attempts: readonly IAttempt[],
	questionIds: readonly string[],
): number {
	if (questionIds.length === 0) {
		return 0;
	}

	const inGroup = new Set(questionIds);
	const answered = new Set<string>();

	for (const attempt of attempts) {
		if (inGroup.has(attempt.questionId)) {
			answered.add(attempt.questionId);
		}
	}

	const seen = questionIds.filter((id) => answered.has(id)).length;

	return seen / questionIds.length;
}

export function recentAccuracy(
	attempts: readonly IAttempt[],
	questionIds: readonly string[],
	limit = RECENT_ANSWER_COUNT,
): IGroupAccuracy {
	const inGroup = new Set(questionIds);

	// Narrowing to the group first gives the same first attempts (the key includes the question) and sorts far fewer of them.
	const relevant = firstAttempts(
		attempts.filter((attempt) => inGroup.has(attempt.questionId)),
	).sort((first, second) => first.answeredAt - second.answeredAt);

	const recent = relevant.slice(-limit);

	if (recent.length === 0) {
		return { answered: 0, accuracy: null };
	}

	const correct = recent.filter((attempt) => attempt.correct).length;

	return { answered: relevant.length, accuracy: correct / recent.length };
}

export function measureQuestionGroups(
	groups: readonly IQuestionGroup[],
	attempts: readonly IAttempt[],
) {
	return groups.map(({ id, questionIds }) => ({
		id,
		...recentAccuracy(attempts, questionIds),
		coverage: coverage(attempts, questionIds),
	}));
}

interface IWeakGroup extends IGroupAccuracy {
	id: string;
	accuracy: number;
}

interface IWeakGroupOptions {
	minAnswers?: number;
	below?: number;
	limit?: number;
}

export function weakGroups(
	groups: readonly IQuestionGroup[],
	attempts: readonly IAttempt[],
	{ minAnswers = 5, below = 0.7, limit = 3 }: IWeakGroupOptions = {},
): IWeakGroup[] {
	return groups
		.map((group) => ({
			id: group.id,
			...recentAccuracy(attempts, group.questionIds),
		}))
		.filter(
			(group): group is IWeakGroup =>
				group.accuracy !== null &&
				group.answered >= minAnswers &&
				group.accuracy < below,
		)
		.sort((first, second) => first.accuracy - second.accuracy)
		.slice(0, limit);
}
