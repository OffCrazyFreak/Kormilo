import { linkOptions } from "@tanstack/react-router";
import { CircleCheck, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import Breadcrumbs, {
	type IBreadcrumbItem,
} from "@/components/custom/layout/breadcrumbs";
import PageShell from "@/components/custom/layout/page-shell";
import LoginNudgeSlot from "@/components/custom/login-nudge/login-nudge-slot";
import { markNudgeDue } from "@/components/custom/login-nudge/nudge-session";
import type { ILesson } from "@/content/types";
import BOnlyBlock from "@/features/learn/components/blocks/b-only-block";
import LessonBlock from "@/features/learn/components/blocks/lesson-block";
import ExemptLessonBadge from "@/features/learn/components/exempt-lesson-badge";
import ExemptLessonNote from "@/features/learn/components/exempt-lesson-note";
import LessonEndCard from "@/features/learn/components/reader/lesson-end-card";
import ReadingProgress from "@/features/learn/components/reader/reading-progress";
import RecurringLessonBadge from "@/features/learn/components/recurring-lesson-badge";
import useReadingPercent from "@/features/learn/hooks/use-reading-percent";
import useResumeReading from "@/features/learn/hooks/use-resume-reading";
import { blockSummary } from "@/features/learn/utils/block-summary";
import { track } from "@/lib/analytics/track";
import useCourse from "@/lib/content/course-context";
import { getArea } from "@/lib/content/course-selectors";
import { nextLesson } from "@/lib/content/lesson-order";
import { getVisibleBlocks } from "@/lib/content/visible-blocks";
import {
	isFirstAidExempt,
	markLessonDone,
	markLessonUnread,
	openLesson,
	setLessonPercent,
} from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";
import randomId from "@/lib/random-id";

interface ILessonReaderProps {
	lesson: ILesson;
}

// Saving every scroll frame would rewrite localStorage constantly; steps of 5 percent are enough for "Nastavi".
const PERCENT_STEP = 0.05;

export default function LessonReader({ lesson }: ILessonReaderProps) {
	const course = useCourse();

	const { progress, ready, level, update } = useProgress();
	const t = useTranslations("learn");
	const tBlocks = useTranslations("learn.blocks");
	const [sessionId] = useState(() => randomId());
	const percent = useReadingPercent();

	const isIntro = lesson.slug === course.introLessonSlug;
	const isBLesson = lesson.level === "B";
	const area = getArea(course, lesson.area);
	const upcoming = nextLesson(course, lesson.slug, level, {
		firstAidExempt: isFirstAidExempt(progress, level),
	});
	// The intro lesson sits in "propisi" but leads on to the first lesson of the course; after the last lesson of any other area the learner goes back to the learn screen.
	const next = isIntro || upcoming?.area === lesson.area ? upcoming : undefined;
	const done = ready && progress.lessonsDone[lesson.slug] !== undefined;
	const savedPercent = Math.floor(percent / PERCENT_STEP) * PERCENT_STEP;
	const stoppedAt =
		!done && progress.lastLesson?.slug === lesson.slug
			? progress.lastLesson.percent
			: 0;

	const trail: IBreadcrumbItem[] = [
		{ label: t("title"), link: linkOptions({ to: "/ucenje" }) },
	];

	if (!isIntro && area) {
		trail.push({
			label: area.title,
			link: linkOptions({ to: "/ucenje/$area", params: { area: lesson.area } }),
		});
	}

	trail.push({ label: lesson.title });

	useResumeReading(ready, stoppedAt);

	// A B learner needs every block; an A learner sees B depth folded away, and a whole B lesson stays open because it was opened on purpose.
	const blocks = getVisibleBlocks(lesson, "B").map((visible, position) => ({
		...visible,
		key: `${lesson.slug}:${position}`,
		collapsed: level === "A" && !isBLesson,
		badged: visible.isBOnly && !isBLesson,
	}));

	useEffect(() => {
		update((current) => openLesson(current, lesson.slug, Date.now()));
	}, [lesson.slug, update]);

	useEffect(() => {
		update((current) => setLessonPercent(current, lesson.slug, savedPercent));
	}, [lesson.slug, savedPercent, update]);

	// The forward link on the end card is the only way on, so following it marks the lesson done.
	function finishLesson() {
		if (!done) {
			update((current) => markLessonDone(current, lesson.slug, Date.now()));
			track("lesson_completed", {
				lesson_slug: lesson.slug,
				is_intro: isIntro,
			});
		}

		// The reader moves straight on to a lesson, so its slot offers sign-in as it opens.
		if (next) {
			markNudgeDue("lesson");
		}
	}

	return (
		<>
			<ReadingProgress percent={percent} />

			<PageShell
				width="reading"
				className="pb-[calc(3rem+env(safe-area-inset-bottom))]"
			>
				<Breadcrumbs items={trail} />
				<h1 className="font-serif text-[1.85rem] leading-tight sm:text-4xl">
					{lesson.title}
				</h1>
				<p className="mt-3 text-[1.02rem] leading-relaxed text-muted-foreground">
					{lesson.summary}
				</p>

				<div className="mt-4 flex flex-wrap items-center gap-2 text-[0.85rem]">
					<span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1">
						<Clock className="size-3.5" aria-hidden="true" />
						{t("minutes", { minutes: lesson.minutes })}
					</span>

					{isBLesson && (
						<span className="rounded-full bg-mark px-3 py-1 font-semibold text-mark-foreground dark:border dark:border-mark-border">
							{t("reader.categoryB")}
						</span>
					)}

					<RecurringLessonBadge lessonSlug={lesson.slug} />
					<ExemptLessonBadge lessonSlug={lesson.slug} />

					{done && (
						<span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
							<CircleCheck className="size-3.5" aria-hidden="true" />
							{t("done")}
						</span>
					)}
				</div>

				<ExemptLessonNote lessonSlug={lesson.slug} />

				{ready && isBLesson && level === "A" && (
					<p className="mt-4 rounded-2xl border border-dashed border-ink/25 p-4 text-[0.95rem] dark:border-white/20">
						{t("reader.bLessonNote")}
					</p>
				)}

				<div className="mt-8 space-y-8">
					{blocks.map(({ block, key, badged, collapsed }) => {
						return badged ? (
							<BOnlyBlock
								key={key}
								collapsed={collapsed}
								summary={blockSummary(block, tBlocks)}
							>
								<LessonBlock
									block={block}
									lessonSlug={lesson.slug}
									sessionId={sessionId}
								/>
							</BOnlyBlock>
						) : (
							<div key={key}>
								<LessonBlock
									block={block}
									lessonSlug={lesson.slug}
									sessionId={sessionId}
								/>
							</div>
						);
					})}
				</div>

				<div className="mt-8">
					<LessonEndCard
						lesson={lesson}
						next={next}
						areaTitle={area?.title}
						done={done}
						onFinish={finishLesson}
						onUnread={() =>
							update((current) => markLessonUnread(current, lesson.slug))
						}
						cheatSheetArea={isIntro ? null : lesson.area}
					/>
				</div>
			</PageShell>

			<LoginNudgeSlot trigger="lesson" />
		</>
	);
}
