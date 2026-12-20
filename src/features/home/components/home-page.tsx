import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import FirstVisit from "@/features/home/components/first-visit";
import HomeDashboard from "@/features/home/components/home-dashboard";
import HomeSkeleton from "@/features/home/components/home-skeleton";
import SeasonalGreeting from "@/features/home/components/seasonal-greeting";
import { hasStarted } from "@/features/home/utils/has-started";
import useCourse from "@/lib/content/course-context";
import { getLesson } from "@/lib/content/course-selectors";
import useProgress from "@/lib/progress/use-progress";

export default function HomePage() {
	const course = useCourse();

	const t = useTranslations("home");
	const { progress, ready, level } = useProgress();
	const intro = getLesson(course, course.introLessonSlug);

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>
			<SeasonalGreeting />

			<div className="mt-4">
				{!ready ? (
					<HomeSkeleton />
				) : (
					<div className="motion-fade-in">
						{!hasStarted(progress) && intro ? (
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
