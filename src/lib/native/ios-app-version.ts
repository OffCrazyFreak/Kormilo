/** The App Store version. Raise it in the PR that prepares a new release; the release workflow reads it from here. */
export const IOS_APP_VERSION = "1.0";

/** The oldest version the server still works with. Raise it when a server change breaks older apps, once a newer version is in the App Store. */
export const OLDEST_SUPPORTED_IOS_APP_VERSION = "1.0";

/** Compares by number, so 1.10 is newer than 1.9. */
export function isOlderVersion(version: string, than: string): boolean {
	return version.localeCompare(than, "en", { numeric: true }) < 0;
}
