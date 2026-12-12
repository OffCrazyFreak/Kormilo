import type { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import type { BandStage } from "@/features/home/utils/band-stage";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import { formatStudyDay } from "@/lib/dates/format-day";
import type { Locale } from "@/lib/i18n/locales";

type BandTranslator = ReturnType<typeof useTranslations<"home.band">>;

interface IBandCopyFacts {
	t: BandTranslator;
	locale: Locale;
	/** Empty while no date is set. */
	examDate: string;
	/** Whole days until the exam, 0 on the day itself, negative once it is past. */
	daysLeft: number;
	tier: PlanTier | null;
	nextLesson: { lesson: ILesson; percent: number } | null;
	lessonsLeft: number;
}

export interface IBandCopy {
	eyebrow: string;
	title: string;
	text: string;
}

function writtenDay(day: string, locale: Locale): string {
	return new Intl.DateTimeFormat(locale, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${day}T12:00:00Z`));
}

function farText({ t, nextLesson, lessonsLeft, daysLeft }: IBandCopyFacts) {
	if (nextLesson === null) {
		return t("allLessonsDone");
	}

	const percent = Math.round(nextLesson.percent * 100);

	return [
		t("lessonsLeft", { count: lessonsLeft }),
		t("pace", { count: Math.ceil(lessonsLeft / daysLeft) }),
		t(nextLesson.percent > 0 ? "nextStarted" : "next", {
			title: nextLesson.lesson.title,
			percent,
		}),
	].join(" ");
}

function finalText({ t, daysLeft }: IBandCopyFacts) {
	if (daysLeft <= 1) {
		return t("restText");
	}

	return t(daysLeft <= 3 ? "repeatText" : "finalText");
}

const UPCOMING_TEXT: Record<PlanTier, (facts: IBandCopyFacts) => string> = {
	far: farText,
	soon: ({ t }) => t("soonText"),
	final: finalText,
};

function upcomingCopy(facts: IBandCopyFacts): IBandCopy {
	const { t, locale, examDate, daysLeft, tier } = facts;

	return {
		eyebrow: t("examDay", { date: writtenDay(examDate, locale) }),
		title: t("countdown", { days: daysLeft }),
		text: UPCOMING_TEXT[tier ?? "far"](facts),
	};
}

function pastCopy({ t, locale, examDate }: IBandCopyFacts): IBandCopy {
	return {
		eyebrow: t("pastEyebrow", { date: formatStudyDay(examDate, locale) }),
		title: t("pastTitle"),
		text: t("pastText"),
	};
}

function passedCopy({ t }: IBandCopyFacts): IBandCopy {
	return {
		eyebrow: t("passedEyebrow"),
		title: t("passedTitle"),
		text: t("passedText"),
	};
}

function undatedText({ t, nextLesson, lessonsLeft }: IBandCopyFacts): string {
	if (nextLesson === null) {
		return t("doneText");
	}

	const left = t("lessonsLeft", { count: lessonsLeft });

	return nextLesson.percent > 0
		? `${left} ${t("read", { percent: Math.round(nextLesson.percent * 100) })}`
		: left;
}

function undatedCopy(facts: IBandCopyFacts): IBandCopy {
	const { t, nextLesson } = facts;

	return {
		eyebrow: t(nextLesson ? "nextEyebrow" : "doneEyebrow"),
		title: nextLesson ? nextLesson.lesson.title : t("doneTitle"),
		text: undatedText(facts),
	};
}

const STAGE_COPY: Record<BandStage, (facts: IBandCopyFacts) => IBandCopy> = {
	passed: passedCopy,
	past: pastCopy,
	upcoming: upcomingCopy,
	undated: undatedCopy,
};

/** The words of the band for the learner's stage with the exam. */
export function bandCopy(stage: BandStage, facts: IBandCopyFacts): IBandCopy {
	return STAGE_COPY[stage](facts);
}
