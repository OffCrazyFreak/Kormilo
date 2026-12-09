import { useEffect, useRef } from "react";

/** Scrolls an unfinished lesson to where the learner stopped, once the saved progress has loaded. Skipped when the router already restored a position (back and forward). */
export default function useResumeReading(ready: boolean, percent: number) {
	const resumed = useRef(false);

	useEffect(() => {
		if (!ready || resumed.current) {
			return;
		}

		// Marked inside the frame, so a cleanup that cancels the frame (React strict mode in dev) lets the next run try again.
		const frame = requestAnimationFrame(() => {
			resumed.current = true;

			if (percent <= 0 || window.scrollY > 0) {
				return;
			}

			const scrollable =
				document.documentElement.scrollHeight - window.innerHeight;

			window.scrollTo({ top: percent * scrollable });
		});

		return () => cancelAnimationFrame(frame);
	}, [ready, percent]);
}
