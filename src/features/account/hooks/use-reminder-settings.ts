import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import useReminderSave from "@/features/account/hooks/use-reminder-save";
import { saveReminderLanguage } from "@/features/account/server/reminders/reminder.functions";
import { subscribeToPush } from "@/features/account/utils/push-subscription";
import { reminderSettingsQueryOptions } from "@/features/account/utils/reminder-queries";
import type {
	IReminderSettings,
	SaveReminderInput,
} from "@/features/account/utils/reminder-schema";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { ProgressContext } from "@/lib/progress/progress-context";
import { rememberAddress, unsubscribeFromPush } from "@/lib/pwa/push-support";
import { REMINDER_SETTINGS_KEY as SETTINGS_KEY } from "@/lib/query/reminder-query-keys";

type ReminderBase = Pick<
	SaveReminderInput,
	"timeOfDay" | "timeZone" | "locale"
>;

// The iPhone app needs no web push key, only Apple push keys on the server.
function canSubscribe(settings: IReminderSettings): boolean {
	return IS_IOS_APP ? settings.available : settings.publicKey !== null;
}

function browserTimeZone(): string {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export default function useReminderSettings() {
	const t = useTranslations("account.reminders");
	const locale = useAppLocale();
	const queryClient = useQueryClient();
	const progressStore = useContext(ProgressContext);

	const settings = useQuery(reminderSettingsQueryOptions());

	const { request, refreshAfterSwitch } = useReminderSave();

	// The notification text follows the language the learner uses now, not the one they had when they switched the reminder on.
	const staleLocale = settings.data?.enabled && settings.data.locale !== locale;
	const languageSync = useMutation({
		mutationFn: () => saveReminderLanguage({ data: { locale } }),
		onSuccess: () =>
			queryClient.setQueryData<IReminderSettings>(
				SETTINGS_KEY,
				(old) => old && { ...old, locale },
			),
		retry: false,
	});

	// One try per loaded copy of the settings: a failed try repeats when they are fetched again (focus, a save, a new visit), and a loop is impossible.
	const attemptedFor = useRef(0);
	const { dataUpdatedAt } = settings;

	useEffect(() => {
		if (staleLocale && attemptedFor.current !== dataUpdatedAt) {
			attemptedFor.current = dataUpdatedAt;
			languageSync.mutate();
		}
	}, [staleLocale, dataUpdatedAt, languageSync]);

	// True while the browser permission prompt or the subscription is running, the only time the controls lock.
	const [subscribing, setSubscribing] = useState(false);
	const subscribingRef = useRef(false);

	async function turnOff(base: ReminderBase) {
		const saved = await request({ ...base, enabled: false }).then(
			() => true,
			() => false,
		);

		if (saved) {
			toast.success(t("disabled"));

			// Best effort, and never when the learner switched it on again meanwhile, because that would remove the new subscription.
			const switchedBackOn =
				queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY)?.enabled;

			if (!switchedBackOn) {
				await whileSubscribing(() =>
					unsubscribeFromPush().catch(() => undefined),
				);
			}
		}

		await refreshAfterSwitch();
	}

	// Subscribing and unsubscribing share the browser's push subscription, so they never overlap.
	async function whileSubscribing<T>(task: () => Promise<T>) {
		subscribingRef.current = true;
		setSubscribing(true);

		try {
			return await task();
		} finally {
			subscribingRef.current = false;
			setSubscribing(false);
		}
	}

	async function turnOn(base: ReminderBase, publicKey: string | null) {
		const result = await whileSubscribing(() => subscribeToPush(publicKey));

		if (result.status === "denied") {
			// With the reminder already on there is no blocked notice, so the toast is the only answer to the tap.
			toast.error(t(IS_IOS_APP ? "deniedApp" : "denied"));
			await queryClient.invalidateQueries({ queryKey: SETTINGS_KEY });

			return;
		}

		if (result.status === "failed") {
			toast.error(t("failed"));

			return;
		}

		// The subscription exists, so from here the switch is optimistic like the rest.
		await request({
			...base,
			enabled: true,
			subscription: result.subscription,
		}).then(
			async () => {
				await rememberAddress(result.subscription.endpoint);
				toast.success(t("enabled"));
			},
			() => undefined,
		);

		await refreshAfterSwitch();
	}

	async function setEnabled(enabled: boolean) {
		// Read from the cache, so a time chosen a moment ago is not saved over with the old one.
		const current = queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY);

		if (!current || subscribingRef.current) {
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

		if (canSubscribe(current)) {
			await turnOn(base, current.publicKey);
		}
	}

	// Read from the store now, because the field may be saving as it leaves the screen after the exam was marked passed.
	function isPassed(): boolean {
		return progressStore.getSnapshot().passedAt !== null;
	}

	// Read from the cache, which is already optimistic, so the time is judged against the last one asked for, not the last one saved.
	async function setTimeOfDay(timeOfDay: string) {
		const current = queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY);

		if (!current?.enabled || current.timeOfDay === timeOfDay || isPassed()) {
			return;
		}

		await request({
			enabled: true,
			timeOfDay,
			timeZone: current.timeZone,
			locale,
		}).then(
			({ skipped }) => {
				if (!skipped) {
					toast.success(t("timeSaved"));
				}
			},
			() => undefined,
		);
	}

	return {
		settings: settings.data,
		loading: settings.isPending,
		failed: settings.isError,
		subscribing,
		setEnabled,
		setTimeOfDay,
	};
}
