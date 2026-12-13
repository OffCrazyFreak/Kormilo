import { useQuery } from "@tanstack/react-query";
import SearchHost from "@/components/custom/search/search-host";
import SearchUnavailable from "@/components/custom/search/search-unavailable";
import { CourseProvider } from "@/lib/content/course-context";
import { loadCourse } from "@/lib/content/load-course";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface ISiteSearchHostProps {
	onOpenChange: (open: boolean) => void;
	/** The landing keeps its light palette in every theme, so its box does too. */
	isLanding: boolean;
}

/** The search box on a site page, which has no course in memory (only the app screens preload it): the box opens once the course has loaded. */
export default function SiteSearchHost({
	onOpenChange,
	isLanding,
}: ISiteSearchHostProps) {
	const locale = useAppLocale();
	const { data: course, isError } = useQuery({
		queryKey: ["course", locale],
		queryFn: () => loadCourse(locale),
		staleTime: Number.POSITIVE_INFINITY,
		// loadCourse already forgets a failure, so the next open tries again; no waiting through retries.
		retry: false,
	});

	if (isError) {
		return <SearchUnavailable onOpenChange={onOpenChange} />;
	}

	if (!course) {
		return null;
	}

	return (
		<CourseProvider course={course}>
			<SearchHost
				onOpenChange={onOpenChange}
				className={isLanding ? "force-light" : undefined}
			/>
		</CourseProvider>
	);
}
