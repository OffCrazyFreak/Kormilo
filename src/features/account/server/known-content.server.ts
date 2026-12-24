import course from "@/content/base-course";

/** The option ids of every question in the course, by question id. */
export const KNOWN_QUESTIONS: ReadonlyMap<
	string,
	ReadonlySet<string>
> = new Map(
	course.questions.map((question) => [
		question.id,
		new Set(question.options.map((option) => option.id)),
	]),
);

/** The selected options the question really has, each once. */
export function knownOptions(
	questionId: string,
	selected: readonly string[],
): string[] {
	const options = KNOWN_QUESTIONS.get(questionId);

	return [...new Set(selected)].filter((id) => options?.has(id));
}

/** The questions of these answers that are not in the course, each once. */
export function unknownQuestionIds(
	attempts: readonly { questionId: string }[],
): string[] {
	return [...new Set(attempts.map((attempt) => attempt.questionId))].filter(
		(id) => !KNOWN_QUESTIONS.has(id),
	);
}

export const KNOWN_LESSON_SLUGS: ReadonlySet<string> = new Set(
	course.lessons.map((lesson) => lesson.slug),
);
