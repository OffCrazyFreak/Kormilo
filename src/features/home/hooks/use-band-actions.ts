import { linkOptions } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import type { IBandAction } from "@/features/home/components/band/band-link";
import type { IPlanRow } from "@/features/home/utils/plan-rows";

type NextLesson = { lesson: ILesson; percent: number } | null;

interface IBandActions {
	primary: IBandAction;
	/** The lesson as the second button, while the plan owns the first. */
	secondary?: IBandAction;
}

function lessonAction(
	t: ReturnType<typeof useTranslations<"home.actions">>,
	target: NextLesson,
): IBandAction {
	if (!target) {
		return { label: t("goPractise"), link: linkOptions({ to: "/vjezba" }) };
	}

	return {
		label: t(target.percent > 0 ? "continueLesson" : "startLesson"),
		link: linkOptions({
			to: "/lekcije/$area/$lesson",
			params: { area: target.lesson.area, lesson: target.lesson.slug },
		}),
	};
}

/** The plan row as a button label, with the subject it names. */
function planAction(row: IPlanRow): IBandAction {
	return {
		label: row.detail ? `${row.title}: ${row.detail}` : row.title,
		link: row.link,
	};
}

/** The band's buttons: the first plan row when there is a plan, else the next lesson, else practice. The lesson stays as the second button until the exam. */
export default function useBandActions(
	target: NextLesson,
	planRows: IPlanRow[],
): IBandActions {
	const t = useTranslations("home.actions");
	const lesson = lessonAction(t, target);
	const first = planRows[0];

	if (!first) {
		return { primary: lesson };
	}

	return {
		primary: planAction(first),
		secondary: target ? lesson : undefined,
	};
}
