import { z } from "zod";
import {
	type ISyncRequest,
	type ISyncResponse,
	markChangesSchema,
} from "@/features/account/utils/sync-schema";
import { MARK_SYNC_PREFIX } from "@/lib/product/storage";
import type { IProgressState } from "@/lib/progress/progress-schema";
import randomId from "@/lib/random-id";

const snapshotSchema = z.object({
	lessonsDone: markChangesSchema.shape.lessonsAdded,
	flagged: markChangesSchema.shape.flaggedAdded,
});

const outboxSchema = z.object({
	browserId: z.uuid(),
	sequence: z.int().nonnegative(),
	pending: z
		.object({
			changes: markChangesSchema,
			sent: snapshotSchema,
			reply: snapshotSchema.extend({ id: z.uuid() }).optional(),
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
	const changes = saved?.pending?.changes ?? {
		lessonsAdded,
		lessonsRemoved,
		flaggedAdded,
		flaggedRemoved,
	};
	const hasEdits =
		Object.keys(changes.lessonsAdded).length > 0 ||
		changes.lessonsRemoved.length > 0 ||
		Object.keys(changes.flaggedAdded).length > 0 ||
		changes.flaggedRemoved.length > 0;
	const browserId = saved?.browserId ?? randomId();
	const sequence =
		(saved?.sequence ?? 0) + (hasEdits && !saved?.pending ? 1 : 0);
	const pending: NonNullable<Outbox["pending"]> = saved?.pending ?? {
		changes,
		sent: { lessonsDone: progress.lessonsDone, flagged: progress.flagged },
	};
	if (hasEdits && !saved?.pending) write(key, { browserId, sequence, pending });
	const applied =
		pending.reply && progress.markReplyId === pending.reply.id
			? pending.reply
			: pending.sent;
	const sent = { lessonsDone: applied.lessonsDone, flagged: applied.flagged };

	return {
		request: {
			...request,
			...pending.changes,
			full: request.full || Boolean(saved?.pending && !hasEdits),
			markBatch: hasEdits ? { userId, browserId, sequence } : undefined,
		},
		sent: { ...progress, ...sent },
		stageReply(response: ISyncResponse) {
			const id = randomId();
			const reply = {
				id,
				lessonsDone: response.lessonsDone,
				flagged: response.flagged,
			};
			write(key, {
				browserId,
				sequence,
				pending: { changes: pending.changes, sent, reply },
			});
			return id;
		},
		acknowledge() {
			const current = read(key);
			if (current?.browserId === browserId && current.sequence === sequence) {
				write(key, { browserId, sequence });
			}
		},
	};
}
