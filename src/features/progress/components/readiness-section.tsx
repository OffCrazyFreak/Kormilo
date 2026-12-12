import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import ReadinessExplainer from "@/components/custom/readiness/readiness-explainer";
import SubjectLinkRow from "@/components/custom/readiness/subject-link-row";
import useSubjectLabel from "@/components/custom/readiness/use-subject-label";
import { Button } from "@/components/ui/button";
import { isExamSubjectId } from "@/content/voditelj-brodice/subjects";
import type { IReadiness } from "@/lib/progress/readiness";

interface IReadinessSectionProps {
	readiness: IReadiness;
	/** Questions per subject id, for the "seen of" figure on each row. */
	questionTotals: Record<string, number>;
}

export default function ReadinessSection({
	readiness,
	questionTotals,
}: IReadinessSectionProps) {
	const t = useTranslations("progress.readiness");
	const labelText = useTranslations("readiness.label");
	const subjectLabel = useSubjectLabel();
	const weakest = readiness.weakest;
	const showWeakest = readiness.subjects.length > 1 && weakest !== null;
	const startHere = weakest?.label === "premalo-podataka";

	return (
		<section aria-labelledby="readiness-title">
			<h2 id="readiness-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			<p className="mt-3 font-serif text-[2rem] leading-tight">
				{labelText(readiness.overall)}
			</p>

			{showWeakest && weakest && (
				<p className="mt-1 text-[0.95rem]">
					{t.rich(startHere ? "startHere" : "weakest", {
						subject: subjectLabel(weakest.id),
						accent: (chunks) => (
							<span className="font-semibold text-[#a35f00] dark:text-[#ffd48a]">
								{chunks}
							</span>
						),
					})}
				</p>
			)}

			<ul className="mt-4 border-t border-border">
				{readiness.subjects.map((subject) => (
					<SubjectLinkRow
						key={subject.id}
						subject={subject}
						questionTotal={questionTotals[subject.id] ?? 0}
						weakest={showWeakest && subject.id === weakest?.id}
					/>
				))}
			</ul>

			<p className="mt-3 text-[0.88rem] leading-relaxed text-muted-foreground">
				{t("note")}
			</p>

			<ReadinessExplainer />

			{weakest && (
				<Button asChild className="mt-3 h-12 w-full rounded-full font-semibold">
					<Link
						to="/vjezba/serija"
						search={{
							mode: "mjesovito",
							subject: isExamSubjectId(weakest.id) ? weakest.id : undefined,
							length: 10,
						}}
					>
						{t(startHere ? "practiseFirst" : "practiseWeakest")}
					</Link>
				</Button>
			)}
		</section>
	);
}
