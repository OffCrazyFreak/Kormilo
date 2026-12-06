import type { IAnswerOption, IQuestion } from "@/content/types";
import { seededShuffle } from "@/lib/content/seeded-shuffle";

// FNV-1a: a stable 32-bit number from the question id, so the order never depends on when or where it is shown.
function hashId(id: string): number {
	let hash = 0x811c9dc5;

	for (let index = 0; index < id.length; index++) {
		hash ^= id.charCodeAt(index);
		hash = Math.imul(hash, 0x01000193);
	}

	return hash >>> 0;
}

/**
 * The options in the order a learner sees them. The content lists the right answer first in most questions, so
 * showing them as written taught "pick the first one"; each question now has its own fixed shuffle instead.
 * True/false keeps "Točno" before "Netočno".
 */
export function displayOptions(question: IQuestion): IAnswerOption[] {
	if (question.type === "true-false") {
		return question.options;
	}

	return seededShuffle(question.options, hashId(question.id));
}
