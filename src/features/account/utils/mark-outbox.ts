import { z } from "zod";
import {
	type ISyncRequest,
	markChangesSchema,
} from "@/features/account/utils/sync-schema";
import { MARK_SYNC_PREFIX } from "@/lib/product/storage";
import type { IProgressState } from "@/lib/progress/progress-schema";
import randomId from "@/lib/random-id";

const outboxSchema = z.object({
	browserId: z.uuid(),
	sequence: z.int().nonnegative(),
	pending: z
		.object({
			changes: markChangesSchema,
			lessonsDone: markChangesSchema.shape.lessonsAdded,
			flagged: markChangesSchema.shape.flaggedAdded,
		})
		.optional(),
});

type Outbox = z.infer<typeof outboxSchema>;
const memory = new Map<string, Outbox>();

function read(key: string): Outbox | undefined {
	const cached = memory.get(key);
	if (cached) return cached;
	try {
		const raw = localStorage.getItem(key);
		return raw ? outboxSchema.safeParse(JSON.parse(raw)).data : undefined;
	} catch {
		return undefined;
	}
}

function write(key: string, value: Outbox) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
		memory.delete(key);
	} catch {
		memory.set(key, value);
	}
}

export function clearMarkOutboxes() {
	memory.clear();
	try {
		for (const key of Object.keys(localStorage)) {
			if (key.startsWith(MARK_SYNC_PREFIX)) localStorage.removeItem(key);
		}
	} catch {
		// Storage may be disabled for the visit.
	}
}

// Hold the lock through acknowledgement so two tabs never assign one number to different edits.
export async function serializeSync(
	userId: string,
	exchange: () => Promise<void>,
) {
	if (typeof navigator !== "undefined" && navigator.locks) {
		return navigator.locks.request(MARK_SYNC_PREFIX + userId, exchange);
	}
	return exchange();
}

export function prepareMarkBatch(
	userId: string,
	progress: IProgressState,
	request: ISyncRequest,
) {
	const key = MARK_SYNC_PREFIX + userId;
	const saved = read(key);
	const { lessonsAdded, lessonsRemoved, flaggedAdded, flaggedRemoved } =
		request;
	if (
		!saved?.pending &&
		!Object.keys(lessonsAdded).length &&
		!lessonsRemoved.length &&
		!Object.keys(flaggedAdded).length &&
		!flaggedRemoved.length
	) {
		return { request, sent: progress };
	}

	const browserId = saved?.browserId ?? randomId();
	const sequence = saved?.pending ? saved.sequence : (saved?.sequence ?? 0) + 1;
	const pending = saved?.pending ?? {
		changes: { lessonsAdded, lessonsRemoved, flaggedAdded, flaggedRemoved },
		lessonsDone: progress.lessonsDone,
		flagged: progress.flagged,
	};
	if (!saved?.pending) write(key, { browserId, sequence, pending });

	return {
		request: {
			...request,
			...pending.changes,
			markBatch: { userId, browserId, sequence },
		},
		sent: {
			...progress,
			lessonsDone: pending.lessonsDone,
			flagged: pending.flagged,
		},
		acknowledge() {
			const current = read(key);
			if (current?.browserId === browserId && current.sequence === sequence) {
				write(key, { browserId, sequence });
			}
		},
	};
}
