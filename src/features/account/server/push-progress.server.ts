import { and, count, eq, inArray, lt, sql } from "drizzle-orm";
import {
	examSession,
	flaggedQuestion,
	lessonProgress,
	markSyncCursor,
	questionAttempt,
} from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import {
	KNOWN_LESSON_SLUGS,
	KNOWN_QUESTIONS,
	knownOptions,
} from "@/features/account/server/known-content.server";
import {
	inChunks,
	roomLeft,
	withoutStored,
} from "@/features/account/server/push-rows.server";
import {
	insertBadges,
	insertStudyDays,
} from "@/features/account/server/push-study-days.server";
import { addAttemptRows } from "@/features/account/server/sync-allowance.server";
import type {
	ISyncAttempt,
	ISyncExamSession,
	ISyncRequest,
} from "@/features/account/utils/sync-schema";

// A free account cannot grow without bound: past these counts new rows are ignored, far above anything a real learner produces.
const MAX_ATTEMPT_ROWS_PER_USER = 20_000;
const MAX_EXAM_ROWS_PER_USER = 500;

function onlyKnownQuestions<T>(record: Record<string, T>): Record<string, T> {
	return Object.fromEntries(
		Object.entries(record).filter(([questionId]) =>
			KNOWN_QUESTIONS.has(questionId),
		),
	);
}

async function insertExamSessions(
	db: AppDatabase,
	userId: string,
	sessions: readonly ISyncExamSession[],
) {
	const fresh = await withoutStored(
		sessions,
		(session) => session.id,
		async (ids) =>
			(
				await db
					.select({ id: examSession.id })
					.from(examSession)
					.where(
						and(eq(examSession.userId, userId), inArray(examSession.id, ids)),
					)
			).map((row) => row.id),
	);

	// The count scans every row of the account, so it runs only when something new could be stored.
	const [stored] =
		fresh.length === 0
			? []
			: await db
					.select({ total: count() })
					.from(examSession)
					.where(eq(examSession.userId, userId));

	const room = roomLeft(MAX_EXAM_ROWS_PER_USER, stored);

	for (const chunk of inChunks(fresh.slice(0, room))) {
		await db
			.insert(examSession)
			.values(
				chunk.map((session) => ({
					...session,
					userId,
					answers: Object.fromEntries(
						Object.entries(onlyKnownQuestions(session.answers)).map(
							([questionId, selected]) => [
								questionId,
								knownOptions(questionId, selected),
							],
						),
					),
					graded: onlyKnownQuestions(session.graded),
					startedAt: new Date(session.startedAt),
					finishedAt: new Date(session.finishedAt),
					endsAt: session.endsAt === null ? null : new Date(session.endsAt),
				})),
			)
			.onConflictDoNothing();
	}
}

// A client could name another learner's exam id, so an attempt links only to an exam this user owns.
async function ownedExamIds(
	db: AppDatabase,
	userId: string,
	attempts: readonly ISyncAttempt[],
): Promise<Set<string>> {
	const claimed = [
		...new Set(
			attempts
				.filter((attempt) => attempt.mode === "exam")
				.map((attempt) => attempt.sessionId),
		),
	];

	const owned = new Set<string>();

	for (const chunk of inChunks(claimed)) {
		const rows = await db
			.select({ id: examSession.id })
			.from(examSession)
			.where(
				and(eq(examSession.userId, userId), inArray(examSession.id, chunk)),
			);

		for (const row of rows) {
			owned.add(row.id);
		}
	}

	return owned;
}

async function countAttempts(db: AppDatabase, userId: string) {
	const [stored] = await db
		.select({ total: count() })
		.from(questionAttempt)
		.where(eq(questionAttempt.userId, userId));

	return stored?.total ?? 0;
}

async function insertAttempts(
	db: AppDatabase,
	userId: string,
	sent: readonly ISyncAttempt[],
	attemptRows: number | null,
): Promise<number> {
	// Answers to questions that are not in the course carry nothing a learner could have produced.
	const fresh = await withoutStored(
		sent.filter((attempt) => KNOWN_QUESTIONS.has(attempt.questionId)),
		(attempt) => attempt.id,
		async (ids) =>
			(
				await db
					.select({ id: questionAttempt.id })
					.from(questionAttempt)
					.where(
						and(
							eq(questionAttempt.userId, userId),
							inArray(questionAttempt.id, ids),
						),
					)
			).map((row) => row.id),
	);

	if (fresh.length === 0) {
		return 0;
	}

	const total = attemptRows ?? (await countAttempts(db, userId));
	const attempts = fresh.slice(
		0,
		roomLeft(MAX_ATTEMPT_ROWS_PER_USER, { total }),
	);

	const examIds = await ownedExamIds(db, userId, attempts);
	let inserted = 0;

	for (const chunk of inChunks(attempts)) {
		const rows = await db
			.insert(questionAttempt)
			.values(
				chunk.map((attempt) => ({
					id: attempt.id,
					userId,
					questionId: attempt.questionId,
					sessionId: attempt.sessionId,
					examSessionId: examIds.has(attempt.sessionId)
						? attempt.sessionId
						: null,
					correct: attempt.correct,
					selectedOptionIds: knownOptions(attempt.questionId, attempt.selected),
					mode: attempt.mode,
					answeredAt: new Date(attempt.answeredAt),
				})),
			)
			.onConflictDoNothing()
			.returning({ id: questionAttempt.id });

		inserted += rows.length;
	}

	if (inserted > 0 || attemptRows === null) {
		await addAttemptRows(db, userId, total, inserted);
	}

	return inserted;
}

