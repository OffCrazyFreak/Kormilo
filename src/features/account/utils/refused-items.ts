import type {
	ISyncRequest,
	ISyncResponse,
} from "@/features/account/utils/sync-schema";

/** What this browser sent and the server does not know, such as a lesson from a newer version of the course. */
export interface IRefusedItems {
	attemptIds: ReadonlySet<string>;
	lessons: ReadonlySet<string>;
	flagged: ReadonlySet<string>;
	badges: ReadonlySet<string>;
}

export const NOTHING_REFUSED: IRefusedItems = {
	attemptIds: new Set(),
	lessons: new Set(),
	flagged: new Set(),
	badges: new Set(),
};

function missingKeys(
	sent: Record<string, number>,
	held: Record<string, number>,
): string[] {
	return Object.keys(sent).filter((key) => !Object.hasOwn(held, key));
}

/** The ids of the sent answers whose question the server does not know. */
export function refusedAttemptIds(
	request: ISyncRequest,
	response: ISyncResponse,
): string[] {
	const unknown = new Set(response.unknownQuestionIds ?? []);

	return request.attempts
		.filter((attempt) => unknown.has(attempt.questionId))
		.map((attempt) => attempt.id);
}

/** Adds what this exchange refused to what earlier ones did. */
export function withRefused(
	earlier: IRefusedItems,
	request: ISyncRequest,
	response: ISyncResponse,
): IRefusedItems {
	return {
		attemptIds: new Set([
			...earlier.attemptIds,
			...refusedAttemptIds(request, response),
		]),
		lessons: new Set([
			...Array.from(earlier.lessons).filter(
				(slug) => !Object.hasOwn(response.lessonsDone, slug),
			),
			...(response.unknownLessonSlugs ??
				missingKeys(request.lessonsAdded, response.lessonsDone)),
		]),
		flagged: new Set([
			...Array.from(earlier.flagged).filter(
				(id) => !Object.hasOwn(response.flagged, id),
			),
			...(response.unknownFlagIds ??
				missingKeys(request.flaggedAdded, response.flagged)),
		]),
		badges: new Set([
			...earlier.badges,
			...missingKeys(request.badges, response.badges),
		]),
	};
}
