import { z } from "zod";
import type { IPracticeSearch } from "@/lib/practice/practice-search";
import type { IPracticeSessionState } from "@/lib/practice/practice-session";
import { PRACTICE_SNAPSHOT_PREFIX } from "@/lib/product/storage";
import { clearSnapshot, readSnapshot } from "@/lib/session/session-snapshot";

const stateSchema = z.object({
	questionIds: z.array(z.string()),
	index: z.number().int().min(0),
	selected: z.array(z.string()),
	phase: z.enum(["answering", "checked", "finished"]),
	answers: z.array(
		z.object({
			questionId: z.string(),
			selected: z.array(z.string()),
			correct: z.boolean(),
		}),
	),
	deferFeedback: z.boolean(),
}) satisfies z.ZodType<IPracticeSessionState>;

const snapshotSchema = z.object({
	sessionId: z.string(),
	state: stateSchema.refine((state) => state.index < state.questionIds.length),
});

export type IPracticeSnapshot = z.infer<typeof snapshotSchema>;

/** One set per set address, so "Promiješano" and one subject can be resumed independently. */
export function practiceSnapshotKey(search: IPracticeSearch): string {
	return `${PRACTICE_SNAPSHOT_PREFIX}${JSON.stringify(search)}`;
}

/** A finished set is not resumed: it has no question left to continue with. */
export function readPracticeSnapshot(key: string): IPracticeSnapshot | null {
	const snapshot = readSnapshot(key, snapshotSchema);

	if (snapshot?.state.phase === "finished") {
		clearSnapshot(key);

		return null;
	}

	return snapshot;
}
