import { Link } from "@tanstack/react-router";
import { ChevronRight, CircleCheck, CircleX } from "lucide-react";
import { useFormatter, useTranslations } from "use-intl";
import { storedSubjectScores } from "@/features/exam/utils/stored-subject-scores";
import useCourse from "@/lib/content/course-context";
import { formatDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { totalQuestions } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";
import { cn } from "@/lib/utils";

interface IHistoryItemProps {
	session: IExamSession;
}

export default function HistoryItem({ session }: IHistoryItemProps) {
	const course = useCourse();
	const finishedAt = session.finishedAt ?? session.startedAt;
	const passed = session.passed === true;
	const Icon = passed ? CircleCheck : CircleX;
	const t = useTranslations("exam.history");
	const format = useFormatter();
	const locale = useAppLocale();

	return (
		<li>
			<Link
				to="/ispit/rezultat/$sessionId"
				params={{ sessionId: session.id }}
				className="flex items-center gap-3 rounded-[0.8rem] border border-border bg-card p-4 focus-visible:outline-hidden hover:border-ocean/45 focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:border-[#4cc2ff]/50"
			>
				<div className="min-w-0 flex-1">
					<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
						<span className="font-semibold">
							{formatDay(finishedAt, locale)}
						</span>
						<span className="text-[0.85rem] text-muted-foreground">
							{format.dateTime(finishedAt, {
								hour: "2-digit",
								minute: "2-digit",
							})}
						</span>
						<span className="rounded-full bg-tint px-2 py-0.5 font-mono text-[0.72rem] font-semibold text-ocean dark:bg-accent dark:text-[#4cc2ff]">
							{session.level}
						</span>
					</div>

					<p
						className={cn(
							"mt-1 inline-flex items-center gap-2 text-[0.9rem] font-semibold",
							passed
								? "text-emerald-700 dark:text-emerald-400"
								: "text-rose-700 dark:text-rose-400",
						)}
					>
						<Icon className="size-4" aria-hidden="true" />
						{passed ? t("passed") : t("failed")}
						<span className="font-normal text-muted-foreground">
							{session.score ?? 0}/{totalQuestions(session)}
						</span>
					</p>

					<ul
						aria-label={t("subjectsLabel")}
						className="mt-2 flex flex-wrap gap-2"
					>
						{storedSubjectScores(session, course.subjectLabels).map(
							(subject) => (
								<li
									key={subject.subjectId}
									title={subject.label}
									className={cn(
										"inline-flex items-center gap-1 rounded-[0.5rem] border px-2 py-1 font-mono text-[0.8rem] tabular-nums",
										subject.passed
											? "border-emerald-600/35 dark:border-emerald-500/40"
											: "border-rose-600/45 bg-rose-50 dark:border-rose-500/50 dark:bg-rose-950/40",
									)}
								>
									<span className="sr-only">
										{t("subjectStatus", {
											subject: subject.label,
											passed: subject.passed ? "yes" : "no",
										})}
									</span>
									{!subject.passed && (
										<CircleX
											className="size-3.5 text-rose-700 dark:text-rose-400"
											aria-hidden="true"
										/>
									)}
									{subject.correct}/{subject.total}
								</li>
							),
						)}
					</ul>
				</div>

				<ChevronRight
					className="size-5 shrink-0 text-muted-foreground"
					aria-hidden="true"
				/>
			</Link>
		</li>
	);
}
