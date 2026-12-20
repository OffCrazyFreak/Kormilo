import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { useTranslations } from "use-intl";
import ExamDateLink, {
	BAND_TEXT_BUTTON,
} from "@/features/home/components/exam/exam-date-link";
import type { BandStage } from "@/features/home/utils/band-stage";

interface IBandDateLinkProps {
	stage: BandStage;
}

/** Without a date or with one gone by: Preference, where the exam is marked passed or the date changed. Nothing otherwise. */
export default function BandDateLink({ stage }: IBandDateLinkProps) {
	const t = useTranslations("home.band");

	if (stage === "undated") {
		return <ExamDateLink>{t("setDate")}</ExamDateLink>;
	}

	if (stage === "past") {
		return (
			<Link to="/preference" className={BAND_TEXT_BUTTON}>
				<CalendarDays className="size-4" aria-hidden="true" />
				{t("examSettings")}
			</Link>
		);
	}

	return null;
}
