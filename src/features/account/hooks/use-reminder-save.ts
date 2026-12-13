import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { saveReminderSettings } from "@/features/account/server/reminders/reminder.functions";
import type {
	IReminderSettings,
	SaveReminderInput,
} from "@/features/account/utils/reminder-schema";
import useAuthStatus from "@/lib/auth/use-auth-status";
import {
	REMINDER_SETTINGS_KEY as SETTINGS_KEY,
	SUBSCRIBED_HERE_KEY,
} from "@/lib/query/reminder-query-keys";

type ISavedFields = Pick<
	SaveReminderInput,
	"enabled" | "timeOfDay" | "timeZone"
>;

interface ISaveRequest {
	input: SaveReminderInput;
	id: number;
	/** The learner the save was asked for; a save whose learner has changed meanwhile is dropped. */
	userId: string | null;
}

// A save that only moves the time: on, with no new subscription.
function isTimeOnly(input: SaveReminderInput): boolean {
	return input.enabled && !input.subscription;
}

/** Optimistic, ordered saves of the reminder: the cache changes at once and a failed save puts the last saved state back. */
export default function useReminderSave() {
	const t = useTranslations("account.reminders");
	const queryClient = useQueryClient();
	const { viewer } = useAuthStatus();
	const viewerId = viewer.status === "signed-in" ? viewer.user.id : null;

	const currentUserId = useRef(viewerId);

	useEffect(() => {
		currentUserId.current = viewerId;
	}, [viewerId]);

	// Number of the newest save asked for; an older time-only save still waiting finds this and steps aside.
	const newestRequest = useRef(0);
	const pendingSaves = useRef(0);
	// A switch change leaves the saved addresses to be read again, which waits for the last queued save.
	const refreshOwed = useRef(false);
	// What the server holds for the fields a save writes, so a failed save puts back the last good state, not another unsaved one.
	const confirmed = useRef<ISavedFields | null>(null);

	const save = useMutation({
		// One save at a time and in order, so the newest choice is the one the server ends with.
		scope: { id: "reminder-save" },
		mutationFn: async ({ input, id, userId }: ISaveRequest) => {
			// Another learner is signed in now (another tab), and this save would write to their account.
			if (userId !== currentUserId.current) {
				throw new Error("The signed-in learner changed");
			}

			if (isTimeOnly(input) && isSuperseded(id)) {
				return { skipped: true };
			}

			await saveReminderSettings({ data: input });

			return { skipped: false };
		},
		onMutate: async ({ input, userId }) => {
			if (pendingSaves.current === 0) {
				confirmed.current =
					queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY) ?? null;
			}

			pendingSaves.current += 1;

			// A fetch that started earlier would land after the optimistic value and undo it.
			await queryClient.cancelQueries({ queryKey: SETTINGS_KEY });

			if (userId === currentUserId.current) {
				applySavedFields(input);
			}
		},
		onSuccess: ({ skipped }, { input }) => {
			if (!skipped) {
				confirmed.current = input;
			}
		},
		onError: (_error, { id, userId }) => {
			toast.error(t("failed"));

			// A newer save is still queued and will set the cache itself.
			if (
				id === newestRequest.current &&
				confirmed.current &&
				userId === currentUserId.current
			) {
				applySavedFields(confirmed.current);
			}
		},
		onSettled: () => {
			pendingSaves.current -= 1;
			void refreshWhenIdle();
		},
		retry: false,
	});

	function applySavedFields(fields: ISavedFields) {
		queryClient.setQueryData<IReminderSettings>(
			SETTINGS_KEY,
			(old) =>
				old && {
					...old,
					enabled: fields.enabled,
					timeOfDay: fields.timeOfDay,
					timeZone: fields.timeZone,
				},
			// Keeps the language sync from counting this write as a freshly loaded copy.
			{ updatedAt: queryClient.getQueryState(SETTINGS_KEY)?.dataUpdatedAt },
		);
	}

	// A time save is moot when a newer save exists or the reminder was switched off meanwhile.
	function isSuperseded(id: number): boolean {
		const current = queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY);

		return id !== newestRequest.current || current?.enabled === false;
	}

	function request(input: SaveReminderInput) {
		newestRequest.current += 1;

		return save.mutateAsync({
			input,
			id: newestRequest.current,
			userId: currentUserId.current,
		});
	}

	// Runs once no save is left, because a fetch beside a queued save can bring back the old state.
	function refreshAfterSwitch() {
		refreshOwed.current = true;

		return refreshWhenIdle();
	}

	async function refreshWhenIdle() {
		if (pendingSaves.current > 0 || !refreshOwed.current) {
			return;
		}

		refreshOwed.current = false;

		await Promise.all([
			queryClient.invalidateQueries({ queryKey: SETTINGS_KEY }),
			queryClient.invalidateQueries({ queryKey: SUBSCRIBED_HERE_KEY }),
		]);
	}

	return { request, refreshAfterSwitch };
}
