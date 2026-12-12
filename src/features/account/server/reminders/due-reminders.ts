// The job runs every half hour; a run that is late or skipped still catches the reminder for a few hours.
const CATCH_UP_MINUTES = 180;

interface IReminderSchedule {
	timeOfDay: string;
	timeZone: string;
	lastSentOn: string | null;
}

interface ILocalClock {
	day: string;
	minutes: number;
}

function localClock(now: Date, timeZone: string): ILocalClock {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23",
	}).formatToParts(now);

	function part(type: string): string {
		return parts.find((candidate) => candidate.type === type)?.value ?? "0";
	}

	return {
		day: `${part("year")}-${part("month")}-${part("day")}`,
		minutes: Number(part("hour")) * 60 + Number(part("minute")),
	};
}

function minutesOfDay(timeOfDay: string): number {
	const [hours, minutes] = timeOfDay.split(":").map(Number);

	return (hours ?? 0) * 60 + (minutes ?? 0);
}

/** The learner's local calendar date (YYYY-MM-DD) in their timezone. */
export function localDay(now: Date, timeZone: string): string {
	return localClock(now, timeZone).day;
}

/** The learner's local date when a reminder is due now and not yet sent that day, otherwise null. */
export function dueReminderDay(
	now: Date,
	schedule: IReminderSchedule,
): string | null {
	const clock = localClock(now, schedule.timeZone);
	const sinceTime = clock.minutes - minutesOfDay(schedule.timeOfDay);

	if (sinceTime < 0 || sinceTime >= CATCH_UP_MINUTES) {
		return null;
	}

	return clock.day === schedule.lastSentOn ? null : clock.day;
}
