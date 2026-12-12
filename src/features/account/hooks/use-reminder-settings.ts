import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import {
	getReminderSettings,
	saveReminderSettings,
} from "@/features/account/server/reminders/reminder.functions";
import { subscribeToPush } from "@/features/account/utils/push-subscription";
import type { SaveReminderInput } from "@/features/account/utils/reminder-schema";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { unsubscribeFromPush } from "@/lib/pwa/push-support";

const SETTINGS_KEY = ["reminder-settings"];

/** Whether this browser holds a push subscription; refreshed whenever the settings are saved. */
export const SUBSCRIBED_HERE_KEY = ["push-subscribed-here"];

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
		// Cleaning up the browser is best effort, so a failure there never keeps the reminder on.
		await unsubscribeFromPush().catch(() => undefined);
		await save.mutateAsync({ ...base, enabled: false }).then(
			() => toast.success(t("disabled")),
			() => undefined,
		);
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

	async function changeTimeOfDay(timeOfDay: string) {
		const current = settings.data;

		if (!current?.enabled) {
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

	return {
		settings: settings.data,
		loading: settings.isPending,
		failed: settings.isError,
		saving: busy || save.isPending,
		setEnabled: (enabled: boolean) => exclusively(() => changeEnabled(enabled)),
		setTimeOfDay: (timeOfDay: string) =>
			exclusively(() => changeTimeOfDay(timeOfDay)),
	};
}
