import { linkOptions } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import type { ExamLevel } from "@/content/course-types";
import type { ILesson } from "@/content/types";
import BandLink from "@/features/home/components/band/band-link";
import CategoryButton from "@/features/home/components/band/category-button";
import HomeBand from "@/features/home/components/band/home-band";
import ExamDateLink from "@/features/home/components/exam/exam-date-link";
import useCourse from "@/lib/content/course-context";
import { courseLessonOrder } from "@/lib/content/lesson-order";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import type { IProgressState } from "@/lib/progress/progress-schema";

interface IFirstVisitProps {
	intro: ILesson;
	progress: IProgressState;
	level: ExamLevel;
}

const STEPS = ["learn", "practise", "mock"] as const;

/** Until a first answer or a finished lesson: one way in, and the three steps of the app. */
export default function FirstVisit({
	intro,
	progress,
	level,
}: IFirstVisitProps) {
	const course = useCourse();
	const t = useTranslations("home.firstVisit");

	const lessonCount = courseLessonOrder(course, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	}).filter((lesson) => lesson.slug !== course.introLessonSlug).length;

	return (
		<>
			<HomeBand
				eyebrow={t("eyebrow")}
				title={t("title")}
				text={t("description", { minutes: intro.minutes })}
				meta={
					<>
						<CategoryButton level={level} />
						{progress.examDate === null && (
							<ExamDateLink>{t("setDate")}</ExamDateLink>
						)}
					</>
				}
				actions={
					<BandLink
						variant="primary"
						link={linkOptions({
							to: "/lekcije/$area/$lesson",
							params: { area: intro.area, lesson: intro.slug },
						})}
					>
						{t("start")}
					</BandLink>
				}
			/>

			<ol className="mt-8 border-t border-border">
				{STEPS.map((step, index) => (
					<li
						key={step}
						className="flex items-start gap-3 border-b border-border py-4"
					>
						<span
							aria-hidden="true"
							className="grid size-8 shrink-0 place-items-center rounded-full bg-tint text-[0.9rem] font-semibold text-brand dark:bg-accent dark:text-foreground"
						>
							{index + 1}
						</span>
						<span>
							<span className="block font-semibold">
								{t(`steps.${step}.title`)}
							</span>
							<span className="block text-[0.92rem] text-muted-foreground">
								{t(`steps.${step}.text`, { count: lessonCount })}
							</span>
						</span>
					</li>
				))}
			</ol>

			<p className="mt-4 text-[0.85rem] text-muted-foreground">{t("note")}</p>
		</>
	);
}
