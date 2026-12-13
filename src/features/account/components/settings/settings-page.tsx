import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import SettingsPageHeader from "@/components/custom/settings-list/settings-page-header";
import AppSection from "@/features/account/components/settings/app-section";
import AppearanceSection from "@/features/account/components/settings/appearance-section";
import DataSection from "@/features/account/components/settings/data-section";

/** What belongs to this device: how the app looks and runs, and the data it holds. */
export default function SettingsPage() {
	const t = useTranslations("settings");

	return (
		<PageShell>
			<SettingsPageHeader title={t("title")} lede={t("lede")} />

			<div className="mt-8 max-w-[40rem] space-y-8">
				<AppearanceSection />
				<AppSection />
				<DataSection />
			</div>
		</PageShell>
	);
}
