import { describe, expect, it } from "vitest";
import course from "@/content/voditelj-brodice";
import { subjectOfArea } from "@/lib/content/course-selectors";
import { examPool } from "@/lib/content/exam-questions";

const questionById = new Map(course.questions.map((q) => [q.id, q]));
const cardIds = new Set(course.studyCards.map((card) => card.id));

describe("recurring topics", () => {
	it("point only at questions and cards that exist", () => {
		for (const topic of course.recurringTopics) {
			for (const id of topic.questionIds) {
				expect(questionById.has(id), id).toBe(true);
			}

			for (const id of topic.cardIds) {
				expect(cardIds.has(id), id).toBe(true);
			}
		}
	});

	it("keep each topic's questions in one area and out of lecture 0", () => {
		for (const topic of course.recurringTopics) {
			const areas = new Set(
				topic.questionIds.map((id) => questionById.get(id)?.area),
			);

			expect(areas.size, topic.id).toBe(1);
			expect(
				topic.questionIds.some(
					(id) => questionById.get(id)?.lesson === course.introLessonSlug,
				),
				topic.id,
			).toBe(false);
		}
	});

	it("have enough questions for their share and share no id", () => {
		const seen = new Set<string>();

		for (const topic of course.recurringTopics) {
			expect(topic.questionIds.length, topic.id).toBeGreaterThanOrEqual(
				topic.perExam,
			);

			for (const id of [...topic.questionIds, ...topic.cardIds]) {
				expect(seen.has(id), id).toBe(false);
				seen.add(id);
			}
		}
	});

	it("leave room in every B subject for questions outside the topics", () => {
		const fixed = new Map<string, number>();
		const pool = new Set(examPool(course, "B").map((q) => q.id));

		for (const topic of course.recurringTopics) {
			const first = topic.questionIds.find((id) => pool.has(id));
			const area = first ? questionById.get(first)?.area : undefined;
			const subject = area ? subjectOfArea(course, area) : undefined;

			if (subject) {
				fixed.set(subject, (fixed.get(subject) ?? 0) + topic.perExam);
			}
		}

		for (const [subject, count] of fixed) {
			expect(count, subject).toBeLessThan(
				course.examFormats.B.questionsPerSubject,
			);
		}
	});
});
