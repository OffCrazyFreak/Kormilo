import type { ILesson } from "@/content/types";
import ExemptLessonBadge from "@/features/learn/components/exempt-lesson-badge";
import RecurringLessonBadge from "@/features/learn/components/recurring-lesson-badge";
import useLessonExempt from "@/features/learn/hooks/use-lesson-exempt";
import { cn } from "@/lib/utils";

interface ICheatSheetLessonProps {
	lesson: ILesson;
}

/** One lesson's notes in "Brzi pregled"; a first-aid lesson is faded for a learner who may skip it. */
export default function CheatSheetLesson({ lesson }: ICheatSheetLessonProps) {
	const exempt = useLessonExempt(lesson.slug);

	return (
		<div className={cn(exempt && "opacity-60")}>
			<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
				<h3 className="font-mono text-[0.74rem] tracking-[0.14em] text-ocean dark:text-[#4cc2ff]">
					{lesson.title.toUpperCase()}
				</h3>
				<RecurringLessonBadge lessonSlug={lesson.slug} size="tiny" />
				<ExemptLessonBadge lessonSlug={lesson.slug} size="small" />
			</div>
			<ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.98rem] leading-relaxed">
				{lesson.cheatSheet.map((note) => (
					<li key={note}>{note}</li>
				))}
			</ul>
		</div>
	);
}
