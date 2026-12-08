import { Info } from "lucide-react";
import { useTranslations } from "use-intl";
import type { ExamLevel, ICourse } from "@/content/course-types";

interface IExamRulesProps {
	course: ICourse;
	level: ExamLevel;
	firstAidExempt: boolean;
}

function rulesFor(
	course: ICourse,
	level: ExamLevel,
	firstAidExempt: boolean,
	t: ReturnType<typeof useTranslations<"exam.start.rules">>,
): { id: string; text: string }[] {
	if (level === "A") {
		const format = course.examFormats.A;
		const needed = Math.ceil((format.questions * format.passPercent) / 100);

		return [
			{ id: "questions", text: t("questionsA", { count: format.questions }) },
			{ id: "time", text: t("time", { minutes: format.minutes }) },
			{
				id: "pass",
				text: t("passA", {
					percent: format.passPercent,
					needed,
					total: format.questions,
				}),
			},
		];
	}

	const format = course.examFormats.B;
	const subjects = new Set(course.areas.map((area) => area.subject)).size;
	const total = format.questionsPerSubject * subjects;

	return [
		{
			id: "questions",
			text: t("questionsB", {
				total,
				perSubject: format.questionsPerSubject,
				subjects,
			}),
		},
		{ id: "time", text: t("time", { minutes: format.minutes }) },
		{
			id: "pass",
			text: t("passB", {
				needed: format.passPerSubject,
				total: format.questionsPerSubject,
			}),
		},
		...(firstAidExempt ? [{ id: "firstAid", text: t("firstAidExempt") }] : []),
	];
}

export default function ExamRules({
	course,
	level,
	firstAidExempt,
}: IExamRulesProps) {
	const t = useTranslations("exam.start.rules");

	return (
		<section
			aria-labelledby="exam-rules-title"
			className="rounded-[0.9rem] border border-border bg-card p-4"
		>
			<h2 id="exam-rules-title" className="font-serif text-xl">
				{t("heading")}
			</h2>

			<ul className="mt-3 space-y-2 text-[0.98rem] leading-snug">
				{rulesFor(course, level, firstAidExempt, t).map((rule) => (
					<li key={rule.id} className="flex gap-2">
						<span
							aria-hidden="true"
							className="mt-2 size-1.5 shrink-0 rounded-full bg-[#00aef3]"
						/>
						{rule.text}
					</li>
				))}
				<li className="flex gap-2">
					<span
						aria-hidden="true"
						className="mt-2 size-1.5 shrink-0 rounded-full bg-[#00aef3]"
					/>
					{t("navigation")}
				</li>
			</ul>

			<p className="mt-4 flex gap-2 rounded-xl bg-[#fff6e6] p-3 text-[0.92rem] leading-snug text-[#6b4300] dark:bg-[#3a2a0c] dark:text-[#ffd48a]">
				<Info className="mt-1 size-4 shrink-0" aria-hidden="true" />
				{t("simulationNote")}
			</p>
		</section>
	);
}
