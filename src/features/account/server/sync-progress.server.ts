import type { AppDatabase } from "@/db/types";
import {
	KNOWN_LESSON_SLUGS,
	KNOWN_QUESTIONS,
	unknownQuestionIds,
} from "@/features/account/server/known-content.server";
import { mergeProfile } from "@/features/account/server/merge-profile.server";
import { pushProgress } from "@/features/account/server/push-progress.server";
import {
	readAttempts,
	readExamSessions,
	readProgressSets,
} from "@/features/account/server/read-progress.server";
import { takeSyncAllowance } from "@/features/account/server/sync-allowance.server";
import type {
	ISyncRequest,
	ISyncResponse,
} from "@/features/account/utils/sync-schema";

/** Merges one device's changes into the account and returns the account's state for the device to adopt. */
export async function syncProgressForUser(
	db: AppDatabase,
	userId: string,
	request: ISyncRequest,
): Promise<ISyncResponse> {
	if (request.markBatch && request.markBatch.userId !== userId) {
		throw new Error("Sync account changed");
	}
	const attemptRows = await takeSyncAllowance(db, userId, request);
	const insertedAttempts = await pushProgress(db, userId, request, attemptRows);
	const profile = await mergeProfile(db, userId, request.profile);
	const sets = await readProgressSets(db, userId);

	const [attempts, examSessions] = request.full
		? await Promise.all([
				readAttempts(db, userId),
				readExamSessions(db, userId),
			])
		: [null, null];

	return {
		...sets,
		profile,
		attempts,
		examSessions,
		insertedAttempts,
		unknownQuestionIds: unknownQuestionIds(request.attempts),
		unknownLessonSlugs: Object.keys(request.lessonsAdded).filter(
			(slug) => !KNOWN_LESSON_SLUGS.has(slug),
		),
		unknownFlagIds: Object.keys(request.flaggedAdded).filter(
			(id) => !KNOWN_QUESTIONS.has(id),
		),
	};
}
