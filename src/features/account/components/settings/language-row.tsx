import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";
import LanguageMenuContent from "@/components/custom/layout/language/language-menu-content";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { SETTING_VALUE_CLASS } from "@/components/custom/settings-list/setting-value-class";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALE_NAMES } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

/** The language as a settings row: its name on the right, the menu of links to each language when tapped. */
export default function LanguageRow() {
	const locale = useAppLocale();
	const t = useTranslations("languageSwitch");

	return (
		<SettingRow title={t("title")}>
			<DropdownMenu>
				<DropdownMenuTrigger
					aria-label={t("changeCurrent", { language: LOCALE_NAMES[locale] })}
					className={SETTING_VALUE_CLASS}
				>
					<span lang={locale}>{LOCALE_NAMES[locale]}</span>
					<ChevronRight className="size-4" aria-hidden="true" />
				</DropdownMenuTrigger>

				<LanguageMenuContent />
			</DropdownMenu>
		</SettingRow>
	);
}
