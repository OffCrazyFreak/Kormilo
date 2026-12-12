import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import FocusSubject from "@/features/home/components/focus-subject";
import WeakAreaList from "@/features/home/components/weak-area-list";
import { subjectPracticeLink } from "@/features/home/utils/practice-links";
import type { IWeakArea } from "@/features/home/utils/weak-area-list";
import type { IReadiness, ISubjectReadiness } from "@/lib/progress/readiness";

interface IPracticeFocusSectionProps {
	readiness: IReadiness;
	/** Questions per subject id, for the "seen of" figure on the row. */
	questionTotals: Record<string, number>;
	weakAreas: IWeakArea[];
}

function buttonKey(weakest: ISubjectReadiness | null) {
	if (!weakest) {
		return "practiseAny";
	}

	return weakest.label === "premalo-podataka"
		? "practiseFirst"
		: "practiseWeakest";
}

/** The one subject worth practising now, and the areas under 70 percent. */
export default function PracticeFocusSection({
	readiness,
	questionTotals,
	weakAreas,
}: IPracticeFocusSectionProps) {
	const t = useTranslations("home.focus");

	return (
		<section aria-labelledby="focus-title">
			<h2 id="focus-title" className="font-serif text-xl">
				{t("title")}
			</h2>

			<FocusSubject readiness={readiness} questionTotals={questionTotals} />

			<Button
				asChild
				variant="outline"
				className="mt-3 h-12 w-full rounded-full font-semibold sm:w-auto sm:px-8"
			>
				<Link {...subjectPracticeLink(readiness.weakest?.id)}>
					{t(buttonKey(readiness.weakest))}
				</Link>
			</Button>

			<WeakAreaList areas={weakAreas} />
		</section>
	);
}
