import type { ExamLevel, ICourse } from "@/content/course-types";
import type { AreaSlug, ExamSubjectId, IQuestion } from "@/content/types";
import { getQuestions, subjectOfArea } from "@/lib/content/course-selectors";
import { areaGroups } from "@/lib/content/question-groups";
import { seededShuffle } from "@/lib/content/seeded-shuffle";
import type {
	PracticeMode,
	SessionLength,
} from "@/lib/practice/practice-search";
import type { ISessionAnswer } from "@/lib/practice/practice-session";
import { dueIds } from "@/lib/progress/leitner";
import { measuredAttempts, weakGroups } from "@/lib/progress/metrics/accuracy";
import {
	flaggedIds,
	wrongQuestionIds,
} from "@/lib/progress/practice/practice-selectors";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IProgressState } from "@/lib/progress/progress-schema";

interface IPoolFilter {
	area?: AreaSlug;
	lesson?: string;
	subject?: ExamSubjectId;
}

export interface IPracticeContext {
	progress: Pick<
		IProgressState,
		"attempts" | "flagged" | "questionBoxes" | "hasDrivingLicence"
	>;
	/** Zagreb calendar day, for the Leitner due check. */
	today: string;
}

interface IPracticeRequest extends IPoolFilter {
	mode: PracticeMode;
	level: ExamLevel;
	length: SessionLength;
}

// The intro lesson is about getting the licence, which the exam does not ask, so its questions show up only when that lesson is picked.
// First aid works the same for a learner with a driving licence: left out unless one of its lessons is picked.
export function practicePool(
	course: ICourse,
	level: ExamLevel,
	{ area, lesson, subject }: IPoolFilter = {},
	firstAidExempt = false,
): IQuestion[] {
	const skipped = new Set(
		firstAidExempt && !course.firstAidLessonSlugs.includes(lesson ?? "")
			? course.firstAidLessonSlugs
			: [],
	);

	return getQuestions(course, { level, area })
		.filter((question) => !skipped.has(question.lesson ?? ""))
		.filter(
			(question) =>
				lesson === course.introLessonSlug ||
				question.lesson !== course.introLessonSlug,
		)
		.filter(
			(question) =>
				!subject || subjectOfArea(course, question.area) === subject,
		);
}

function onlyIn(ids: readonly string[], pool: ReadonlySet<string>): string[] {
	return ids.filter((id) => pool.has(id));
}

/** Every question the mode would offer, before the set length is applied. */
export function modeQuestionIds(
	course: ICourse,
	request: Omit<IPracticeRequest, "length">,
	{ progress, today }: IPracticeContext,
): string[] {
	const pool = practicePool(
		course,
		request.level,
		request,
		isFirstAidExempt(progress, request.level),
	);
	const ids = pool.map((question) => question.id);
	const allowed = new Set(ids);
	// The learner's own flags, mistakes and due cards stay reachable for skipped first aid.
	const savedIds = () =>
		practicePool(course, request.level, request).map((question) => question.id);

	switch (request.mode) {
		case "podrucje":
		case "mjesovito":
			return ids;

		case "pogresni":
			return onlyIn(wrongQuestionIds(progress.attempts), new Set(savedIds()));

		case "oznaceno":
			return onlyIn(flaggedIds(progress.flagged), new Set(savedIds()));

		case "ponavljanje":
			return dueIds(progress.questionBoxes, today, savedIds());

		case "slabo": {
			const weak = new Set(weakAreaSlugs(course, request.level, progress));

			return onlyIn(
				areaGroups(course, request.level, {
					firstAidExempt: isFirstAidExempt(progress, request.level),
				})
					.filter((group) => weak.has(group.id))
					.flatMap((group) => group.questionIds),
				allowed,
			);
		}
	}
}

/** The areas under the weak-answers rule, weakest first: below 70 % over the last 20 first answers, with at least 5 answers. */
export function weakAreaSlugs(
	course: ICourse,
	level: ExamLevel,
	progress: IPracticeContext["progress"],
): AreaSlug[] {
	const groups = areaGroups(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	});

	return weakGroups(groups, measuredAttempts(progress.attempts)).map(
		(group) => group.id as AreaSlug,
	);
}

export interface IPracticeExclusions {
	/** Left out while enough other questions remain, such as the ones the set before "Još 10" asked. */
	recent?: readonly string[];
	/** Always left out. */
	drop?: readonly string[];
}

/** What "Još 10" leaves out: the questions just asked, and for Pogrešni the ones just answered right, which still wait for a second session. */
export function againExclusions(
	mode: PracticeMode,
	answers: readonly ISessionAnswer[],
): IPracticeExclusions {
	return {
		recent: answers.map((answer) => answer.questionId),
		drop:
			mode === "pogresni"
				? answers
						.filter((answer) => answer.correct)
						.map((answer) => answer.questionId)
				: [],
	};
}

function withoutIds(ids: readonly string[], left: readonly string[] = []) {
	const leftOut = new Set(left);

	return ids.filter((id) => !leftOut.has(id));
}

/** The questions of one practice set in the order they are asked; flagged ones stay newest first, and a lesson's own questions come first when a lesson is picked. */
export function selectPracticeQuestions(
	course: ICourse,
	request: IPracticeRequest,
	context: IPracticeContext,
	seed: number,
	{ recent, drop }: IPracticeExclusions = {},
): IQuestion[] {
	const all = withoutIds(modeQuestionIds(course, request, context), drop);
	const fresh = withoutIds(all, recent);
	const needed = request.length === "sve" ? 1 : request.length;

	const questions = getQuestions(course, {
		ids: fresh.length >= needed ? fresh : all,
	});

	const shuffled =
		request.mode === "oznaceno" ? questions : seededShuffle(questions, seed);

	const ordered = request.lesson
		? [
				...shuffled.filter((question) => question.lesson === request.lesson),
				...shuffled.filter((question) => question.lesson !== request.lesson),
			]
		: shuffled;

	return request.length === "sve" ? ordered : ordered.slice(0, request.length);
}

/** An A learner only ever practises A; a B learner may narrow to A in the mode sheet. */
export function practiceLevel(
	learnerLevel: ExamLevel,
	chosen: ExamLevel | undefined,
): ExamLevel {
	return learnerLevel === "A" ? "A" : (chosen ?? learnerLevel);
}
