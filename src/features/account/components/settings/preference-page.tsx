import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import SettingsPageHeader from "@/components/custom/settings-list/settings-page-header";
import NotificationsSection from "@/features/account/components/settings/notifications-section";
import PreparationSection from "@/features/account/components/settings/preparation-section";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** What the learner studies and when: the preparation, then the daily reminder. */
export default function PreferencePage() {
	const t = useTranslations("settings.preference");
	const { viewer } = useAuthStatus();

	return (
		<PageShell>
			<SettingsPageHeader title={t("title")} lede={t("lede")} />

			<div className="mt-8 max-w-[40rem] space-y-8">
				<PreparationSection
					synced={
						viewer.status === "loading" ? null : viewer.status === "signed-in"
					}
				/>
				<NotificationsSection />
			</div>
		</PageShell>
	);
}
