export type AppStore = "googlePlay" | "appStore";

interface IStoreListing {
	store: AppStore;
	url: string;
}

// Empty until each listing is public, because a link to an unpublished listing opens the store's "not found" page.
const LISTINGS: Partial<Record<"android" | "ios", IStoreListing>> = {};

/** The store listing for a device, or none when installing goes through the browser. */
export function storeListingFor(platform: string): IStoreListing | undefined {
	return platform === "android" || platform === "ios"
		? LISTINGS[platform]
		: undefined;
}
