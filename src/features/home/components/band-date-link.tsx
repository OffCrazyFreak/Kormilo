import { CalendarDays } from "lucide-react";
import { useTranslations } from "use-intl";
import ExamDateLink, {
	BAND_TEXT_BUTTON,
} from "@/features/home/components/exam-date-link";
import type { BandStage } from "@/features/home/utils/band-stage";
import { withLocale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IBandDateLinkProps {
	stage: BandStage;
}

/** Without a date: the date sheet. With a date gone by: the settings page, where the exam is marked passed or the date changed. Nothing otherwise. */
export default function BandDateLink({ stage }: IBandDateLinkProps) {
	const t = useTranslations("home.band");
	const locale = useAppLocale();

	if (stage === "undated") {
		return <ExamDateLink>{t("setDate")}</ExamDateLink>;
	}

	if (stage === "past") {
		// A plain address: the settings route and its #priprema section arrive with the settings page branch.
		return (
			<a
				href={`${withLocale("/postavke", locale)}#priprema`}
				className={BAND_TEXT_BUTTON}
			>
				<CalendarDays className="size-4" aria-hidden="true" />
				{t("examSettings")}
			</a>
		);
	}

	return null;
}
