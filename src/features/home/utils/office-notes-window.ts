/** The office reports only matter shortly before the exam. */
const OFFICE_NOTES_DAYS = 14;

export function inOfficeNotesWindow(
	daysLeft: number | null,
	passed: boolean,
): boolean {
	return (
		!passed &&
		daysLeft !== null &&
		daysLeft >= 0 &&
		daysLeft <= OFFICE_NOTES_DAYS
	);
}
