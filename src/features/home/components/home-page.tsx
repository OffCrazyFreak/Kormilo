import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import FirstVisit from "@/features/home/components/first-visit";
import HomeDashboard from "@/features/home/components/home-dashboard";
import HomeSkeleton from "@/features/home/components/home-skeleton";
import useCourse from "@/lib/content/course-context";
import { getLesson } from "@/lib/content/course-selectors";
import useProgress from "@/lib/progress/use-progress";

export default function HomePage() {
	const course = useCourse();

	const t = useTranslations("home");
	const { progress, ready, level } = useProgress();
	const intro = getLesson(course, course.introLessonSlug);

	// Choosing a category or an exam date is not a start yet: the welcome stays until the first answer or finished lesson.
	const started =
		progress.attempts.length > 0 ||
		Object.keys(progress.lessonsDone).length > 0;

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>

			<div className="mt-4">
				{!ready ? (
					<HomeSkeleton />
				) : (
					<div className="motion-fade-in">
						{!started && intro ? (
							<FirstVisit intro={intro} progress={progress} level={level} />
						) : (
							<HomeDashboard progress={progress} level={level} />
						)}
					</div>
				)}
			</div>
		</PageShell>
	);
}
