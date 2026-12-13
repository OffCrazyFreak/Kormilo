import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import SwitchRow from "@/components/custom/form/switch-row";
import ReminderNotice from "@/features/account/components/reminder-notice";
import ReminderSchedule from "@/features/account/components/reminder-schedule";
import useBrowserPush from "@/features/account/hooks/use-browser-push";
import { reminderBlocker } from "@/features/account/utils/reminder-blocker";
import type { IReminderSettings } from "@/features/account/utils/reminder-schema";
import useProgress from "@/lib/progress/use-progress";

interface IReminderPanelProps {
	settings: IReminderSettings;
	subscribing: boolean;
	onEnabledChange: (enabled: boolean) => void;
	onTimeChange: (timeOfDay: string) => Promise<void>;
}

export default function ReminderPanel({
	settings,
	subscribing,
	onEnabledChange,
	onTimeChange,
}: IReminderPanelProps) {
	const t = useTranslations("account.reminders");
	const { progress } = useProgress();
	const blocker = reminderBlocker(
		settings,
		useBrowserPush(),
		progress.passedAt !== null,
	);

	if (blocker) {
		return (
			<ReminderNotice
				text={t.rich(blocker, {
					// Only the iPhone message has a link: the install row of Postavke explains adding to the Home Screen.
					link: (chunks) => (
						<Link
							to="/postavke"
							hash="aplikacija"
							className="font-medium text-ocean underline underline-offset-2 dark:text-[#4cc2ff]"
						>
							{chunks}
						</Link>
					),
				})}
			/>
		);
	}

	return (
		<>
			<SwitchRow
				title={t("switchLabel")}
				description={
					settings.enabled
						? t("on", { time: settings.timeOfDay })
						: t("disabled")
				}
				checked={settings.enabled}
				onCheckedChange={onEnabledChange}
				disabled={subscribing}
				className="py-3"
			/>

			{settings.enabled && (
				<ReminderSchedule
					settings={settings}
					subscribing={subscribing}
					onEnableHere={() => onEnabledChange(true)}
					onTimeChange={onTimeChange}
				/>
			)}
		</>
	);
}
