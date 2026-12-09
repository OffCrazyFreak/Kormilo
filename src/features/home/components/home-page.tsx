import PageShell from "@/components/custom/layout/page-shell";
import FirstVisit from "@/features/home/components/first-visit";
import HomeDashboard from "@/features/home/components/home-dashboard";
import HomeSkeleton from "@/features/home/components/home-skeleton";
import useCourse from "@/lib/content/course-context";
import { getLesson } from "@/lib/content/course-selectors";
import { hasAnyProgress } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";

export default function HomePage() {
	const course = useCourse();

	const { progress, ready, level } = useProgress();
	const intro = getLesson(course, course.introLessonSlug);

	return (
		<PageShell>
			{!ready ? (
				<HomeSkeleton />
			) : (
				<div className="motion-fade-in">
					{!hasAnyProgress(progress) && intro ? (
						<FirstVisit intro={intro} />
					) : (
						<HomeDashboard progress={progress} level={level} />
					)}
				</div>
			)}
		</PageShell>
	);
}
