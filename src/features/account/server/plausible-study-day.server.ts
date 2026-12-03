const DAY_MS = 24 * 60 * 60 * 1000;

// Before the app existed, with a margin; the upper bound is tomorrow because a study day is local and Croatia is ahead of UTC.
const FIRST_STUDY_DAY = "2025-01-01";

function isCalendarDay(day: string): boolean {
	const date = new Date(`${day}T00:00:00Z`);

	return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day);
}

/** A real calendar day between the app's start and tomorrow, so a client cannot store 2026-99-99 or a far future day. */
export function isPlausibleStudyDay(day: string, now = Date.now()): boolean {
	const tomorrow = new Date(now + DAY_MS).toISOString().slice(0, 10);

	return isCalendarDay(day) && day >= FIRST_STUDY_DAY && day <= tomorrow;
}
