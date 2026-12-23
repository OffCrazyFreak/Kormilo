/** Fails when the work has not finished in time; the work itself goes on, and whatever it answers later is ignored. */
export async function withTimeout<T>(
	work: Promise<T>,
	limitMs: number,
): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;

	try {
		return await Promise.race([
			work,
			new Promise<never>((_, reject) => {
				timer = setTimeout(() => reject(new Error("Timed out")), limitMs);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}
