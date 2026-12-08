import { Link } from "@tanstack/react-router";
import { ChevronRight, CircleCheck } from "lucide-react";
import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import ExemptLessonBadge from "@/features/learn/components/exempt-lesson-badge";
import RecurringLessonBadge from "@/features/learn/components/recurring-lesson-badge";
import useLessonExempt from "@/features/learn/hooks/use-lesson-exempt";
import { cn } from "@/lib/utils";

interface ILessonRowProps {
	lesson: ILesson;
	position: number;
	done: boolean;
	inProgress: boolean;
}

export default function LessonRow({
	lesson,
	position,
	done,
	inProgress,
}: ILessonRowProps) {
	const t = useTranslations("learn");
	const exempt = useLessonExempt(lesson.slug);

	return (
		<Link
			to="/ucenje/$area/$lesson"
			params={{ area: lesson.area, lesson: lesson.slug }}
			className={cn(
				"flex min-h-16 items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-foreground outline-none hover:border-ocean/40 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:border-[#4cc2ff]/50",
				exempt && "opacity-60 hover:opacity-100 focus-visible:opacity-100",
			)}
		>
			<span
				className={cn(
					"grid size-9 shrink-0 place-items-center rounded-full font-mono text-[0.8rem] font-semibold",
					done
						? "bg-emerald-600 text-white"
						: "bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]",
				)}
			>
				{done ? (
					<CircleCheck className="size-5" aria-label={t("done")} />
				) : (
					position
				)}
			</span>

			<span className="min-w-0 flex-1">
				<span className="block font-semibold leading-snug">{lesson.title}</span>
				<span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.82rem] text-muted-foreground">
					{t("minutes", { minutes: lesson.minutes })}
					{lesson.level === "B" && (
						<span className="rounded-full bg-primary px-2 py-px font-mono text-[0.68rem] font-semibold text-primary-foreground">
							B
						</span>
					)}
					<RecurringLessonBadge lessonSlug={lesson.slug} size="small" />
					<ExemptLessonBadge lessonSlug={lesson.slug} size="small" />
					{inProgress && !done && (
						<span className="font-semibold text-[#a35f00] dark:text-[#ffd48a]">
							{t("lessonRow.inProgress")}
						</span>
					)}
				</span>
			</span>

			<ChevronRight
				className="size-5 shrink-0 text-muted-foreground"
				aria-hidden="true"
			/>
		</Link>
	);
}
