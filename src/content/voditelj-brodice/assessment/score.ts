import type { ExamLevel, ICourse } from "@/content/course-types";
import { subjectPassed } from "@/content/voditelj-brodice/assessment/rules";
import type {
	IExamBlock,
	IExamOutcome,
	ISubjectScore,
} from "@/lib/exam/exam-types";
import { isCorrectSelection } from "@/lib/exam/grade-selection";

interface IExamScore extends IExamOutcome {
	total: number;
	subjects: ISubjectScore[];
}

/** Unanswered questions count as wrong and are not recorded as attempts. */
export function scoreExam(
	course: ICourse,
	level: ExamLevel,
	blocks: IExamBlock[],
	answers: Record<string, string[]>,
): IExamScore {
	const graded: IExamOutcome["graded"] = [];

	const subjects = blocks.map((block) => {
		let correct = 0;

		for (const question of block.questions) {
			const selected = answers[question.id] ?? [];

			if (selected.length === 0) {
				continue;
			}

			const right = isCorrectSelection(question, selected);

			graded.push({ questionId: question.id, correct: right });

			if (right) {
				correct++;
			}
		}

		const total = block.questions.length;

		return {
			subjectId: block.subjectId,
			label: block.label,
			correct,
			total,
			passed: subjectPassed(course, level, correct, total),
		};
	});

	return {
		score: subjects.reduce((sum, subject) => sum + subject.correct, 0),
		total: subjects.reduce((sum, subject) => sum + subject.total, 0),
		passed: subjects.length > 0 && subjects.every((subject) => subject.passed),
		subjects,
		graded,
		perSubject: Object.fromEntries(
			subjects.map(({ subjectId, correct, total, passed }) => [
				subjectId,
				{ correct, total, passed },
			]),
		),
	};
}
