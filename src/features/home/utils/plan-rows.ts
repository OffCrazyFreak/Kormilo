import { type LinkProps, linkOptions } from "@tanstack/react-router";
import type { useTranslations } from "use-intl";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import { subjectPracticeLink } from "@/features/home/utils/practice-links";
import type { ISubjectReadiness } from "@/lib/progress/readiness";

export interface IPlanRow {
	id: "review" | "weakest" | "warmUp" | "mock" | "oral";
	title: string;
	detail?: string;
	link: LinkProps;
}

type PlanTranslator = ReturnType<typeof useTranslations<"home.plan">>;

interface IPlanFacts {
	t: PlanTranslator;
	subjectLabel: (id: string) => string;
	weakest: ISubjectReadiness | null;
	/** No finished mock exam yet. */
	firstMock: boolean;
	dueQuestions: number;
	dueCards: number;
}

function reviewRows({ t, dueQuestions }: IPlanFacts): IPlanRow[] {
	return dueQuestions > 0
		? [
				{
					id: "review",
					title: t("reviewDue", { count: dueQuestions }),
					link: linkOptions({
						to: "/vjezba/serija",
						search: { mode: "ponavljanje", length: 10 },
					}),
				},
			]
		: [];
}

function focusRow({ t, subjectLabel, weakest }: IPlanFacts): IPlanRow {
	if (!weakest) {
		return { id: "warmUp", title: t("warmUp"), link: subjectPracticeLink() };
	}

	return {
		id: "weakest",
		title: t(
			weakest.label === "premalo-podataka" ? "firstSubject" : "weakestSubject",
		),
		detail: subjectLabel(weakest.id),
		link: subjectPracticeLink(weakest.id),
	};
}

function mockRow({ t, firstMock }: IPlanFacts): IPlanRow {
	return {
		id: "mock",
		title: t(firstMock ? "firstMock" : "mockExam"),
		detail: t("mockDetail"),
		link: linkOptions({ to: "/ispit" }),
	};
}

function oralRow({ t, dueCards }: IPlanFacts): IPlanRow {
	return {
		id: "oral",
		title: t("oralCards"),
		detail: dueCards > 0 ? t("oralCardsDue", { count: dueCards }) : undefined,
		link: linkOptions({ to: "/vjezba/usmeno" }),
	};
}

/** Rows per tier, in order: the first is the band's button, the rest are numbered from 2. */
export const PLAN_ROWS: Partial<
	Record<PlanTier, (facts: IPlanFacts) => IPlanRow[]>
> = {
	soon: (facts) => [focusRow(facts), mockRow(facts)],
	final: (facts) => [
		...reviewRows(facts),
		focusRow(facts),
		mockRow(facts),
		oralRow(facts),
	],
};
