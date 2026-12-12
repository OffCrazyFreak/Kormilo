import { hasUpcomingExam } from "@/features/home/utils/plan-tier";

/** The office reports only matter shortly before the exam. */
const OFFICE_NOTES_DAYS = 14;

export function inOfficeNotesWindow(
	daysLeft: number | null,
	passed: boolean,
): boolean {
	return hasUpcomingExam(daysLeft, passed) && daysLeft <= OFFICE_NOTES_DAYS;
}
