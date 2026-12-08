/** Whole minutes, at least one, for "Trajalo je 23 min". */
export function durationMinutes(startedAt: number, finishedAt: number): number {
	return Math.max(1, Math.round((finishedAt - startedAt) / 60_000));
}
