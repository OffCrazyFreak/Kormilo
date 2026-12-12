import { Lock } from "lucide-react";
import { useTranslations } from "use-intl";
import SettingRow from "@/components/custom/settings-list/setting-row";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import ReminderForm from "@/features/account/components/reminder-form";
import InstallRow from "@/features/account/components/settings/install-row";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** The daily reminder needs an account, so an anonymous learner sees it locked with the way in. */
export default function NotificationsSection() {
	const { googleSignIn, viewer } = useAuthStatus();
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
					{googleSignIn && (
						<Button
							type="button"
							onClick={() => signInWithGoogle()}
							className="h-11 rounded-full px-4 font-semibold"
						>
							<Lock className="size-4" aria-hidden="true" />
							{t("signIn")}
						</Button>
					)}
				</SettingRow>
			)}

			<InstallRow />
		</SettingsSection>
	);
}
