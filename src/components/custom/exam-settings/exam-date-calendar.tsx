import { X } from "lucide-react";
import { de, enGB, hr, hu, it, sl } from "react-day-picker/locale";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import type { Locale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface IExamDateCalendarProps {
	/** The saved day as YYYY-MM-DD, or null while there is none. */
	day: string | null;
	onChange: (day: string | null) => void;
}

const CALENDAR_LOCALES = { hr, en: enGB, de, it, sl, hu } satisfies Record<
	Locale,
	unknown
>;

// The progress stores the day as YYYY-MM-DD; the calendar works with local dates.
function parseDay(day: string): Date {
	const [year = 0, month = 1, dayOfMonth = 1] = day.split("-").map(Number);

	return new Date(year, month - 1, dayOfMonth);
}

function toDay(date: Date): string {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const dayOfMonth = String(date.getDate()).padStart(2, "0");

	return `${date.getFullYear()}-${month}-${dayOfMonth}`;
}

/** The calendar and the "clear" button inside the exam date popover, used by the exam date row of Preference. */
export default function ExamDateCalendar({
	day,
	onChange,
}: IExamDateCalendarProps) {
	const locale = useAppLocale();
	const t = useTranslations("examSettings.examDate");

	return (
		<>
			<Calendar
				mode="single"
				required
				weekStartsOn={1}
				locale={CALENDAR_LOCALES[locale]}
				selected={day ? parseDay(day) : undefined}
				defaultMonth={day ? parseDay(day) : undefined}
				onSelect={(date) => onChange(toDay(date))}
			/>

			{day && (
				<div className="border-t border-border p-2">
					<Button
						size="compact"
						type="button"
						variant="ghost"
						onClick={() => onChange(null)}
						className="h-10 w-full rounded-lg"
					>
						<X className="size-4" aria-hidden="true" />
						{t("clear")}
					</Button>
				</div>
			)}
		</>
	);
}
