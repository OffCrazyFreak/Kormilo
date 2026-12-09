import { z } from "zod";
import { clearSnapshot, readSnapshot } from "@/lib/session/session-snapshot";

const snapshotSchema = z
	.object({
		cardIds: z.array(z.string()),
		state: z.object({
			queue: z.array(z.string()),
			index: z.number().int().min(0),
			phase: z.enum(["front", "back", "summary"]),
			round: z.number().int().min(1),
			known: z.array(z.string()),
			missed: z.array(z.string()),
		}),
	})
	.refine(
		({ cardIds, state }) =>
			[...state.queue, ...state.known, ...state.missed].every((id) =>
				cardIds.includes(id),
			) &&
			state.queue.length > 0 &&
			state.index < state.queue.length,
	);

type IFlashcardSnapshot = z.infer<typeof snapshotSchema>;

export function flashcardSnapshotKey(deck: string, asAskedOnly: boolean) {
	return `oral:${deck}:${asAskedOnly}`;
}

/** The card order is saved with the round, because grading a card changes the order a new visit would build. */
export function readFlashcardSnapshot(key: string): IFlashcardSnapshot | null {
	const snapshot = readSnapshot(key, snapshotSchema);

	if (snapshot?.state.phase === "summary") {
		clearSnapshot(key);

		return null;
	}

	return snapshot;
}
