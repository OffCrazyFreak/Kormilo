import { useCallback, useEffect, useRef } from "react";
import { setLessonPercent } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

// A write rewrites the whole progress and wakes every screen that reads it, so it waits until the learner has paused.
const SAVE_DELAY_MS = 1500;

/** Saves how far the learner read once they pause, and always when the page is hidden or the reader closes, so a closed tab loses at most the last step. */
export default function useSaveReadingPosition(slug: string, percent: number) {
	const { update } = useProgress();
	const unsaved = useRef(0);

	const save = useCallback(() => {
		const reached = unsaved.current;

		if (reached > 0) {
			unsaved.current = 0;
			update((current) => setLessonPercent(current, slug, reached));
		}
	}, [slug, update]);

	useEffect(() => {
		if (percent <= 0) {
			return;
		}

		unsaved.current = Math.max(unsaved.current, percent);

		const timer = setTimeout(save, SAVE_DELAY_MS);

		return () => clearTimeout(timer);
	}, [percent, save]);

	useEffect(() => {
		function saveWhenHidden() {
			if (document.visibilityState === "hidden") {
				save();
			}
		}

		window.addEventListener("pagehide", save);
		document.addEventListener("visibilitychange", saveWhenHidden);

		return () => {
			window.removeEventListener("pagehide", save);
			document.removeEventListener("visibilitychange", saveWhenHidden);
			save();
		};
	}, [save]);
}
