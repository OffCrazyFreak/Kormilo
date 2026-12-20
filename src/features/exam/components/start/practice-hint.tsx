import { Lightbulb } from "lucide-react";
import { useTranslations } from "use-intl";
import type { ExamLevel, ICourse } from "@/content/course-types";
import { examPool } from "@/lib/content/exam-questions";
import { recentAccuracy } from "@/lib/progress/metrics/accuracy";
import type { IAttempt } from "@/lib/progress/progress-schema";

interface IPracticeHintProps {
	course: ICourse;
	level: ExamLevel;
	attempts: readonly IAttempt[];
	firstAidExempt: boolean;
}

// A hint, never a gate: the bootsbase.de app comparison suggests starting mock exams at about 80 percent.
const SUGGESTED_ACCURACY = 0.8;

export default function PracticeHint({
	course,
	level,
	attempts,
	firstAidExempt,
}: IPracticeHintProps) {
	const t = useTranslations("exam.start.practiceHint");
	// The hint compares with the practice target, so earlier mock exams do not count.
	const { accuracy } = recentAccuracy(
		attempts.filter((attempt) => attempt.mode === "practice"),
		examPool(course, level, { firstAidExempt }).map((question) => question.id),
	);

	const percent = accuracy === null ? null : Math.floor(accuracy * 100 + 1e-9);
	const reached = accuracy !== null && accuracy >= SUGGESTED_ACCURACY;

	return (
		<p className="flex gap-2 px-1 text-[0.92rem] leading-snug text-muted-foreground">
			<Lightbulb
				className="mt-1 size-4 shrink-0 text-ocean dark:text-[#4cc2ff]"
				aria-hidden="true"
			/>
			<span>
				{t("recommended", {
					percent: Math.round(SUGGESTED_ACCURACY * 100),
				})}
				{percent !== null && (
					<>
						{" "}
						<span className="font-semibold text-foreground">
							{reached ? t("reached", { percent }) : t("current", { percent })}
						</span>
					</>
				)}
			</span>
		</p>
	);
}
