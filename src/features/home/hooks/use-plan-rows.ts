import { type LinkProps, linkOptions } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import useSubjectLabel from "@/components/custom/readiness/use-subject-label";
import type { ExamLevel } from "@/content/course-types";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import { subjectPracticeLink } from "@/features/home/utils/practice-links";
import useCourse from "@/lib/content/course-context";
import { ALL_DECKS, deckCards, deckStats } from "@/lib/practice/flashcard-deck";
import { modeQuestionIds } from "@/lib/practice/practice-pool";
import { finishedExamSessions } from "@/lib/progress/exam-session-selectors";
import type { IProgressState } from "@/lib/progress/progress-schema";
import type { ISubjectReadiness } from "@/lib/progress/readiness";

export interface IPlanRow {
	id: "review" | "weakest" | "warmUp" | "mock" | "oral";
	title: string;
	detail?: string;
	link: LinkProps;
}

interface IPlanInput {
	tier: PlanTier | null;
	progress: IProgressState;
	level: ExamLevel;
	today: string;
	weakest: ISubjectReadiness | null;
}

/** What is worth doing before the exam, in order: the first row is the primary button, the rest are numbered. */
export default function usePlanRows({
	tier,
	progress,
	level,
	today,
	weakest,
}: IPlanInput): IPlanRow[] {
	const course = useCourse();
	const t = useTranslations("home.plan");
	const subjectLabel = useSubjectLabel();

	// Before the last two weeks there is no plan, only the lesson.
	if (tier !== "soon" && tier !== "final") {
		return [];
	}

	const dueQuestions =
		tier === "final"
			? modeQuestionIds(
					course,
					{ mode: "ponavljanje", level },
					{ progress, today },
				).length
			: 0;
	const dueCards =
		tier === "final"
			? deckStats(
					deckCards(course, level, ALL_DECKS),
					progress.cardBoxes,
					today,
				).due
			: 0;
	const firstMock = finishedExamSessions(progress).length === 0;

	const rows: IPlanRow[] = [];

	if (tier === "final" && dueQuestions > 0) {
		rows.push({
			id: "review",
			title: t("reviewDue", { count: dueQuestions }),
			link: linkOptions({
				to: "/vjezba/serija",
				search: { mode: "ponavljanje", length: 10 },
			}),
		});
	}

	if (weakest) {
		rows.push({
			id: "weakest",
			title: t(
				weakest.label === "premalo-podataka"
					? "firstSubject"
					: "weakestSubject",
			),
			detail: subjectLabel(weakest.id),
			link: subjectPracticeLink(weakest.id),
		});
	} else {
		rows.push({
			id: "warmUp",
			title: t("warmUp"),
			link: subjectPracticeLink(),
		});
	}

	rows.push({
		id: "mock",
		title: t(firstMock ? "firstMock" : "mockExam"),
		detail: t("mockDetail"),
		link: linkOptions({ to: "/ispit" }),
	});

	if (tier === "final") {
		rows.push({
			id: "oral",
			title: t("oralCards"),
			detail: dueCards > 0 ? t("oralCardsDue", { count: dueCards }) : undefined,
			link: linkOptions({ to: "/vjezba/usmeno" }),
		});
	}

	return rows;
}
