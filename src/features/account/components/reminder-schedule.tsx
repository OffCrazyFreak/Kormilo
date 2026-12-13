import ReminderHereNotice from "@/features/account/components/reminder-here-notice";
import ReminderTimeField from "@/features/account/components/reminder-time-field";
import type { IReminderSettings } from "@/features/account/utils/reminder-schema";

interface IReminderScheduleProps {
	settings: IReminderSettings;
	subscribing: boolean;
	onEnableHere: () => void;
	onTimeChange: (timeOfDay: string) => Promise<void>;
}

/** What the learner can adjust while the reminder is on: the time and this browser's subscription. */
export default function ReminderSchedule({
	settings,
	subscribing,
	onEnableHere,
	onTimeChange,
}: IReminderScheduleProps) {
	return (
		<>
			<ReminderTimeField
				timeOfDay={settings.timeOfDay}
				timeZone={settings.timeZone}
				disabled={subscribing}
				onChange={onTimeChange}
			/>

			{/* Last, because it appears once the service worker answers and must not push the time field down. */}
			{settings.available && (
				<ReminderHereNotice
					registeredEndpoints={settings.registeredEndpoints}
					disabled={subscribing}
					onEnableHere={onEnableHere}
				/>
			)}
		</>
	);
}
