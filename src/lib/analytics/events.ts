/** Every event the app can measure, with the only properties it may carry: no ids, answers, names or dates that point to a person. */
export interface IAnalyticsEvents {
	page_view: {
		path: string;
		referrer_host?: string;
		device: "mobile" | "desktop";
	};
	lesson_completed: { lesson_slug: string; is_intro: boolean };
	practice_finished: { total: number; correct: number };
	exam_started: { level: "A" | "B" };
	exam_submitted: { ended_by_clock: boolean };
}

export type AnalyticsEventName = keyof IAnalyticsEvents;
