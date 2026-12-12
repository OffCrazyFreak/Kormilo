import type { IReminderSettings } from "@/features/account/utils/reminder-schema";

/** Why the reminder switch is replaced by a sentence; each value is a key under `account.reminders`. */
type ReminderBlocker =
	| "passed"
	| "unavailable"
	| "needsInstall"
	| "unsupported"
	| "denied";

export interface IBrowserPush {
	pushSupported: boolean;
	blocked: boolean;
	// An iPhone or iPad where the app is still a browser tab, which gets no push.
	needsInstall: boolean;
}

function settingsBlocker(settings: IReminderSettings): ReminderBlocker | null {
	if (settings.passed) {
		return "passed";
	}

	if (!settings.available) {
		return "unavailable";
	}

	return null;
}

function unsupportedBlocker(needsInstall: boolean): ReminderBlocker {
	return needsInstall ? "needsInstall" : "unsupported";
}

// A learner who already has the reminder on keeps the switch, so they can turn it off after blocking notifications.
function browserBlocker(
	enabled: boolean,
	browser: IBrowserPush,
): ReminderBlocker | null {
	if (!browser.pushSupported) {
		return unsupportedBlocker(browser.needsInstall);
	}

	return browser.blocked && !enabled ? "denied" : null;
}

export function reminderBlocker(
	settings: IReminderSettings,
	browser: IBrowserPush,
): ReminderBlocker | null {
	return settingsBlocker(settings) ?? browserBlocker(settings.enabled, browser);
}
