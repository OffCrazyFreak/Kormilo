import { describe, expect, it } from "vitest";
import course from "@/content/voditelj-brodice";
import { subjectOfArea } from "@/lib/content/course-selectors";
import { examPool, questionsForExam } from "@/lib/content/exam-questions";

describe("questionsForExam", () => {
	it("draws the A exam from common and A questions only", () => {
		const questions = questionsForExam(course, "A", 1);

		expect(questions).toHaveLength(course.examFormats.A.questions);
		expect(questions.every((q) => q.level !== "B")).toBe(true);
		expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
	});

	it("draws the same number of B questions from each subject", () => {
		const questions = questionsForExam(course, "B", 1);
		const perSubject = new Map<string, number>();

		for (const question of questions) {
			const subject = subjectOfArea(course, question.area) ?? "";
			perSubject.set(subject, (perSubject.get(subject) ?? 0) + 1);
		}

		expect(perSubject.size).toBe(5);
		expect([...perSubject.values()]).toEqual(
			Array(5).fill(course.examFormats.B.questionsPerSubject),
		);
		expect(questions.every((q) => q.level !== "A")).toBe(true);
	});

	it("leaves out the lecture 0 questions", () => {
		const all = [
			...questionsForExam(course, "A", 3),
			...questionsForExam(course, "B", 3),
		];

		expect(all.some((q) => q.lesson === course.introLessonSlug)).toBe(false);
	});

	it("repeats the same exam for the same seed", () => {
		const ids = (seed: number) =>
			questionsForExam(course, "B", seed).map((q) => q.id);

		expect(ids(99)).toEqual(ids(99));
		expect(ids(99)).not.toEqual(ids(100));
	});

	it("puts each recurring topic's share into every B exam", () => {
		for (const seed of [1, 2, 3, 50, 777]) {
			const ids = new Set(questionsForExam(course, "B", seed).map((q) => q.id));

			for (const topic of course.recurringTopics) {
				const drawn = topic.questionIds.filter((id) => ids.has(id));

				expect(drawn.length, `${topic.id} seed ${seed}`).toBeGreaterThanOrEqual(
					topic.perExam,
				);
			}
		}
	});

	it("puts the recurring topics that exist at level A into every A exam", () => {
		const pool = new Set(examPool(course, "A").map((q) => q.id));

		for (const seed of [1, 2, 3]) {
			const ids = new Set(questionsForExam(course, "A", seed).map((q) => q.id));

			for (const topic of course.recurringTopics) {
				const available = topic.questionIds.filter((id) => pool.has(id));
				const drawn = topic.questionIds.filter((id) => ids.has(id));

				expect(drawn.length, `${topic.id} seed ${seed}`).toBeGreaterThanOrEqual(
					Math.min(topic.perExam, available.length),
				);
			}
		}
	});

	it("does not draw the same question twice", () => {
		for (const seed of [4, 5, 6]) {
			const ids = questionsForExam(course, "B", seed).map((q) => q.id);

			expect(new Set(ids).size).toBe(ids.length);
		}
	});
});
