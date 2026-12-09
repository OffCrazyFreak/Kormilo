import type { IQuestion } from "@/content/types";

const SAMPLE_COUNT = 6;

/** Evenly spaced questions of one area, so a page shows a spread of topics and not only the first lessons. Questions with a picture are left out: they need the picture to be answered. */
export function pickSampleQuestions(
	questions: readonly IQuestion[],
	area: string,
	count: number = SAMPLE_COUNT,
): IQuestion[] {
	const candidates = questions.filter(
		(question) => question.area === area && question.media === undefined,
	);
	const shown = Math.min(count, candidates.length);
	const picked: IQuestion[] = [];

	for (let position = 0; position < shown; position += 1) {
		const question =
			candidates[Math.floor((position * candidates.length) / shown)];

		if (question) {
			picked.push(question);
		}
	}

	return picked;
}
