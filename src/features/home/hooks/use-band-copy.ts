import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import { bandCopy, type IBandCopy } from "@/features/home/utils/band-copy";
import { bandStage } from "@/features/home/utils/band-stage";
import type { PlanTier } from "@/features/home/utils/plan-tier";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IBandCopyInput {
	examDate: string | null;
	daysLeft: number | null;
	passed: boolean;
	tier: PlanTier | null;
	nextLesson: { lesson: ILesson; percent: number } | null;
	lessonsLeft: number;
}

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

	return bandCopy(bandStage(daysLeft, passed), {
		t,
		locale,
		examDate: examDate ?? "",
		daysLeft: daysLeft ?? 0,
		tier,
		nextLesson,
		lessonsLeft,
	});
}
