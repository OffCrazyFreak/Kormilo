import { Link } from "@tanstack/react-router";
import { CalendarClock } from "lucide-react";
import { useTranslations } from "use-intl";
import LevelSheet from "@/components/custom/app-shell/level-sheet";
import { Button } from "@/components/ui/button";
import { formatStudyDay } from "@/lib/dates/format-day";
import { daysBetween } from "@/lib/dates/study-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IExamDateChipProps {
	examDate: string | null;
	today: string;
	passed: boolean;
}

const CHIP_CLASS =
	"h-11 gap-2 rounded-full bg-[#ffb43c]/20 px-3.5 has-[>svg]:px-3.5 text-[0.85rem] font-semibold text-[#7a4600] hover:bg-[#ffb43c]/30 hover:text-[#7a4600] focus-visible:ring-ring/60 dark:text-[#ffd48a] dark:hover:bg-[#ffb43c]/30 dark:hover:text-[#ffd48a]";

export default function ExamDateChip({
	examDate,
	today,
	passed,
}: IExamDateChipProps) {
	const t = useTranslations("home.dateChip");
	const locale = useAppLocale();

	function chipText(): string {
		// Without a date the chip only exists for a passed exam.
		if (passed || examDate === null) {
			return t("passed");
		}

		const daysLeft = daysBetween(today, examDate);

		if (daysLeft > 0) {
			return t("upcoming", { days: daysLeft });
		}

		return daysLeft === 0
			? t("today")
			: t("past", { date: formatStudyDay(examDate, locale) });
	}

	// The category sheet has no passed switch, so a chip about a past or passed exam goes to where it is.
	const needsPassedSwitch =
		passed || examDate === null || daysBetween(today, examDate) < 0;

	if (needsPassedSwitch) {
		return (
			<Button asChild variant="ghost" className={CHIP_CLASS}>
				<Link to="/postavke" hash="priprema">
					<CalendarClock aria-hidden="true" />
					{chipText()}
				</Link>
			</Button>
		);
	}

	return (
		<LevelSheet>
			<Button type="button" variant="ghost" className={CHIP_CLASS}>
				<CalendarClock aria-hidden="true" />
				{chipText()}
			</Button>
		</LevelSheet>
	);
}
