import { toStudyDay } from "@/lib/dates/study-day";

/** "2026-11-23" as "23.11.2026.". */
export function formatStudyDay(day: string): string {
	const [year, month, dayOfMonth] = day.split("-");

	return `${dayOfMonth}.${month}.${year}.`;
}

/** "23.11.2026." on the Zagreb calendar. */
export function formatDay(time: number): string {
	return formatStudyDay(toStudyDay(new Date(time)));
}
