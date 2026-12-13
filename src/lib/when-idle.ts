// Safari has no requestIdleCallback, so a timer stands in for it.
const FALLBACK_DELAY_MS = 1500;
const IDLE_TIMEOUT_MS = 4000;

/** Runs `task` when the browser has nothing better to do, at the latest after a few seconds; returns a function that cancels it. */
export default function whenIdle(task: () => void): () => void {
	if (typeof requestIdleCallback === "function") {
		const handle = requestIdleCallback(task, { timeout: IDLE_TIMEOUT_MS });

		return () => cancelIdleCallback(handle);
	}

	const timer = setTimeout(task, FALLBACK_DELAY_MS);

	return () => clearTimeout(timer);
}
