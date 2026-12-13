/** Map.groupBy needs Safari 17.4, and the app supports iOS 16.4 (docs/DEVELOPMENT.md). */
export function groupBy<T, K>(
	items: Iterable<T>,
	keyOf: (item: T) => K,
): Map<K, T[]> {
	const groups = new Map<K, T[]>();

	for (const item of items) {
		const key = keyOf(item);
		const group = groups.get(key);

		if (group) {
			group.push(item);
		} else {
			groups.set(key, [item]);
		}
	}

	return groups;
}
