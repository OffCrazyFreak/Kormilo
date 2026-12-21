import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "use-intl";
import useReadinessVerdict from "@/components/custom/readiness/use-readiness-verdict";
import type { IReadiness } from "@/lib/progress/metrics/readiness";

interface IReadinessVerdictSectionProps {
	readiness: IReadiness;
}

/** Where the learner stands in one line, for the weeks when the plan already names what to practise. */
export default function ReadinessVerdictSection({
	readiness,
}: IReadinessVerdictSectionProps) {
	const t = useTranslations("home.readiness");
	const labelText = useTranslations("readiness.label");
	const verdict = useReadinessVerdict(readiness);

	return (
		<section aria-labelledby="readiness-title">
			<h2 id="readiness-title" className="font-serif text-xl">
				{t("title")}
			</h2>
			<p className="mt-2 font-semibold">{labelText(readiness.overall)}</p>
			<p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
				{verdict}
			</p>
			<Link
				to="/napredak"
				className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0a63b0] underline-offset-2 focus-visible:outline-hidden hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:text-[#4cc2ff]"
			>
				{t("allSubjects")}
				<ArrowRight className="size-4" aria-hidden="true" />
			</Link>
		</section>
	);
}
