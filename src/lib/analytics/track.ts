import type {
	AnalyticsEventName,
	IAnalyticsEvents,
} from "@/lib/analytics/events";
import { canTrack, type ViewerStatus } from "@/lib/analytics/gate";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import { SITE_ORIGIN } from "@/lib/seo/site";

export const ANALYTICS_OPT_OUT_KEY = "einstruktor:analytics-off";

export type Sender = (name: string, props: object) => void;

interface IQueued {
	name: AnalyticsEventName;
	props: object;
}

/** Events that fire while the session is still loading wait here, so a signed-in visitor is never measured. */
const MAX_QUEUED = 20;

export function createTracker(isAllowed: (viewer: ViewerStatus) => boolean) {
	let sender: Sender | null = null;
	let viewerStatus: ViewerStatus = "loading";
	let queue: IQueued[] = [];

	function flush() {
		const waiting = queue;

		queue = [];

		if (!sender || !isAllowed(viewerStatus)) {
			return;
		}

		for (const event of waiting) {
			sender(event.name, event.props);
		}
	}

	return {
		/** Called once by the vendor adapter when it is ready to send. */
		registerSender(next: Sender | null) {
			sender = next;
			flush();
		},

		/** Called by the auth bridge; a signed-in viewer clears everything that waited. */
		setViewerStatus(next: ViewerStatus) {
			viewerStatus = next;

			if (next === "signed-in") {
				queue = [];
			}

			flush();
		},

		track<Name extends AnalyticsEventName>(
			name: Name,
			props: IAnalyticsEvents[Name],
		) {
			if (!sender) {
				return;
			}

			if (viewerStatus === "loading") {
				if (queue.length < MAX_QUEUED) {
					queue.push({ name, props });
				}

				return;
			}

			if (isAllowed(viewerStatus)) {
				sender(name, props);
			}
		},
	};
}

function optedOut(): boolean {
	try {
		return window.localStorage.getItem(ANALYTICS_OPT_OUT_KEY) === "1";
	} catch {
		return false;
	}
}

const tracker = createTracker((viewerStatus) =>
	canTrack({
		isBrowser: typeof window !== "undefined",
		isProduction: isProductionRuntime(),
		host: typeof window === "undefined" ? "" : window.location.host,
		siteHost: new URL(SITE_ORIGIN).host,
		viewerStatus,
		optedOut: typeof window === "undefined" ? false : optedOut(),
		globalPrivacyControl:
			typeof navigator !== "undefined" &&
			(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ===
				true,
	}),
);

export const { registerSender, setViewerStatus, track } = tracker;
