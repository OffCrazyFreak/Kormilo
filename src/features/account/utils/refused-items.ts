import type { ISyncBaseline } from "@/features/account/utils/sync-baseline";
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

// Another tab can confirm a mark before this tab sees it on the account.
function stillRefused(
	earlier: ReadonlySet<string>,
	confirmed: readonly string[] | undefined,
	latest: readonly string[] | undefined,
	held: Record<string, number>,
): string[] {
	if (!earlier.size) return [];
	const accepted = new Set([...(confirmed ?? []), ...(latest ?? [])]);
	return Array.from(earlier).filter(
		(key) => !accepted.has(key) && !Object.hasOwn(held, key),
	);
}

export function withRefused(
	earlier: IRefusedItems,
	request: ISyncRequest,
	response: ISyncResponse,
	previous: ISyncBaseline | null,
	latest: ISyncBaseline | null,
): IRefusedItems {
	return {
		attemptIds: new Set([
			...earlier.attemptIds,
			...refusedAttemptIds(request, response),
		]),
		lessons: new Set([
			...stillRefused(
				earlier.lessons,
				previous?.lessons,
				latest?.lessons,
				response.lessonsDone,
			),
			...(response.unknownLessonSlugs ??
				missingKeys(request.lessonsAdded, response.lessonsDone)),
		]),
		flagged: new Set([
			...stillRefused(
				earlier.flagged,
				previous?.flagged,
				latest?.flagged,
				response.flagged,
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
