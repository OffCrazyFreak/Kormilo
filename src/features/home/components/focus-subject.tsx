import { useTranslations } from "use-intl";
import SubjectLinkRow from "@/components/custom/readiness/subject-link-row";
import useReadinessVerdict from "@/components/custom/readiness/use-readiness-verdict";
import type { IReadiness } from "@/lib/progress/metrics/readiness";

interface IFocusSubjectProps {
	readiness: IReadiness;
	/** Questions per subject id, for the "seen of" figure on the row. */
	questionTotals: Record<string, number>;
}

/** The weakest subject as one flat row under the overall label, or the verdict sentence while no subject is measured. */
export default function FocusSubject({
	readiness,
	questionTotals,
}: IFocusSubjectProps) {
	const t = useTranslations("home.focus");
	const labelText = useTranslations("readiness.label");
	const verdict = useReadinessVerdict(readiness);
	const weakest = readiness.weakest;

	if (!weakest) {
		return <p className="mt-2 text-[0.95rem] leading-relaxed">{verdict}</p>;
	}

	return (
		<>
			<p className="mt-2 text-[0.95rem] text-muted-foreground">
				{t("overall", { label: labelText(readiness.overall) })}
			</p>

			<ul className="mt-3 border-t border-border">
				<SubjectLinkRow
					subject={weakest}
					questionTotal={questionTotals[weakest.id] ?? 0}
					weakest={readiness.subjects.length > 1}
				/>
			</ul>
		</>
	);
}
