import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import { formatStudyDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IBandCopyInput {
	examDate: string | null;
	/** Whole days until the exam, 0 on the day itself, negative once it is past. */
	daysLeft: number | null;
	passed: boolean;
	tier: PlanTier | null;
	nextLesson: { lesson: ILesson; percent: number } | null;
	lessonsLeft: number;
}

interface IBandCopy {
	eyebrow: string;
	title: string;
	text: string;
}

function writtenDay(day: string, locale: string): string {
	return new Intl.DateTimeFormat(locale, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${day}T12:00:00Z`));
}

/** The words of the band for the stage the learner is in: passed, past date, upcoming exam in one of three tiers, or no date. */
export default function useBandCopy({
	examDate,
	daysLeft,
	passed,
	tier,
	nextLesson,
	lessonsLeft,
}: IBandCopyInput): IBandCopy {
	const t = useTranslations("home.band");
	const locale = useAppLocale();

	function farText() {
		if (nextLesson === null) {
			return t("allLessonsDone");
		}

		const pace = Math.ceil(lessonsLeft / (daysLeft ?? 1));
		const started = nextLesson.percent > 0;

		return [
			t("lessonsLeft", { count: lessonsLeft }),
			t("pace", { count: pace }),
			t(started ? "nextStarted" : "next", {
				title: nextLesson.lesson.title,
				percent: Math.round(nextLesson.percent * 100),
			}),
		].join(" ");
	}

	function upcomingText(): string {
		if (tier === "far") {
			return farText();
		}

		if (tier === "soon") {
			return t("soonText");
		}

		if (daysLeft !== null && daysLeft <= 1) {
			return t("restText");
		}

		return daysLeft !== null && daysLeft <= 3
			? t("repeatText")
			: t("finalText");
	}

	function noDateText(): string {
		if (nextLesson === null) {
			return t("doneText");
		}

		return [
			t("lessonsLeft", { count: lessonsLeft }),
			nextLesson.percent > 0
				? t("read", { percent: Math.round(nextLesson.percent * 100) })
				: "",
		]
			.join(" ")
			.trim();
	}

	function bandCopy(): IBandCopy {
		if (passed) {
			return {
				eyebrow: t("passedEyebrow"),
				title: t("passedTitle"),
				text: t("passedText"),
			};
		}

		if (examDate !== null && daysLeft !== null && daysLeft < 0) {
			return {
				eyebrow: t("pastEyebrow", { date: formatStudyDay(examDate, locale) }),
				title: t("pastTitle"),
				text: t("pastText"),
			};
		}

		if (examDate !== null && daysLeft !== null) {
			return {
				eyebrow: t("examDay", { date: writtenDay(examDate, locale) }),
				title: t("countdown", { days: daysLeft }),
				text: upcomingText(),
			};
		}

		return nextLesson
			? {
					eyebrow: t("nextEyebrow"),
					title: nextLesson.lesson.title,
					text: noDateText(),
				}
			: {
					eyebrow: t("doneEyebrow"),
					title: t("doneTitle"),
					text: noDateText(),
				};
	}

	return bandCopy();
}
