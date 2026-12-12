import { useTranslations } from "use-intl";
import SettingRow from "@/components/custom/settings-list/setting-row";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import { Button } from "@/components/ui/button";
import ClearProgressDialog from "@/features/account/components/settings/clear-progress-dialog";
import DangerRow from "@/features/account/components/settings/danger-row";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** No account: the way in, and wiping the progress this browser holds in its own danger row. */
export default function AnonymousAccount() {
	const { googleSignIn } = useAuthStatus();
	const t = useTranslations("settings.account");
	const tNotifications = useTranslations("settings.notifications");

	return (
		<SettingsSection
			id="racun"
			title={t("title")}
			footer={
				<DangerRow
					title={t("clear.title")}
					description={t("clear.description")}
				>
					<ClearProgressDialog />
				</DangerRow>
			}
		>
			<SettingRow
				title={t("anonymousTitle")}
				description={t("anonymousDescription")}
			>
				{googleSignIn && (
					<Button
						type="button"
						onClick={() => signInWithGoogle()}
						className="h-11 rounded-full px-4 font-semibold"
					>
						{tNotifications("signIn")}
					</Button>
				)}
			</SettingRow>
		</SettingsSection>
	);
}
