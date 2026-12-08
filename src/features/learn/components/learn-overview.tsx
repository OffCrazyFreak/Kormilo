import ContinueCard from "@/components/custom/content/continue-card";
import PageShell from "@/components/custom/layout/page-shell";
import course from "@/content/voditelj-brodice";
import AreaCard from "@/features/learn/components/area-card";
import IntroLessonCard from "@/features/learn/components/intro-lesson-card";
import {
	getArea,
	getLesson,
	getLessonsByArea,
} from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";
import { pluralHr } from "@/lib/plural";
import { continueTarget } from "@/lib/progress/continue-target";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

export default function LearnOverview() {
	const { progress, ready, level } = useProgress();
	const intro = getLesson(course, course.introLessonSlug);
	const target = continueTarget(course, progress, level);
	const areas = [...course.areas].sort(
		(first, second) => first.order - second.order,
	);

	const firstAidExempt = isFirstAidExempt(progress, level);

	const lessonCounts = areas.map(
		(area) =>
			learnableLessons(
				course,
				getLessonsByArea(course, area.slug, level),
				firstAidExempt,
			).length,
	);
	const lessonCount = lessonCounts.reduce((sum, count) => sum + count, 0);
	const areaCount = lessonCounts.filter((count) => count > 0).length;

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight sm:text-4xl">Učenje</h1>
			<p className="mt-2 text-[1rem] text-muted-foreground">
				{areaCount} područja i {lessonCount}{" "}
				{pluralHr(
					lessonCount,
					"kratka lekcija",
					"kratke lekcije",
					"kratkih lekcija",
				)}{" "}
				za kategoriju {level}. Kreni redom ili otvori temu koja te zanima.
			</p>

			{ready && target && (
				<div className="mt-8">
					<ContinueCard
						lesson={target.lesson}
						area={getArea(course, target.lesson.area)}
						percent={target.percent}
					/>
				</div>
			)}

			<h2 className="mt-8 font-mono text-[0.74rem] tracking-[0.2em] text-ocean dark:text-[#4cc2ff]">
				POGLAVLJA
			</h2>

			<ul className="motion-stagger mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{intro && (
					<li>
						<IntroLessonCard
							lesson={intro}
							done={ready && progress.lessonsDone[intro.slug] !== undefined}
						/>
					</li>
				)}
				{areas.map((area) => {
					const lessons = learnableLessons(
						course,
						getLessonsByArea(course, area.slug, level),
						firstAidExempt,
					);
					const done = lessons.filter(
						(lesson) => progress.lessonsDone[lesson.slug] !== undefined,
					).length;

					return (
						<li key={area.slug}>
							<AreaCard
								area={area}
								done={done}
								total={lessons.length}
								ready={ready}
							/>
						</li>
					);
				})}
			</ul>
		</PageShell>
	);
}
