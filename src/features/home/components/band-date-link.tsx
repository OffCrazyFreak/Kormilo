import { useTranslations } from "use-intl";
import ExamDateLink from "@/features/home/components/exam-date-link";
import type { BandStage } from "@/features/home/utils/band-stage";

interface IBandDateLinkProps {
	stage: BandStage;
}

const LINK_TEXT = { undated: "setDate", past: "changeDate" } as const;

/** Offers the date sheet where the date is missing or gone by, and nothing otherwise. */
export default function BandDateLink({ stage }: IBandDateLinkProps) {
	const t = useTranslations("home.band");
	const key = stage === "undated" || stage === "past" ? LINK_TEXT[stage] : null;

	return key ? <ExamDateLink>{t(key)}</ExamDateLink> : null;
}
