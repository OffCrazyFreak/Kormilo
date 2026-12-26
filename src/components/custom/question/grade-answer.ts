import type { IAnswerOption } from "@/content/types";

export type OptionFeedback =
	| "correct-chosen"
	| "correct-missed"
	| "correct-skipped"
	| "wrong-chosen"
	| "neutral";

export function optionFeedback(
	option: IAnswerOption,
	selected: readonly string[],
	multiple: boolean,
): OptionFeedback {
	const chosen = selected.includes(option.id);

	if (option.correct) {
		if (chosen) {
			return "correct-chosen";
		}

		// Several answers can be right, so one left unticked must not look like a ticked one.
		return multiple ? "correct-skipped" : "correct-missed";
	}

	return chosen ? "wrong-chosen" : "neutral";
}
