import type { IAnswerOption } from "@/content/types";

export type OptionFeedback =
	"correct-chosen" | "correct-missed" | "wrong-chosen" | "neutral";

export function optionFeedback(
	option: IAnswerOption,
	selected: readonly string[],
): OptionFeedback {
	const chosen = selected.includes(option.id);

	if (option.correct) {
		return chosen ? "correct-chosen" : "correct-missed";
	}

	return chosen ? "wrong-chosen" : "neutral";
}
