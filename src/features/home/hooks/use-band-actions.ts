import { linkOptions } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import type { IBandAction } from "@/features/home/components/band-link";
import type { IPlanRow } from "@/features/home/hooks/use-plan-rows";

/** From this many days before the exam the lesson steps back to a text link. */
const LESSON_LINK_DAYS = 3;

interface IBandActions {
	primary: IBandAction;
	/** The lesson as a second button, while it is still worth a button. */
	secondary?: IBandAction;
	/** The lesson is only a text link under the plan. */
	lessonAsLink: boolean;
}

/** The band's buttons: the first plan row when there is a plan, else the next lesson, else practice. */
export default function useBandActions(
	target: { lesson: ILesson; percent: number } | null,
	planRows: IPlanRow[],
	daysLeft: number | null,
): IBandActions {
	const t = useTranslations("home.actions");

	const lesson: IBandAction = target
		? {
				label: t(target.percent > 0 ? "continueLesson" : "startLesson"),
				link: linkOptions({
					to: "/ucenje/$area/$lesson",
					params: { area: target.lesson.area, lesson: target.lesson.slug },
				}),
			}
		: { label: t("goPractise"), link: linkOptions({ to: "/vjezba" }) };

	const first = planRows[0];

	if (!first) {
		return { primary: lesson, lessonAsLink: false };
	}

	const lessonAsLink =
		target !== null && daysLeft !== null && daysLeft <= LESSON_LINK_DAYS;

	return {
		primary: { label: first.title, link: first.link },
		secondary: target && !lessonAsLink ? lesson : undefined,
		lessonAsLink,
	};
}
