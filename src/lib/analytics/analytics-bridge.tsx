import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { setViewerStatus, track } from "@/lib/analytics/track";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { stripLocale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

function referrerHost(): string | undefined {
	try {
		const host = document.referrer ? new URL(document.referrer).host : "";

		return host && host !== window.location.host ? host : undefined;
	} catch {
		return undefined;
	}
}

function device(): "mobile" | "desktop" {
	return window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
}

/** Tells the analytics layer who is looking and reports page views. It renders nothing. */
export default function AnalyticsBridge() {
	const router = useRouter();
	const { viewer } = useAuthStatus();
	const locale = useAppLocale();

	useEffect(() => {
		setViewerStatus(viewer.status);
	}, [viewer.status]);

	useEffect(() => {
		// A hydrated first load does not emit onResolved, so the first page view is sent here.
		track("page_view", {
			path: stripLocale(window.location.pathname),
			locale,
			referrer_host: referrerHost(),
			device: device(),
		});

		return router.subscribe("onResolved", ({ toLocation, pathChanged }) => {
			// The route path only: search strings (the exam moves between questions with one) never leave the browser.
			if (pathChanged) {
				track("page_view", {
					path: toLocation.pathname,
					locale,
					device: device(),
				});
			}
		});
	}, [router, locale]);

	return null;
}
