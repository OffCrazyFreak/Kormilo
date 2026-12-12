import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import SubjectLinkRow from "@/components/custom/readiness/subject-link-row";
import useReadinessVerdict from "@/components/custom/readiness/use-readiness-verdict";
import { Button } from "@/components/ui/button";
import { subjectPracticeLink } from "@/features/home/utils/practice-links";
import type { IWeakArea } from "@/features/home/utils/weak-area-list";
import type { IReadiness } from "@/lib/progress/readiness";

interface IPracticeFocusSectionProps {
	readiness: IReadiness;
	/** Questions per subject id, for the "seen of" figure on the row. */
	questionTotals: Record<string, number>;
	weakAreas: IWeakArea[];
}

/** The one subject worth practising now, and the areas under 70 percent inside it. */
export default function PracticeFocusSection({
	readiness,
	questionTotals,
	weakAreas,
}: IPracticeFocusSectionProps) {
	const t = useTranslations("home.focus");
	const labelText = useTranslations("readiness.label");
	const verdict = useReadinessVerdict(readiness);
	const weakest = readiness.weakest;
	const startHere = weakest?.label === "premalo-podataka";

	function buttonKey() {
		if (!weakest) {
			return "practiseAny";
		}

		return startHere ? "practiseFirst" : "practiseWeakest";
	}

	return (
		<section aria-labelledby="focus-title">
			<h2 id="focus-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			{weakest ? (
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
			) : (
				<p className="mt-2 text-[0.95rem] leading-relaxed">{verdict}</p>
			)}

			<Button
				asChild
				variant="outline"
				className="mt-3 h-12 w-full rounded-full font-semibold sm:w-auto sm:px-8"
			>
				<Link {...subjectPracticeLink(weakest?.id)}>{t(buttonKey())}</Link>
			</Button>

			{weakAreas.length > 0 && (
				<div className="mt-8">
					<h3 className="text-[0.95rem] font-semibold">{t("areasTitle")}</h3>

					<ul className="mt-2 border-t border-border">
						{weakAreas.map(({ area, accuracy, answered }) => (
							<li key={area.slug} className="border-b border-border">
								<Link
									to="/vjezba/serija"
									search={{ mode: "podrucje", area: area.slug, length: 10 }}
									className="flex min-h-11 items-center gap-3 py-2 pl-3 text-foreground hover:bg-accent/50 hover:text-foreground"
								>
									<span className="min-w-0 flex-1">
										<span className="block font-semibold leading-snug">
											{area.title}
										</span>
										<span className="block text-[0.82rem] text-muted-foreground">
											{t("areaStats", {
												percent: Math.round(accuracy * 100),
												answered,
											})}
										</span>
									</span>
									<ChevronRight
										className="size-4 shrink-0 text-muted-foreground"
										aria-hidden="true"
									/>
								</Link>
							</li>
						))}
					</ul>
				</div>
			)}
		</section>
	);
}
