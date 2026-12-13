import { CalendarDays } from "lucide-react";
import { useId, useState } from "react";
import { useTranslations } from "use-intl";
import ExamDateCalendar from "@/components/custom/exam-settings/exam-date-calendar";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { SETTING_VALUE_CLASS } from "@/components/custom/settings-list/setting-value-class";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { formatStudyDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { setExamDate } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

/** The exam date as a settings row: the day on the right, a calendar when tapped. */
export default function ExamDateRow() {
	const { progress, update } = useProgress();
	const locale = useAppLocale();
	const t = useTranslations("examSettings.examDate");
	const tPreparation = useTranslations("settings.preparation");
	const [open, setOpen] = useState(false);
	const id = useId();
	const day = progress.examDate;

	function saveDay(next: string | null) {
		update((current) => setExamDate(current, next));
		setOpen(false);
	}

	return (
		<SettingRow
			title={t("label")}
			description={tPreparation("examDateHint")}
			controlId={id}
		>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						id={id}
						type="button"
						variant="ghost"
						size="compact"
						className={SETTING_VALUE_CLASS}
					>
						<CalendarDays className="size-4" aria-hidden="true" />
						{day ? formatStudyDay(day, locale) : t("placeholder")}
					</Button>
				</PopoverTrigger>

				<PopoverContent className="w-auto p-0" align="end">
					<ExamDateCalendar day={day} onChange={saveDay} />
				</PopoverContent>
			</Popover>
		</SettingRow>
	);
}
