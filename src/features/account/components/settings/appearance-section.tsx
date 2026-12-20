import { useTranslations } from "use-intl";
import ThemeSwitch from "@/components/custom/app-shell/account-menu/theme-switch";
import SettingRow from "@/components/custom/settings-list/setting-row";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import HapticsRow from "@/features/account/components/settings/haptics-row";
import LanguageRow from "@/features/account/components/settings/language-row";

export default function AppearanceSection() {
	const t = useTranslations("settings.appearance");

	return (
		<SettingsSection id="izgled" title={t("title")} hint={t("hint")}>
			<SettingRow title={t("theme")} stacked>
				<ThemeSwitch />
			</SettingRow>

			<LanguageRow />
			<HapticsRow />
		</SettingsSection>
	);
}