async function applyLessons(
	db: Pick<AppDatabase, "insert" | "delete">,
	userId: string,
	{ lessonsAdded, lessonsRemoved }: ISyncRequest,
) {
	const knownLessons = Object.entries(lessonsAdded).filter(([slug]) =>
		KNOWN_LESSON_SLUGS.has(slug),
	);

	for (const chunk of inChunks(knownLessons)) {
		await db
			.insert(lessonProgress)
			.values(
				chunk.map(([lessonSlug, completedAt]) => ({
					userId,
					lessonSlug,
					completedAt: new Date(completedAt),
				})),
			)
			// Two devices that finished the same lesson keep the earlier time.
			.onConflictDoUpdate({
				target: [lessonProgress.userId, lessonProgress.lessonSlug],
				set: {
					completedAt: sql`min(${lessonProgress.completedAt}, excluded.completed_at)`,
				},
			});
	}

	const removed = lessonsRemoved.filter(
		(slug) => !Object.hasOwn(lessonsAdded, slug),
	);

	for (const chunk of inChunks(removed)) {
		await db
			.delete(lessonProgress)
			.where(
				and(
					eq(lessonProgress.userId, userId),
					inArray(lessonProgress.lessonSlug, chunk),
				),
			);
	}
}

async function applyFlags(
	db: Pick<AppDatabase, "insert" | "delete">,
	userId: string,
	{ flaggedAdded, flaggedRemoved }: ISyncRequest,
) {
	const knownFlags = Object.entries(flaggedAdded).filter(([questionId]) =>
		KNOWN_QUESTIONS.has(questionId),
	);

	for (const chunk of inChunks(knownFlags)) {
		await db
			.insert(flaggedQuestion)
			.values(
				chunk.map(([questionId, createdAt]) => ({
					userId,
					questionId,
					createdAt: new Date(createdAt),
				})),
			)
			.onConflictDoNothing();
	}

	const removed = flaggedRemoved.filter(
		(id) => !Object.hasOwn(flaggedAdded, id),
	);

	for (const chunk of inChunks(removed)) {
		await db
			.delete(flaggedQuestion)
			.where(
				and(
					eq(flaggedQuestion.userId, userId),
					inArray(flaggedQuestion.questionId, chunk),
				),
			);
	}
}

async function applyMarks(
	db: AppDatabase,
	userId: string,
	request: ISyncRequest,
) {
	const batch = request.markBatch;
	if (!batch) {
		await applyLessons(db, userId, request);
		await applyFlags(db, userId, request);
		return;
	}

	// A lost reply can arrive after a second device has undone these edits.
	await db.transaction(async (tx) => {
		const [claimed] = await tx
			.insert(markSyncCursor)
			.values({ userId, browserId: batch.browserId, sequence: batch.sequence })
			.onConflictDoUpdate({
				target: [markSyncCursor.userId, markSyncCursor.browserId],
				set: { sequence: batch.sequence },
				setWhere: lt(markSyncCursor.sequence, batch.sequence),
			})
			.returning({ sequence: markSyncCursor.sequence });
		if (!claimed) return;

		await applyLessons(tx, userId, request);
		await applyFlags(tx, userId, request);
	});
}

/** Writes the device's changes; every step is idempotent, so a retry or a second tab sending the same rows changes nothing. Returns the attempts that were new. */
export async function pushProgress(
	db: AppDatabase,
	userId: string,
	request: ISyncRequest,
	attemptRows: number | null,
): Promise<number> {
	await insertExamSessions(db, userId, request.examSessions);

	const insertedAttempts = await insertAttempts(
		db,
		userId,
		request.attempts,
		attemptRows,
	);

	await applyMarks(db, userId, request);
	await insertStudyDays(db, userId, request.studyDays);
	await insertBadges(db, userId, request.badges);

	return insertedAttempts;
}
