import type { IQuestion } from "@/content/types";

export function isCorrectSelection(
	question: IQuestion,
	selected: readonly string[],
): boolean {
	const chosen = new Set(selected);

	return question.options.every(
		(option) => option.correct === chosen.has(option.id),
	);
}
