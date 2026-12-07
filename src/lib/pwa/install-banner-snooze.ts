const STORAGE_KEY = "einstruktor:install-banner-dismissed-at";

// How long to hide the "install app" banner after a dismissal.
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function isInstallBannerSnoozed(): boolean {
	try {
		const dismissedAt = Number(window.localStorage.getItem(STORAGE_KEY));

		return dismissedAt > 0 && Date.now() - dismissedAt < SNOOZE_MS;
	} catch {
		// Storage can be blocked; the banner then shows, and a dismissal lasts until the page closes.
		return false;
	}
}

export function snoozeInstallBanner(): void {
	try {
		window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
	} catch {
		// Nothing to do: the snooze just does not survive a reload.
	}
}
