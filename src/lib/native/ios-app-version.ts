/** The App Store version. Raise it in the PR that prepares a new release; the release workflow reads it from here. */
export const IOS_APP_VERSION = "1.0";

/** The oldest version the server still works with. Raise it when a server change breaks older apps, once a newer version is in the App Store. */
export const OLDEST_SUPPORTED_IOS_APP_VERSION = "1.0";

/** Compares number by number, so 1.10 is newer than 1.9, and 1.1 equals 1.1.0. */
export function isOlderVersion(version: string, than: string): boolean {
	const own = version.split(".").map(Number);
	const other = than.split(".").map(Number);

	for (let i = 0; i < Math.max(own.length, other.length); i++) {
		const difference = (own[i] ?? 0) - (other[i] ?? 0);

		if (difference !== 0) return difference < 0;
	}

	return false;
}
