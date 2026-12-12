import { useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { WheelPicker, WheelPickerWrapper } from "@/components/ui/wheel-picker";

interface IReminderTimeFieldProps {
	timeOfDay: string;
	timeZone: string;
	disabled: boolean;
	onChange: (timeOfDay: string) => Promise<void>;
}

const HOURS = Array.from({ length: 24 }, (_, hour) => pad(hour));

// The job runs every quarter hour, so these are the only times it can honour.
const MINUTES = ["00", "15", "30", "45"];

// The wheel reports every tick of a scroll; the time is saved once it has rested this long.
const SETTLE_MS = 600;

function pad(value: number): string {
	return String(value).padStart(2, "0");
}

function toOptions(values: string[]) {
	return values.map((value) => ({ label: value, value }));
}

const HOUR_OPTIONS = toOptions(HOURS);

const MINUTE_OPTIONS = toOptions(MINUTES);

export default function ReminderTimeField({
	timeOfDay,
	timeZone,
	disabled,
	onChange,
}: IReminderTimeFieldProps) {
	const t = useTranslations("account.reminders");
	// What the wheels show while they move; null shows the saved time again, which also corrects a value that was not saved.
	const [draft, setDraft] = useState<string | null>(null);
	const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const [hours = "00", minutes = "00"] = (draft ?? timeOfDay).split(":");

	function handleChange(next: string) {
		setDraft(next);

		if (timer.current) {
			clearTimeout(timer.current);
		}

		timer.current = setTimeout(() => void settle(next), SETTLE_MS);
	}

	async function settle(next: string) {
		if (next !== timeOfDay) {
			await onChange(next);
		}

		setDraft(null);
	}

	return (
		<fieldset className="min-w-0">
			<legend className="text-[0.95rem] leading-6 font-semibold">
				{t("timeLabel")}
			</legend>

			<WheelPickerWrapper
				className={
					disabled
						? "pointer-events-none mt-2 max-w-44 opacity-60"
						: "mt-2 max-w-44"
				}
			>
				<WheelPicker
					label={t("hoursLabel")}
					options={HOUR_OPTIONS}
					value={hours}
					onValueChange={(value) => handleChange(`${value}:${minutes}`)}
					infinite
					visibleCount={12}
					optionItemHeight={40}
				/>
				<WheelPicker
					label={t("minutesLabel")}
					options={MINUTE_OPTIONS}
					value={minutes}
					onValueChange={(value) => handleChange(`${hours}:${value}`)}
					infinite
					visibleCount={12}
					optionItemHeight={40}
				/>
			</WheelPickerWrapper>

			<p className="mt-2 text-[0.85rem] text-muted-foreground">
				{t("timeZone", { zone: timeZone })}
			</p>
		</fieldset>
	);
}
