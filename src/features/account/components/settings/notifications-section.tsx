import { useTranslations } from "use-intl";
import SignInButton from "@/components/custom/auth/sign-in-button";
import SettingRow from "@/components/custom/settings-list/setting-row";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import { Skeleton } from "@/components/ui/skeleton";
import ReminderForm from "@/features/account/components/reminder-form";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** The daily reminder needs an account, so an anonymous learner sees it locked with the way in. */
export default function NotificationsSection() {
	const { viewer } = useAuthStatus();
	const t = useTranslations("settings.notifications");
	const tReminder = useTranslations("account.reminders");

	return (
		<SettingsSection id="obavijesti" title={t("title")}>
			{viewer.status === "signed-in" && <ReminderForm />}

			{viewer.status === "loading" && (
				<Skeleton className="my-3 h-14 w-full rounded-xl" />
			)}

			{viewer.status === "anonymous" && (
				<SettingRow title={tReminder("switchLabel")} description={t("locked")}>
					<SignInButton variant="row" />
				</SettingRow>
			)}
		</SettingsSection>
	);
}
