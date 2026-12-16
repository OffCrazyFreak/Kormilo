// Lessons and the idle landing scene cap animation near 30 fps. Measure successful draws, not skipped callbacks.
export function frameCadence() {
	let previous: number | undefined;
	let warmup = 2;
	let stalled = 0;
	const slow: boolean[] = [];
	function reset() {
		previous = undefined;
		warmup = 2;
		stalled = 0;
		slow.length = 0;
	}
	function tooSlow(now: number) {
		const start = previous;
		previous = now;
		if (start === undefined || document.hidden) return false;
		if (warmup > 0) {
			warmup--;
			return false;
		}
		const interval = now - start;
		stalled = interval >= 250 ? stalled + 1 : 0;
		slow.push(interval >= 100);
		if (slow.length > 8) slow.shift();
		return (
			stalled >= 3 || (slow.length === 8 && slow.filter(Boolean).length >= 6)
		);
	}
	document.addEventListener("visibilitychange", reset);
	return {
		reset,
		tooSlow,
		dispose() {
			document.removeEventListener("visibilitychange", reset);
		},
	};
}
