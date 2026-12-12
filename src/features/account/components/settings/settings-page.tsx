import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import AccountSection from "@/features/account/components/settings/account-section";
import AppearanceSection from "@/features/account/components/settings/appearance-section";
import NotificationsSection from "@/features/account/components/settings/notifications-section";
import PreparationSection from "@/features/account/components/settings/preparation-section";
import SettingsAnchors from "@/features/account/components/settings/settings-anchors";
import SupportRow from "@/features/account/components/settings/support-row";
import useActiveSection from "@/features/account/components/settings/use-active-section";
import useAuthStatus from "@/lib/auth/use-auth-status";

const SECTION_IDS = ["priprema", "izgled", "obavijesti", "racun"] as const;

/** One page of settings for everyone: the preparation (kept on the account when there is one), the look of this device, notifications, then the account with deleting last. */
export default function SettingsPage() {
	const t = useTranslations("settings");
	const { viewer } = useAuthStatus();
	const activeId = useActiveSection(SECTION_IDS);

	const anchors = [
		{ id: SECTION_IDS[0], label: t("preparation.title") },
		{ id: SECTION_IDS[1], label: t("appearance.title") },
		{ id: SECTION_IDS[2], label: t("notifications.title") },
		{ id: SECTION_IDS[3], label: t("account.title") },
	];

	return (
		<PageShell>
			<h1 className="font-serif text-3xl leading-tight">{t("title")}</h1>

			<div className="mt-8 lg:grid lg:grid-cols-[10rem_minmax(0,40rem)] lg:gap-8">
				<SettingsAnchors
					label={t("sections")}
					items={anchors}
					activeId={activeId}
				/>

				<div className="space-y-8">
					<PreparationSection
						synced={
							viewer.status === "loading" ? null : viewer.status === "signed-in"
						}
					/>
					<AppearanceSection />
					<NotificationsSection />
					<AccountSection />
					<SupportRow />
				</div>
			</div>
		</PageShell>
	);
}
