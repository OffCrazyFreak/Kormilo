// About 1000 bound values per statement at most, far below SQLite's limit.
const ROWS_PER_INSERT = 100;

export function inChunks<T>(items: readonly T[]): T[][] {
	const chunks: T[][] = [];

	for (let start = 0; start < items.length; start += ROWS_PER_INSERT) {
		chunks.push(items.slice(start, start + ROWS_PER_INSERT));
	}

	return chunks;
}

function uniqueBy<T>(items: readonly T[], key: (item: T) => string): T[] {
	return [...new Map(items.map((item) => [key(item), item])).values()];
}

// Rows the account already holds are dropped before the per-user room is applied, so a resent row never takes a free slot.
export async function withoutStored<T>(
	items: readonly T[],
	key: (item: T) => string,
	readStored: (keys: string[]) => Promise<string[]>,
): Promise<T[]> {
	const unique = uniqueBy(items, key);
	const stored = new Set<string>();

	for (const chunk of inChunks(unique.map(key))) {
		for (const found of await readStored(chunk)) {
			stored.add(found);
		}
	}

	return unique.filter((item) => !stored.has(key(item)));
}

export function roomLeft(
	max: number,
	stored: { total: number } | undefined,
): number {
	return Math.max(0, max - (stored?.total ?? 0));
}
