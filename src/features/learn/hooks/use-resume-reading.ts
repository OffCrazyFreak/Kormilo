import { useEffect, useRef } from "react";

/** Scrolls an unfinished lesson to where the learner stopped, once the saved progress has loaded. Skipped when the router already restored a position (back and forward). */
export default function useResumeReading(ready: boolean, percent: number) {
	const resumed = useRef(false);

	useEffect(() => {
		if (!ready || resumed.current) {
			return;
		}

		resumed.current = true;

		if (percent <= 0 || window.scrollY > 0) {
			return;
		}

		const frame = requestAnimationFrame(() => {
			const scrollable =
				document.documentElement.scrollHeight - window.innerHeight;

			window.scrollTo({ top: percent * scrollable });
		});

		return () => cancelAnimationFrame(frame);
	}, [ready, percent]);
}
