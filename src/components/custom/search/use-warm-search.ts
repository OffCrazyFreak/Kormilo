import { useEffect } from "react";
import { preloadSearchResults } from "@/components/custom/search/search-host";
import useCourse from "@/lib/content/course-context";
import { courseIndex } from "@/lib/search/course-search";
import whenIdle from "@/lib/when-idle";

/** Downloads the result list and builds the search index while the browser is idle, so the first open does not wait for either. */
export default function useWarmSearch() {
	const course = useCourse();

	useEffect(
		() =>
			whenIdle(() => {
				preloadSearchResults();
				courseIndex(course);
			}),
		[course],
	);
}
