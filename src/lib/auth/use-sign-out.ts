import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { getGlobalBroadcastChannel } from "better-auth/client";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { authClient } from "@/lib/auth/auth-client";
import {
	beginSignOut,
	finishSignOut,
	isSigningOut,
	requireSignOutRetry,
	restoreAfterFailedSignOut,
	wasSignOutAbandoned,
} from "@/lib/auth/sign-out-state";
import {
	clearViewerHint,
	readViewerHintRaw,
	restoreViewerHintRaw,
} from "@/lib/auth/viewer-hint";
import { forgetPushAddress } from "@/lib/native/forget-push-address.functions";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { forgetNativeAppleSignIn } from "@/lib/native/native-apple-sign-in";
import {
	storedNativeEndpoints,
	withNativePushLock,
} from "@/lib/native/native-push";
import {
	clearSessionToken,
	readSessionToken,
} from "@/lib/native/session-token";
import { localPushEndpoint, unsubscribeFromPush } from "@/lib/pwa/push-support";
import {
	cancelReminderQueries,
	removeReminderQueries,
} from "@/lib/query/clear-reminder-cache";
import { REMINDER_SETTINGS_KEY } from "@/lib/query/reminder-query-keys";

// A request that hangs must not keep the learner on a signed-out screen for ever.
const SIGN_OUT_TIMEOUT_MS = 10_000;

// Its own short limit, so a slow removal never eats the sign-out's time.
const FORGET_TIMEOUT_MS = 5000;

async function forgetAppPushAddresses(signal: AbortSignal): Promise<boolean> {
	const endpoints = await storedNativeEndpoints();
	signal.throwIfAborted();

	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			forgetPushAddress({ data: { endpoints }, signal }),
			new Promise<false>((resolve) => {
				timer = setTimeout(() => resolve(false), FORGET_TIMEOUT_MS);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}

// The app revokes its bearer session with the push cleanup, then clears the local credentials.
async function endAppSession(signal: AbortSignal): Promise<boolean> {
	try {
		signal.throwIfAborted();
		const token = await readSessionToken();

		if (!(await forgetAppPushAddresses(signal))) {
			return false;
		}

		// Revocation has committed. Still tell Better Auth so its client hooks run.
		await authClient
			.signOut({ fetchOptions: { signal } })
			.catch(() => undefined);
		if ((await readSessionToken()) === token) {
			await clearSessionToken().catch(() => undefined);
			await forgetNativeAppleSignIn();
			await unsubscribeFromPush().catch(() => undefined);
		}

		return true;
	} catch {
		return false;
	}
}

/** One request deletes this browser's push row and ends the session, in that order; keepalive lets it finish when the tab closes meanwhile. */
async function endSessionOnServer(cancel: AbortSignal): Promise<boolean> {
	// One controller for both the timeout and the sign-in's cancel; AbortSignal.any is missing on Safari before 17.4.
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), SIGN_OUT_TIMEOUT_MS);

	if (cancel.aborted) {
		controller.abort();
	}

	cancel.addEventListener("abort", () => controller.abort(), { once: true });

	if (IS_IOS_APP) {
		try {
			return await endAppSession(controller.signal);
		} finally {
			clearTimeout(timer);
		}
	}

	try {
		const endpoint = await localPushEndpoint().catch(() => null);

		const response = await fetch("/api/sign-out", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ endpoint }),
			credentials: "same-origin",
			keepalive: true,
			signal: controller.signal,
		});

		return response.ok;
	} catch {
		return false;
	} finally {
		clearTimeout(timer);
	}
}

async function endQueuedAppSession(cancel: AbortSignal): Promise<boolean> {
	let expired = false;
	let timer: ReturnType<typeof setTimeout> | undefined;
	const deadline = new Promise<false>((resolve) => {
		timer = setTimeout(() => {
			expired = true;
			requireSignOutRetry();
			resolve(false);
		}, SIGN_OUT_TIMEOUT_MS);
	});

	const queued = withNativePushLock(async () => {
		clearTimeout(timer);
		// A stalled write may finish after recovery, even under a different learner.
		if (expired || cancel.aborted) return false;

		return endSessionOnServer(cancel);
	});

	return Promise.race([queued, deadline]);
}

// better-auth refetches the session a few milliseconds after a successful sign-out; releasing the flag before that answer would flash the loading state or the old learner.
const SIGNAL_DELAY_MS = 50;
const SETTLE_TIMEOUT_MS = 3000;

function sessionSettledSignedOut(): Promise<void> {
	const session = authClient.$store.atoms.session;

	return new Promise((resolve) => {
		let unbind: (() => void) | undefined;

		function finish() {
			// The server confirmed the sign-out, so whatever the refetch answered, the old learner must not show again.
			session?.set({ ...session.get(), data: null, isPending: false });
			clearTimeout(timer);
			unbind?.();
			resolve();
		}

		function check(): boolean {
			const state = session?.get();

			return !state || (!state.isPending && !state.isRefetching);
		}

		const timer = setTimeout(finish, SETTLE_TIMEOUT_MS);

		setTimeout(() => {
			if (check()) {
				finish();

				return;
			}

			unbind = session?.subscribe(() => {
				if (check()) {
					finish();
				}
			});
		}, SIGNAL_DELAY_MS);
	});
}

/** Signs out; local progress stays in this browser. The app shows the signed-out state at once and the server work follows in the background. */
export default function useSignOut() {
	const router = useRouter();
	const queryClient = useQueryClient();
	const t = useTranslations("errors");

	function restoreSession(hintBefore: string | null) {
		restoreAfterFailedSignOut();

		if (hintBefore) {
			restoreViewerHintRaw(hintBefore);
		}

		authClient.$store.notify("$sessionSignal");
		// The push row of this browser is gone, so the card must not keep showing it as registered.
		void queryClient.invalidateQueries({ queryKey: REMINDER_SETTINGS_KEY });
		toast.error(t("signOutFailed"));
	}

	return async function signOut() {
		// A second tap while the first is still finishing must not start another round.
		if (isSigningOut()) {
			return;
		}

		const hintBefore = readViewerHintRaw();

		const cancel = beginSignOut(hintBefore);
		clearViewerHint();

		// A reply still on its way for this learner must not land in the next learner's card.
		await cancelReminderQueries(queryClient);

		const ended = IS_IOS_APP
			? await endQueuedAppSession(cancel)
			: await endSessionOnServer(cancel);
		if (!ended) {
			// A sign-in took over and the page is on its way to Google, so there is nothing to restore.
			if (!wasSignOutAbandoned()) {
				restoreSession(hintBefore);
			}

			return;
		}

		// The client library learns of the sign-out from its own call, which is not used here, so it is told and asks for the session again.
		authClient.$store.notify("$sessionSignal");
		// What authClient.signOut() used to tell the other open tabs, so they flip without waiting for a focus refetch.
		getGlobalBroadcastChannel().post({
			event: "session",
			data: { trigger: "signout" },
			clientId: Math.random().toString(36).slice(2),
		});

		await sessionSettledSignedOut();
		finishSignOut();

		// Removed after the session has ended, when the reminder controls are already gone, so nothing refetches as anonymous and flashes an error.
		removeReminderQueries(queryClient);

		// The next person to use this browser must not get this learner's reminder.
		await Promise.all([
			IS_IOS_APP ? undefined : unsubscribeFromPush().catch(() => undefined),
			router.invalidate(),
		]);
	};
}
