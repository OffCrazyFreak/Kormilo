import { usePostHog } from "@posthog/react";
import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { registerSender, setViewerStatus, track } from "@/lib/analytics/track";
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
	const posthog = usePostHog();
	const signedInUser = viewer.status === "signed-in" ? viewer.user : null;
	const userId = signedInUser?.id;
	const userName = signedInUser?.name;
	const userEmail = signedInUser?.email;

	useEffect(() => {
		setViewerStatus(viewer.status);
	}, [viewer.status]);

	// Hands the gated events to PostHog. Page views are left to posthog-js, which already records $pageview on route changes.
	useEffect(() => {
		if (!import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()) {
			return;
		}

		registerSender((name, props) => {
			if (name === "page_view") {
				return;
			}

			posthog.capture(name, props as Record<string, unknown>);
		});

		return () => registerSender(null);
	}, [posthog]);

	// The better-auth user id is the distinct id; email and name are person properties, never event properties.
	// Sign-in is a Google redirect, so the session arriving here is the moment the app learns who the user is; reset happens in the sign-out handlers.
	useEffect(() => {
		if (
			!userId ||
			!import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim() ||
			posthog.get_distinct_id() === userId
		) {
			return;
		}

		posthog.identify(userId, { email: userEmail, name: userName });
	}, [posthog, userId, userName, userEmail]);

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
