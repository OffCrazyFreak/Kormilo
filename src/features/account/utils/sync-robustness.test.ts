import { describe, expect, it } from "vitest";
import { applySyncResponse } from "@/features/account/utils/apply-sync-response";
import { buildSyncRequest } from "@/features/account/utils/build-sync-request";
import {
	type ISyncResponse,
	SYNC_LIMITS,
	syncRequestSchema,
} from "@/features/account/utils/sync-schema";
import { EMPTY_PROGRESS } from "@/lib/progress/progress-schema";
import { testAttempt } from "@/lib/testing/test-attempts";

function emptyResponse(): ISyncResponse {
	return {
		profile: { targetLevel: null, examDate: null, passedAt: null },
		lessonsDone: {},
		flagged: {},
		studyDays: [],
		badges: {},
		attempts: null,
		examSessions: null,
		insertedAttempts: 0,
	};
}

describe("sync robustness", () => {
	it("leaves a damaged local attempt behind instead of blocking every sync", () => {
		const good = testAttempt({ id: "good" });
		const bad = testAttempt({ id: "x".repeat(500) });

		const request = buildSyncRequest(
			{ ...EMPTY_PROGRESS, attempts: [good, bad] },
			null,
			"u1",
			true,
		);

		expect(request.attempts.map((attempt) => attempt.id)).toEqual(["good"]);
	});

	it("sends an answer given in the same millisecond as one already on the account", () => {
		const sent = testAttempt({ id: "a1", answeredAt: 5_000 });
		const sameTime = testAttempt({ id: "a2", answeredAt: 5_000 });
		const before = { ...EMPTY_PROGRESS, attempts: [sent] };

		const { baseline } = applySyncResponse(before, {
			sent: before,
			request: buildSyncRequest(before, null, "u1", false),
			response: emptyResponse(),
			userId: "u1",
			previous: null,
		});

		const next = buildSyncRequest(
			{ ...EMPTY_PROGRESS, attempts: [sent, sameTime] },
			baseline,
			"u1",
			false,
		);

		expect(next.attempts.map((attempt) => attempt.id)).toEqual(["a2"]);
	});

	it("does not upload the answers it just pulled from the account", () => {
		const pulled = testAttempt({ id: "p1", answeredAt: Date.now() + 1e9 });
		const request = buildSyncRequest(EMPTY_PROGRESS, null, "u1", true);

		const { progress, baseline } = applySyncResponse(EMPTY_PROGRESS, {
			sent: EMPTY_PROGRESS,
			request,
			response: { ...emptyResponse(), attempts: [pulled], examSessions: [] },
			userId: "u1",
			previous: null,
		});

		const later = testAttempt({ id: "a1", answeredAt: 1_000 });
		const next = buildSyncRequest(
			{ ...progress, attempts: [...progress.attempts, later] },
			baseline,
			"u1",
			false,
		);

		expect(next.attempts.map((attempt) => attempt.id)).toEqual(["a1"]);
	});

	it("sends a long study history in parts instead of failing the size limit", () => {
		const studyDays = Array.from(
			{ length: SYNC_LIMITS.studyDays + 5 },
			(_, i) =>
				new Date(Date.UTC(2025, 0, 1) + i * 86_400_000)
					.toISOString()
					.slice(0, 10),
		);
		const progress = { ...EMPTY_PROGRESS, studyDays };
		const first = buildSyncRequest(progress, null, "u1", false);

		expect(syncRequestSchema.safeParse(first).success).toBe(true);
		expect(first.studyDays.at(-1)).toBe(studyDays.at(-1));

		const { baseline } = applySyncResponse(progress, {
			sent: progress,
			request: first,
			response: emptyResponse(),
			userId: "u1",
			previous: null,
		});

		expect(buildSyncRequest(progress, baseline, "u1", false).studyDays).toEqual(
			studyDays.slice(0, 5),
		);
	});

	it("keeps a flag set again while the request was on its way", () => {
		const sent = { ...EMPTY_PROGRESS, flagged: { q1: 1 } };
		const now = { ...EMPTY_PROGRESS, flagged: { q1: 2 } };

		const { progress } = applySyncResponse(now, {
			sent,
			request: buildSyncRequest(sent, null, "u1", false),
			response: emptyResponse(),
			userId: "u1",
			previous: null,
		});

		expect(progress.flagged).toEqual({ q1: 2 });
	});
});
