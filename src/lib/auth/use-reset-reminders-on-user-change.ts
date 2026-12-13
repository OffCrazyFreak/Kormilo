import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { resetReminderQueries } from "@/lib/query/clear-reminder-cache";

/** Another tab can sign in as someone else; the reminder settings cached for the previous learner must not show for the new one. */
export default function useResetRemindersOnUserChange(
	userId: string | null,
): void {
	const queryClient = useQueryClient();
	const previousUserId = useRef<string | null>(null);

	useEffect(() => {
		if (previousUserId.current !== null && previousUserId.current !== userId) {
			void resetReminderQueries(queryClient);
		}

		previousUserId.current = userId;
	}, [userId, queryClient]);
}
