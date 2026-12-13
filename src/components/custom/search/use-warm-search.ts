import { useEffect } from "react";
import { preloadSearchResults } from "@/components/custom/search/search-host";
import useCourse from "@/lib/content/course-context";
import { courseIndex } from "@/lib/search/course-search";

// Safari has no requestIdleCallback, so a timer stands in for it.
const FALLBACK_DELAY_MS = 1500;
const IDLE_TIMEOUT_MS = 4000;

function warm(course: ReturnType<typeof useCourse>) {
	preloadSearchResults();
	courseIndex(course);
}

/** Downloads the result list and builds the search index while the browser is idle, so the first open does not wait for either. */
export default function useWarmSearch() {
	const course = useCourse();

	useEffect(() => {
		if (typeof requestIdleCallback === "function") {
			const handle = requestIdleCallback(() => warm(course), {
				timeout: IDLE_TIMEOUT_MS,
			});

			return () => cancelIdleCallback(handle);
		}

		const timer = setTimeout(() => warm(course), FALLBACK_DELAY_MS);

		return () => clearTimeout(timer);
	}, [course]);
}
