import { type ChangeEvent, useId } from "react";
import { useTranslations } from "use-intl";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REMINDER_TIME_PATTERN } from "@/features/account/utils/reminder-schema";

interface IReminderTimeFieldProps {
	timeOfDay: string;
	timeZone: string;
	disabled: boolean;
	onChange: (timeOfDay: string) => void;
}

export default function ReminderTimeField({
	timeOfDay,
	timeZone,
	disabled,
	onChange,
}: IReminderTimeFieldProps) {
	const t = useTranslations("account.reminders");
	const id = useId();

	function handleChange(event: ChangeEvent<HTMLInputElement>) {
		const value = event.target.value;

		// The job runs every half hour, so a time between two runs is not offered; an empty or odd value is ignored.
		if (REMINDER_TIME_PATTERN.test(value)) {
			onChange(value);
		}
	}

	return (
		<div>
			<Label
				htmlFor={id}
				className="block text-[0.95rem] leading-6 font-semibold"
			>
				{t("timeLabel")}
			</Label>
			<Input
				id={id}
				type="time"
				step={1800}
				defaultValue={timeOfDay}
				disabled={disabled}
				onChange={handleChange}
				className="mt-2 h-12 rounded-xl border-2 border-border bg-card text-[1rem] shadow-none md:text-[1rem] dark:bg-card"
			/>
			<p className="mt-2 text-[0.85rem] text-muted-foreground">
				{t("timeZone", { zone: timeZone })}
			</p>
		</div>
	);
}
