import { useTranslations } from "use-intl";
import useSubjectLabel from "@/components/custom/readiness/use-subject-label";
import {
	type IReadiness,
	READY_ACCURACY,
	READY_COVERAGE,
} from "@/lib/progress/metrics/readiness";

/** One sentence that says where the learner stands, for the line under a page title. */
export default function useReadinessVerdict(readiness: IReadiness): string {
	const t = useTranslations("readiness.verdict");
	const subjectLabel = useSubjectLabel();
	const { weakest, subjects } = readiness;

	if (readiness.overall === "spreman") {
		return t("ready");
	}

	if (weakest === null) {
		return t("measuring");
	}

	if (weakest.label === "premalo-podataka") {
		return t("startHere", { subject: subjectLabel(weakest.id) });
	}

	if (subjects.length === 1) {
		return t("single", {
			accuracy: READY_ACCURACY * 100,
			coverage: READY_COVERAGE * 100,
		});
	}

	return t("gaps", {
		count: subjects.filter((subject) => subject.label !== "spreman").length,
		subject: subjectLabel(weakest.id),
	});
}
