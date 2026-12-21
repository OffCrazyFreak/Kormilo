import { A_SUBJECT_ID, type ReadinessSubjectId } from "@/content/active-course";
import type { ExamLevel, ICourse } from "@/content/course-types";
import type { IQuestion } from "@/content/types";
import { examSubjects } from "@/content/voditelj-brodice/assessment/questions";
import {
	getQuestions,
	matchesLevel,
	subjectOfArea,
} from "@/lib/content/course-selectors";
import type { IExamBlock } from "@/lib/exam/exam-types";

// The pass rule is per subject, so the exam runs in one block per subject; A is a single subject.
export function examBlocks(
	course: ICourse,
	level: ExamLevel,
	questionIds: string[],
): IExamBlock[] {
	const bySubject = new Map<ReadinessSubjectId, IQuestion[]>();

	// Ids of questions removed from the content since the exam was drawn are skipped.
	for (const question of getQuestions(course, { ids: questionIds })) {
		const subjectId: ReadinessSubjectId =
			level === "A"
				? A_SUBJECT_ID
				: (subjectOfArea(course, question.area) ?? A_SUBJECT_ID);

		bySubject.set(subjectId, [...(bySubject.get(subjectId) ?? []), question]);
	}

	let startIndex = 0;

	return [...bySubject].map(([subjectId, questions]) => {
		const block = {
			subjectId,
			label: course.subjectLabels[subjectId],
			questions,
			startIndex,
		};

		startIndex += questions.length;

		return block;
	});
}

export function playableExamBlocks(
	course: ICourse,
	{ level, questionIds }: { level: ExamLevel; questionIds: string[] },
): IExamBlock[] | undefined {
	if (new Set(questionIds).size !== questionIds.length) return;

	const blocks = examBlocks(course, level, questionIds);
	const questions = blocks.flatMap((block) => block.questions);
	if (
		questions.length !== questionIds.length ||
		questions.some((question) => !matchesLevel(question.level, level))
	)
		return;

	if (level === "A")
		return questions.length === course.examFormats.A.questions
			? blocks
			: undefined;

	const subjects = new Set<string>(examSubjects(course));
	if (!subjects.size || blocks.length !== subjects.size) return;

	return blocks.every(
		(block) =>
			block.subjectId !== A_SUBJECT_ID &&
			subjects.has(block.subjectId) &&
			block.questions.length === course.examFormats.B.questionsPerSubject,
	)
		? blocks
		: undefined;
}
