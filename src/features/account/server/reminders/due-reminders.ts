const WINDOW_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

interface IReminderSchedule {
	timeOfDay: string;
	timeZone: string;
	lastSentOn: string | null;
}

function clockForZone(timeZone: string) {
	const formatter = new Intl.DateTimeFormat("sv-SE", {
		timeZone,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23",
	});

	// Represent the wall clock on a UTC scale so the difference is the zone offset at that instant.
	return function wallTime(instant: number) {
		const parts = formatter.formatToParts(instant);
		function part(type: string) {
			return Number(parts.find((item) => item.type === type)?.value);
		}
		return Date.UTC(
			part("year"),
			part("month") - 1,
			part("day"),
			part("hour"),
			part("minute"),
			part("second"),
		);
	};
}

function dateOf(time: number) {
	return new Date(time).toISOString().slice(0, 10);
}

export function localDay(now: Date, timeZone: string) {
	return dateOf(clockForZone(timeZone)(now.getTime()));
}

// Use the first occurrence of a repeated hour. A skipped time falls due when the clock jumps past it.
function firstOccurrence(
	target: number,
	earlyOffset: number,
	currentOffset: number,
	wallTime: (time: number) => number,
) {
	const early = target - earlyOffset;
	if (earlyOffset === currentOffset || wallTime(early) === target) return early;
	const current = target - currentOffset;
	if (wallTime(current) === target) return current;

	let low = current;
	let high = early;
	while (high - low > 1000) {
		const mid = low + Math.floor((high - low) / 2000) * 1000;
		if (wallTime(mid) < target) low = mid;
		else high = mid;
	}
	return high;
}

export function reminderWindow(now: Date, timeZone: string) {
	const wallTime = clockForZone(timeZone);
	const instant = Math.floor(now.getTime() / 1000) * 1000;
	const local = wallTime(instant);
	const start = instant - 2 * WINDOW_MS;
	const earlyOffset = wallTime(start) - start;
	const currentOffset = local - instant;
	const midnight = Math.floor(local / DAY_MS) * DAY_MS;
	const times = new Map<string, { day: string; expiresAt: number }>();

	return function due(timeOfDay: string) {
		const cached = times.get(timeOfDay);
		if (cached !== undefined) return cached;
		const minutes =
			Number(timeOfDay.slice(0, 2)) * 60 + Number(timeOfDay.slice(3));
		let target = midnight + minutes * 60000;
		let at = firstOccurrence(target, earlyOffset, currentOffset, wallTime);
		if (at > instant) {
			target -= DAY_MS;
			at = firstOccurrence(target, earlyOffset, currentOffset, wallTime);
		}
		const result = { day: dateOf(target), expiresAt: at + WINDOW_MS };
		times.set(timeOfDay, result);
		return result;
	};
}

export function dueReminder(
	now: Date,
	schedule: IReminderSchedule,
	resolve = reminderWindow(now, schedule.timeZone),
) {
	const { day, expiresAt } = resolve(schedule.timeOfDay);
	if (expiresAt <= now.getTime() || expiresAt > now.getTime() + WINDOW_MS)
		return null;
	if (schedule.lastSentOn && day <= schedule.lastSentOn) return null;
	return { day, expiresAt };
}
