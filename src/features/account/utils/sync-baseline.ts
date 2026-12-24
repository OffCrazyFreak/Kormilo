import { z } from "zod";
import { clearMarkOutboxes } from "@/features/account/utils/mark-outbox";
import {
	EMPTY_SYNC_PROFILE,
	syncProfileSchema,
} from "@/features/account/utils/sync-schema";
import { SYNC_BASELINE_STORAGE_KEY } from "@/lib/product/storage";

// What the account held after the last sync from this browser; a difference from it is a change made here.
const baselineSchema = z.object({
	userId: z.string(),
	/** Ids of the stored attempts the account already holds; any other attempt is sent. */
	attemptIds: z.array(z.string()),
	examSessionIds: z.array(z.string()),
	lessons: z.array(z.string()),
	flagged: z.array(z.string()),
	studyDays: z.array(z.string()),
	badges: z.array(z.string()),
	// A baseline saved before these fields existed still parses: the account had no value for them then.
	profile: syncProfileSchema.extend({
		hasDrivingLicence: syncProfileSchema.shape.hasDrivingLicence.catch(null),
		examOffice: syncProfileSchema.shape.examOffice.catch(null),
	}),
});

export type ISyncBaseline = z.infer<typeof baselineSchema>;

export interface IBaselineStorage {
	read: () => ISyncBaseline | null;
	write: (baseline: ISyncBaseline) => void;
	clear: () => void;
}

export function emptyBaseline(userId: string): ISyncBaseline {
	return {
		userId,
		attemptIds: [],
		examSessionIds: [],
		lessons: [],
		flagged: [],
		studyDays: [],
		badges: [],
		profile: EMPTY_SYNC_PROFILE,
	};
}

// A missing or damaged baseline only means the next sync sends everything again, which the server ignores.
function baselineStorage(getStorage: () => Storage | null): IBaselineStorage {
	function storage(): Storage | null {
		try {
			return getStorage();
		} catch {
			return null;
		}
	}

	return {
		read() {
			try {
				const raw = storage()?.getItem(SYNC_BASELINE_STORAGE_KEY);
				const parsed = baselineSchema.safeParse(raw ? JSON.parse(raw) : null);

				return parsed.success ? parsed.data : null;
			} catch {
				return null;
			}
		},

		write(baseline) {
			try {
				storage()?.setItem(SYNC_BASELINE_STORAGE_KEY, JSON.stringify(baseline));
			} catch {
				// Without storage every sync is a full one; nothing is lost.
			}
		},

		clear() {
			clearMarkOutboxes();
			try {
				storage()?.removeItem(SYNC_BASELINE_STORAGE_KEY);
			} catch {
				// Nothing to clear.
			}
		},
	};
}

export const browserBaselineStorage = baselineStorage(() =>
	typeof window === "undefined" ? null : window.localStorage,
);
