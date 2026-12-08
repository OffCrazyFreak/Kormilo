import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft } from "lucide-react";
import { useTranslations } from "use-intl";
import AreaIcon from "@/components/custom/content/area-icon";
import PageShell from "@/components/custom/layout/page-shell";
import type { IArea } from "@/content/types";
import course from "@/content/voditelj-brodice";
import { SUBJECT_LABELS } from "@/content/voditelj-brodice/subjects";
import CheatSheet from "@/features/learn/components/cheat-sheet";
import LessonRow from "@/features/learn/components/lesson-row";
import ProgressMeter from "@/features/learn/components/progress-meter";
import RecurringAreaBadge from "@/features/learn/components/recurring-area-badge";
import { getLessonsByArea } from "@/lib/content/course-selectors";
import { learnableLessons } from "@/lib/content/learnable-lessons";
import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface IAreaPageProps {
	area: IArea;
}

export default function AreaPage({ area }: IAreaPageProps) {
	const { progress, ready, level } = useProgress();
	const t = useTranslations("learn");
	const lessons = getLessonsByArea(course, area.slug, level);
	const bOnly =
		level === "A"
			? getLessonsByArea(course, area.slug).filter(
					(lesson) => lesson.level === "B",
				)
			: [];
	const toLearn = learnableLessons(
		course,
		lessons,
		isFirstAidExempt(progress, level),
	);
	const done = toLearn.filter(
		(lesson) => progress.lessonsDone[lesson.slug] !== undefined,
	).length;

	function row(lesson: (typeof lessons)[number], position: number) {
		return (
			<li key={lesson.slug}>
				<LessonRow
					lesson={lesson}
					position={position}
					done={ready && progress.lessonsDone[lesson.slug] !== undefined}
					inProgress={ready && progress.lastLesson?.slug === lesson.slug}
				/>
			</li>
		);
	}

	return (
		<PageShell width="reading">
			<Link
				to="/ucenje"
				className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-[0.9rem] font-medium text-ocean hover:text-primary dark:text-[#4cc2ff]"
			>
				<ChevronLeft className="size-4" aria-hidden="true" />
				{t("title")}
			</Link>

			<div className="mt-3 flex items-start gap-4">
				<span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
					<AreaIcon name={area.icon} className="size-7" />
				</span>

				<div className="min-w-0">
					<p className="font-mono text-[0.72rem] tracking-[0.16em] text-ocean dark:text-[#4cc2ff]">
						{SUBJECT_LABELS[area.subject].toUpperCase()}
					</p>
					<h1 className="mt-1 font-serif text-[1.75rem] leading-tight sm:text-4xl">
						{area.title}
					</h1>
				</div>
			</div>

			<p className="mt-3 text-[1rem] leading-relaxed text-muted-foreground">
				{area.summary}
			</p>

			<div className="mt-4">
				<ProgressMeter
					done={done}
					total={toLearn.length}
					ready={ready}
					badge={<RecurringAreaBadge area={area.slug} />}
				/>
			</div>

			<h2 className="sr-only">{t("areaPage.lessons")}</h2>
			<ol className="mt-8 space-y-3">
				{lessons.map((lesson, index) => row(lesson, index + 1))}
			</ol>

			{bOnly.length > 0 && (
				<details className="group mt-4 rounded-2xl border border-dashed border-ink/25 dark:border-white/20">
					<summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 text-[0.95rem] font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
						{t("areaPage.bOnlyLessons", { count: bOnly.length })}
						<ChevronDown
							className="size-5 text-muted-foreground transition-transform group-open:rotate-180"
							aria-hidden="true"
						/>
					</summary>
					<ul className="space-y-3 px-3 pb-3">
						{bOnly.map((lesson, index) =>
							row(lesson, lessons.length + index + 1),
						)}
					</ul>
				</details>
			)}

			<div className="mt-8">
				<CheatSheet lessons={lessons} />
			</div>
		</PageShell>
	);
}
