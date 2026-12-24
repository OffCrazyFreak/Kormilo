import { z } from "zod";
import { isBadgeId } from "@/lib/progress/badge-ids";
import { MAX_STORED_EXAM_SESSIONS } from "@/lib/progress/exam/exam-session-actions";
import { MAX_STORED_ATTEMPTS } from "@/lib/progress/progress-actions";

// Limits sit a little above what the browser store keeps, so an honest client never hits them and a bad one cannot flood the database.
export const SYNC_LIMITS = {
	attempts: MAX_STORED_ATTEMPTS + 1000,
	examSessions: MAX_STORED_EXAM_SESSIONS + 50,
	questionsPerExam: 100,
	optionsPerAnswer: 10,
	lessons: 500,
	flagged: 2000,
	studyDays: 1000,
} as const;

// Far above the badges there are, so a newer app sending more never fails; it only bounds the work on a bad request.
const MAX_SENT_BADGES = 200;

// The app makes 36-character UUIDs, and the longest course id is 32.
export const syncIdSchema = z.string().min(1).max(64);

const timeSchema = z.number().int().nonnegative().max(8.64e15);

const daySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const levelSchema = z.enum(["A", "B"]);

function limitedRecord<T>(value: z.ZodType<T, T>, max: number) {
	// The size is checked before the entries: each bad entry adds an error, and enough of them fill the server's memory.
	return z
		.custom<Record<string, T>>(
			(record) =>
				typeof record === "object" &&
				record !== null &&
				Object.keys(record).length <= max,
			{ message: `At most ${max} entries` }, // A validation message for developers. i18n-ignore
		)
		.pipe(
			z.record(syncIdSchema, value) as z.ZodType<
				Record<string, T>,
				Record<string, T>
			>,
		);
}

const selectedSchema = z.array(syncIdSchema).max(SYNC_LIMITS.optionsPerAnswer);

export const syncAttemptSchema = z.object({
	id: syncIdSchema,
	questionId: syncIdSchema,
	correct: z.boolean(),
	selected: selectedSchema,
	mode: z.enum(["practice", "exam", "check"]),
	sessionId: syncIdSchema,
	answeredAt: timeSchema,
});

const subjectResultSchema = z.object({
	correct: z.number().int().nonnegative().max(1000),
	total: z.number().int().nonnegative().max(1000),
	passed: z.boolean(),
});

/** Only finished exams sync; a running exam belongs to the device it runs on. */
export const syncExamSessionSchema = z.object({
	id: syncIdSchema,
	level: levelSchema,
	seed: z.number().int(),
	questionIds: z.array(syncIdSchema).max(SYNC_LIMITS.questionsPerExam),
	startedAt: timeSchema,
	finishedAt: timeSchema,
	endsAt: timeSchema.nullable(),
	score: z.number().int().nonnegative().max(SYNC_LIMITS.questionsPerExam),
	passed: z.boolean(),
	perSubject: limitedRecord(subjectResultSchema, 20),
	answers: limitedRecord(selectedSchema, SYNC_LIMITS.questionsPerExam),
	graded: limitedRecord(z.boolean(), SYNC_LIMITS.questionsPerExam),
});

export const syncProfileSchema = z.object({
	targetLevel: levelSchema.nullable(),
	examDate: daySchema.nullable(),
	passedAt: timeSchema.nullable(),
	hasDrivingLicence: z.boolean().nullable(),
	examOffice: z.string().min(1).max(60).nullable(),
});

export const SYNC_PROFILE_FIELDS = [
	"targetLevel",
	"examDate",
	"passedAt",
	"hasDrivingLicence",
	"examOffice",
] as const;

export const EMPTY_SYNC_PROFILE: ISyncProfile = Object.freeze({
	targetLevel: null,
	examDate: null,
	passedAt: null,
	hasDrivingLicence: null,
	examOffice: null,
});

export const markChangesSchema = z.object({
	lessonsAdded: limitedRecord(timeSchema, SYNC_LIMITS.lessons),
	lessonsRemoved: z.array(syncIdSchema).max(SYNC_LIMITS.lessons),
	flaggedAdded: limitedRecord(timeSchema, SYNC_LIMITS.flagged),
	flaggedRemoved: z.array(syncIdSchema).max(SYNC_LIMITS.flagged),
});

export function hasMarkChanges(
	request: z.infer<typeof markChangesSchema>,
): boolean {
	return (
		Object.keys(request.lessonsAdded).length > 0 ||
		request.lessonsRemoved.length > 0 ||
		Object.keys(request.flaggedAdded).length > 0 ||
		request.flaggedRemoved.length > 0
	);
}

export const syncRequestSchema = z.object({
	/** Also send back the account's attempts and exams; the first sync of a visit asks for them. */
	full: z.boolean(),

	attempts: z.array(syncAttemptSchema).max(SYNC_LIMITS.attempts),
	examSessions: z.array(syncExamSessionSchema).max(SYNC_LIMITS.examSessions),

	...markChangesSchema.shape,
	markBatch: z
		.object({
			userId: z.string().min(1).max(256),
			browserId: z.uuid(),
			sequence: z.int().positive(),
		})
		.optional(),
	studyDays: z.array(daySchema).max(SYNC_LIMITS.studyDays),
	// A badge id this server does not know, from a newer app version, is dropped instead of failing the whole sync.
	badges: limitedRecord(timeSchema, MAX_SENT_BADGES).transform((record) =>
		Object.fromEntries(Object.entries(record).filter(([id]) => isBadgeId(id))),
	),

	/** "fill" on the first sync after sign-in (the account wins, local fills its blanks); "set" for later edits, with only the changed fields. */
	profile: z.object({
		mode: z.enum(["fill", "set"]),
		values: syncProfileSchema.partial(),
	}),
});

export type ISyncRequest = z.infer<typeof syncRequestSchema>;

export type ISyncAttempt = z.infer<typeof syncAttemptSchema>;

export type ISyncExamSession = z.infer<typeof syncExamSessionSchema>;

export type ISyncProfile = z.infer<typeof syncProfileSchema>;

export interface ISyncResponse {
	profile: ISyncProfile;
	lessonsDone: Record<string, number>;
	flagged: Record<string, number>;
	studyDays: string[];
	badges: Record<string, number>;
	/** Present only for a full sync: the newest attempts and finished exams on the account. */
	attempts: ISyncAttempt[] | null;
	examSessions: ISyncExamSession[] | null;
	/** How many attempts were new to the account, for the first "Prenijeli smo" toast. */
	insertedAttempts: number;
	/** Questions of the sent answers that this server does not know, so it stored none of them; a server from before this field leaves it out. */
	unknownQuestionIds?: string[];
	/** Older servers omit these lists, so a missing mark can also mean unknown content. */
	unknownLessonSlugs?: string[];
	unknownFlagIds?: string[];
}
