export const LENGTH_RANGE = { min: 5, max: 40, step: 1 } as const;
export const DEFAULT_LENGTH = 12;

/** Distance lines from the lesson table, in metres from the shore. */
export const ZONE_LINES = [50, 150, 300] as const;
export const SPEED_ZONE_M = 300;
export const SPEED_LIMIT_KN = 8;

/** The lesson table says "30 m i dulja" for 300 m and "od 15 m do 30 m" for 150 m, so exactly 30 m counts as long. */
export function minDistance(length: number): number {
	if (length >= 30) {
		return 300;
	}

	return length >= 15 ? 150 : 50;
}

export function lengthClass(length: number): string {
	if (length >= 30) {
		return "30 m i dulje";
	}

	return length >= 15 ? "15 m i dulje, a kraće od 30 m" : "kraće od 15 m";
}
