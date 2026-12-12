import { useEffect } from "react";
import { canTrackHere } from "@/lib/analytics/gate";
import { setSignedIn, startPostHog } from "@/lib/analytics/start-posthog";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** Starts PostHog on the real site and tells it whether the visitor has an account. It renders nothing. */
export default function AnalyticsBridge() {
	const { viewer } = useAuthStatus();

	// PostHog starts once the session is known, so a signed-in learner's first page view is not counted as anonymous.
	useEffect(() => {
		if (viewer.status === "loading") {
			return;
		}

		setSignedIn(viewer.status === "signed-in");

		if (canTrackHere()) {
			// A failed SDK download (an ad blocker, a dropped connection) must never reach the page.
			startPostHog().catch(() => undefined);
		}
	}, [viewer.status]);

	return null;
}
