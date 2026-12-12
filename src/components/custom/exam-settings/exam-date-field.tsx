import { CalendarDays } from "lucide-react";
import { useId, useState } from "react";
import { useTranslations } from "use-intl";
import ExamDateCalendar from "@/components/custom/exam-settings/exam-date-calendar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { formatStudyDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { setExamDate } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

interface IExamDateFieldProps {
	className?: string;
}

/** The optional exam date, which only drives the countdown on the home page. */
export default function ExamDateField({ className }: IExamDateFieldProps) {
	const { progress, update } = useProgress();
	const locale = useAppLocale();
	const t = useTranslations("examSettings.examDate");
	const [open, setOpen] = useState(false);
	const id = useId();
	const hintId = `${id}-hint`;
	const day = progress.examDate;

	function saveDay(next: string | null) {
		update((current) => setExamDate(current, next));
		setOpen(false);
	}

	return (
		<div className={className}>
			<Label
				htmlFor={id}
				className="block text-[0.95rem] leading-6 font-semibold"
			>
				{t("label")}
			</Label>
			<p id={hintId} className="text-[0.85rem] text-muted-foreground">
				{t("hint")}
			</p>

			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						id={id}
						type="button"
						variant="outline"
						aria-describedby={hintId}
						className="mt-2 h-12 w-full justify-start rounded-xl border-2 border-border bg-card px-3 text-[1rem] font-normal shadow-none hover:bg-card dark:bg-card dark:hover:bg-card"
					>
						<CalendarDays className="size-4" aria-hidden="true" />
						{day ? (
							formatStudyDay(day, locale)
						) : (
							<span className="text-muted-foreground">{t("placeholder")}</span>
						)}
					</Button>
				</PopoverTrigger>

				<PopoverContent className="w-auto p-0" align="start">
					<ExamDateCalendar day={day} onChange={saveDay} />
				</PopoverContent>
			</Popover>
		</div>
	);
}
