import type { Locale } from "@/lib/i18n/locales";

/** Every event the app can measure, with the only properties it may carry: no ids, answers, names or dates that point to a person. */
export interface IAnalyticsEvents {
	page_view: {
		/** The path without the language prefix, so a page counts once whichever language it was read in. */
		path: string;
		locale: Locale;
		referrer_host?: string;
		device: "mobile" | "desktop";
	};
	lesson_completed: { lesson_slug: string; is_intro: boolean };
	practice_finished: { total: number; correct: number };
	exam_started: { level: "A" | "B" };
	exam_submitted: { ended_by_clock: boolean };
	sign_in_started: { provider: "google" };
}

export type AnalyticsEventName = keyof IAnalyticsEvents;
