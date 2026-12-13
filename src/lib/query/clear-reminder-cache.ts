import type { QueryClient } from "@tanstack/react-query";
import {
	REMINDER_SETTINGS_KEY,
	SUBSCRIBED_HERE_KEY,
} from "@/lib/query/reminder-query-keys";

const REMINDER_QUERY_KEYS = [REMINDER_SETTINGS_KEY, SUBSCRIBED_HERE_KEY];

/** Stops a reply still on its way for this learner, so it cannot land in the next learner's card. */
export async function cancelReminderQueries(
	queryClient: QueryClient,
): Promise<void> {
	await Promise.all(
		REMINDER_QUERY_KEYS.map((queryKey) =>
			queryClient.cancelQueries({ queryKey }),
		),
	);
}

/** The cached settings outlive the card for a minute so the page can open filled, hence every end of a learner's session must drop them. */
export function removeReminderQueries(queryClient: QueryClient): void {
	for (const queryKey of REMINDER_QUERY_KEYS) {
		queryClient.removeQueries({ queryKey });
	}
}

/** The signed-in learner changed (for example in another tab), so what is cached belongs to someone else: empty it and let a mounted card load the new learner's. */
export async function resetReminderQueries(
	queryClient: QueryClient,
): Promise<void> {
	await Promise.all(
		REMINDER_QUERY_KEYS.map((queryKey) =>
			queryClient.resetQueries({ queryKey }),
		),
	);
}
