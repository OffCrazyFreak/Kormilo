import { useTranslations } from "use-intl";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import CuriousRow from "@/features/account/components/settings/curious-row";
import InstallRow from "@/features/account/components/settings/install-row";
import RateRow from "@/features/account/components/settings/rate-row";
import ShareRow from "@/features/account/components/settings/share-row";
import SupportRow from "@/features/account/components/settings/support-row";

export default function AppSection() {
	const t = useTranslations("settings.app");

	return (
		<SettingsSection id="aplikacija" title={t("title")}>
			<InstallRow />
			<ShareRow />
			<RateRow />
			<SupportRow />
			<CuriousRow />
		</SettingsSection>
	);
}
