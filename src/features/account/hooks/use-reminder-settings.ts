import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import {
	getReminderSettings,
	saveReminderLanguage,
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

type ISavedFields = Pick<
	SaveReminderInput,
	"enabled" | "timeOfDay" | "timeZone"
>;

interface ISaveRequest {
	input: SaveReminderInput;
	id: number;
}

// A save that only moves the time: on, with no new subscription.
function isTimeOnly(input: SaveReminderInput): boolean {
	return input.enabled && !input.subscription;
}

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
		mutationFn: async ({ input, id }: ISaveRequest) => {
			if (isTimeOnly(input) && isSuperseded(id)) {
				return { skipped: true };
			}

			await saveReminderSettings({ data: input });

			return { skipped: false };
		},
		onMutate: async ({ input }) => {
			if (pendingSaves.current === 0) {
				confirmed.current =
					queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY) ?? null;
			}

			pendingSaves.current += 1;

			// A fetch that started earlier would land after the optimistic value and undo it.
			await queryClient.cancelQueries({ queryKey: SETTINGS_KEY });
			applySavedFields(input);
		},
		onSuccess: ({ skipped }, { input }) => {
			if (!skipped) {
				confirmed.current = input;
			}
		},
		onError: (_error, { id }) => {
			toast.error(t("failed"));

			// A newer save is still queued and will set the cache itself.
			if (id === newestRequest.current && confirmed.current) {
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
			// Keeps the language sync below from counting this write as a freshly loaded copy.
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

		return save.mutateAsync({ input, id: newestRequest.current });
	}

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

	async function turnOn(base: ReminderBase, publicKey: string) {
		const result = await whileSubscribing(() => subscribeToPush(publicKey));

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

		// The subscription exists, so from here the switch is optimistic like the rest.
		await request({
			...base,
			enabled: true,
			subscription: result.subscription,
		}).then(
			() => toast.success(t("enabled")),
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

		if (current.publicKey) {
			await turnOn(base, current.publicKey);
		}
	}

	// Read from the cache, which is already optimistic, so the time is judged against the last one asked for, not the last one saved.
	async function setTimeOfDay(timeOfDay: string) {
		const current = queryClient.getQueryData<IReminderSettings>(SETTINGS_KEY);

		if (!current?.enabled || current.timeOfDay === timeOfDay) {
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
