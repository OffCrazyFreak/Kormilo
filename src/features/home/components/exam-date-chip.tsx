import { CalendarClock } from "lucide-react";
import LevelSheet from "@/components/custom/app-shell/level-sheet";
import { Button } from "@/components/ui/button";
import { daysBetween } from "@/lib/dates/study-day";
import { pluralHr } from "@/lib/plural";

interface IExamDateChipProps {
	examDate: string;
	today: string;
}

function chipText(daysLeft: number): string {
	if (daysLeft > 0) {
		return `Ispit za ${daysLeft} ${pluralHr(daysLeft, "dan", "dana", "dana")}`;
	}

	return daysLeft === 0 ? "Ispit je danas" : "Ispit je prošao";
}

export default function ExamDateChip({ examDate, today }: IExamDateChipProps) {
	return (
		<LevelSheet>
			<Button
				type="button"
				variant="ghost"
				className="h-11 gap-1.5 rounded-full bg-[#ffb43c]/20 px-3.5 has-[>svg]:px-3.5 text-[0.85rem] font-semibold text-[#7a4600] hover:bg-[#ffb43c]/30 hover:text-[#7a4600] focus-visible:ring-ring/60 dark:text-[#ffd48a] dark:hover:bg-[#ffb43c]/30 dark:hover:text-[#ffd48a]"
			>
				<CalendarClock aria-hidden="true" />
				{chipText(daysBetween(today, examDate))}
			</Button>
		</LevelSheet>
	);
}
