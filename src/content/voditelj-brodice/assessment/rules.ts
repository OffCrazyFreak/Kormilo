import type { ExamLevel, ICourse } from "@/content/course-types";
import { examSubjects } from "@/content/voditelj-brodice/assessment/questions";

export function examRules(course: ICourse, level: ExamLevel) {
	if (level === "A") {
		const { questions, minutes, passPercent } = course.examFormats.A;

		return {
			level,
			total: questions,
			minutes,
			percent: passPercent,
			needed: Math.ceil((questions * passPercent) / 100),
		};
	}

	const { questionsPerSubject, minutes, passPerSubject } = course.examFormats.B;
	const subjects = examSubjects(course).length;

	return {
		level,
		total: questionsPerSubject * subjects,
		minutes,
		subjects,
		perSubject: questionsPerSubject,
		needed: passPerSubject,
	};
}

export function subjectPassed(
	course: ICourse,
	level: ExamLevel,
	correct: number,
	total: number,
): boolean {
	if (level === "A") {
		return correct * 100 >= course.examFormats.A.passPercent * total;
	}

	return correct >= course.examFormats.B.passPerSubject;
}

export function examResultReason(
	course: ICourse,
	level: ExamLevel,
	passed: boolean,
) {
	if (level === "B") {
		return { key: passed ? ("passedB" as const) : ("failedB" as const) };
	}

	return passed
		? { key: "passedA" as const }
		: { key: "failedA" as const, percent: course.examFormats.A.passPercent };
}
