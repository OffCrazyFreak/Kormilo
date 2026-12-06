export type ViewerStatus = "loading" | "anonymous" | "signed-in";

export interface IGateInput {
	isBrowser: boolean;
	isProduction: boolean;
	/** The host the page runs on, and the host of the real site: previews and localhost never measure. */
	host: string;
	siteHost: string;
	viewerStatus: ViewerStatus;
	optedOut: boolean;
	globalPrivacyControl: boolean;
}

/** Measurement is allowed only for an anonymous visitor of the real site who has not opted out. */
export function canTrack(input: IGateInput): boolean {
	return (
		input.isBrowser &&
		input.isProduction &&
		input.host === input.siteHost &&
		input.viewerStatus === "anonymous" &&
		!input.optedOut &&
		!input.globalPrivacyControl
	);
}
