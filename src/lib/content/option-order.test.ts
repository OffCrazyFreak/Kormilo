import { describe, expect, it } from "vitest";
import course from "@/content/voditelj-brodice";
import { displayOptions } from "@/lib/content/option-order";

const single = course.questions.filter(
	(question) => question.type === "single" && question.options.length === 4,
);

function correctIndexes(questions: typeof single): number[] {
	return questions.map((question) =>
		displayOptions(question).findIndex((option) => option.correct),
	);
}

describe("displayOptions", () => {
	it("gives the same order every time for one question", () => {
		const [question] = single;

		expect(question).toBeDefined();
		expect(displayOptions(question as (typeof single)[number])).toEqual(
			displayOptions(question as (typeof single)[number]),
		);
	});

	it("keeps every option, and only moves them", () => {
		for (const question of course.questions) {
			const shown = displayOptions(question).map((option) => option.id);

			expect([...shown].sort()).toEqual(
				question.options.map((option) => option.id).sort(),
			);
		}
	});

	it("keeps Točno before Netočno on true/false questions", () => {
		const trueFalse = course.questions.filter(
			(question) => question.type === "true-false",
		);

		expect(trueFalse.length).toBeGreaterThan(0);

		for (const question of trueFalse) {
			expect(displayOptions(question)).toEqual(question.options);
		}
	});

	it("no longer puts the right answer first in most four-option questions", () => {
		const indexes = correctIndexes(single);
		const first = indexes.filter((index) => index === 0).length;

		expect(first / indexes.length).toBeLessThan(0.4);
	});
});
