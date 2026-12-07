/** Random order without repeats: every scenario once, then a fresh round that never starts with the last one. */
export function nextSeen<T extends string>(
	seen: readonly T[],
	all: readonly T[],
	random: () => number = Math.random,
): T[] {
	const unseen = all.filter((id) => !seen.includes(id));
	const last = seen.at(-1);
	const pool = unseen.length > 0 ? unseen : all.filter((id) => id !== last);
	const pick = pool[Math.floor(random() * pool.length)];

	if (pick === undefined) {
		return [...seen];
	}

	return unseen.length > 0 ? [...seen, pick] : [pick];
}
