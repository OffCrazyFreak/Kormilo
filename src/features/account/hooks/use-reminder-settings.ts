import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import {
	getReminderSettings,
	saveReminderSettings,
} from "@/features/account/server/reminders/reminder.functions";
import { subscribeToPush } from "@/features/account/utils/push-subscription";
import type {
	IReminderSettings,
	SaveReminderInput,
} from "@/features/account/utils/reminder-schema";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { unsubscribeFromPush } from "@/lib/pwa/push-support";
import {
	REMINDER_SETTINGS_KEY as SETTINGS_KEY,
	SUBSCRIBED_HERE_KEY,
} from "@/lib/query/reminder-query-keys";

type ReminderBase = Pick<
	SaveReminderInput,
	"timeOfDay" | "timeZone" | "locale"
>;

function browserTimeZone(): string {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export default function useReminderSettings() {
	const t = useTranslations("account.reminders");
	const locale = useAppLocale();
	const queryClient = useQueryClient();

	const settings = useQuery({
		queryKey: SETTINGS_KEY,
		queryFn: () => getReminderSettings(),
		// Dropped as soon as the card unmounts, so the next signed-in learner in this browser never sees the previous settings.
		gcTime: 0,
	});

	const save = useMutation({
		mutationFn: (input: SaveReminderInput) =>
			saveReminderSettings({ data: input }),
		onSuccess: () =>
			Promise.all([
				queryClient.invalidateQueries({ queryKey: SETTINGS_KEY }),
				queryClient.invalidateQueries({ queryKey: SUBSCRIBED_HERE_KEY }),
			]),
		onError: () => toast.error(t("failed")),
		retry: false,
	});

	// One change at a time, from the first tap until the save has settled, so the controls stay locked while a subscription is being made.
	const [busy, setBusy] = useState(false);
	const busyRef = useRef(false);

	async function exclusively(task: () => Promise<void>) {
		if (busyRef.current) {
			return;
		}

		busyRef.current = true;
		setBusy(true);

		try {
			await task();
		} finally {
			busyRef.current = false;
			setBusy(false);
		}
	}

	async function turnOff(base: ReminderBase) {
		const saved = await save.mutateAsync({ ...base, enabled: false }).then(
			() => true,
			() => false,
		);

		if (saved) {
			toast.success(t("disabled"));

			// Best effort: the reminder is already off, so a browser error must not undo that.
			await unsubscribeFromPush().catch(() => undefined);
		}

		await queryClient.invalidateQueries({ queryKey: SUBSCRIBED_HERE_KEY });
	}

	async function turnOn(base: ReminderBase, publicKey: string) {
		const result = await subscribeToPush(publicKey);

		if (result.status === "denied") {
			// With the reminder already on there is no blocked notice, so the toast is the only answer to the tap.
			toast.error(t("denied"));
			await queryClient.invalidateQueries({ queryKey: SETTINGS_KEY });

			return;
		}

		if (result.status === "failed") {
			toast.error(t("failed"));

			return;
		}

		await save
			.mutateAsync({
				...base,
				enabled: true,
				subscription: result.subscription,
			})
			.then(
				() => toast.success(t("enabled")),
				() => undefined,
			);
	}

	async function changeEnabled(enabled: boolean) {
		const current = settings.data;

		if (!current) {
			return;
		}

		const base = {
			timeOfDay: current.timeOfDay,
			// A reminder that is already on keeps its zone; the browser's zone is read only when it is switched on.
			timeZone: current.enabled ? current.timeZone : browserTimeZone(),
			locale,
		};

		if (!enabled) {
			return turnOff(base);
		}

		if (current.publicKey) {
			await turnOn(base, current.publicKey);
		}
	}

	// Read from the cache, not from the render this ran in, so a time chosen while another save was running is judged against what is saved now.
	async function changeTimeOfDay(timeOfDay: string) {
		const current = queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY);

		if (!current?.enabled || current.timeOfDay === timeOfDay) {
			return;
		}

		await save
			.mutateAsync({
				enabled: true,
				timeOfDay,
				timeZone: current.timeZone,
				locale,
			})
			.then(
				() => toast.success(t("timeSaved")),
				() => undefined,
			);
	}

	// Only the newest time matters: it waits for a save in flight instead of being dropped, and every caller waits until it is saved.
	const waitingTime = useRef<string | null>(null);
	const draining = useRef<Promise<void> | null>(null);

	async function saveWaitingTimes() {
		while (waitingTime.current !== null) {
			while (busyRef.current) {
				await new Promise((resolve) => setTimeout(resolve, 50));
			}

			const next = waitingTime.current;

			waitingTime.current = null;

			if (next !== null) {
				await exclusively(() => changeTimeOfDay(next));
			}
		}
	}

	function setTimeOfDay(timeOfDay: string): Promise<void> {
		waitingTime.current = timeOfDay;
		draining.current ??= saveWaitingTimes().finally(() => {
			draining.current = null;
		});

		return draining.current;
	}

	const cancelTimeChange = useCallback(() => {
		waitingTime.current = null;
	}, []);

	return {
		settings: settings.data,
		loading: settings.isPending,
		failed: settings.isError,
		saving: busy || save.isPending,
		setEnabled: (enabled: boolean) => exclusively(() => changeEnabled(enabled)),
		setTimeOfDay,
		cancelTimeChange,
	};
}
