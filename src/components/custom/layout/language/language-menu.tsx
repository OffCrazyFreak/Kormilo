import { Languages } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	HEADER_CIRCLE,
	HEADER_ICON,
} from "@/components/custom/app-shell/header/header-control";
import LanguageMenuContent from "@/components/custom/layout/language/language-menu-content";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALE_NAMES } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

/** A round icon in the site header, drawn like the account and category buttons, that opens the languages. */
export default function LanguageMenu() {
	const t = useTranslations("languageSwitch");
	const locale = useAppLocale();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={t("changeCurrent", { language: LOCALE_NAMES[locale] })}
				className={HEADER_CIRCLE}
			>
				<Languages aria-hidden="true" className={HEADER_ICON} />
			</DropdownMenuTrigger>

			<LanguageMenuContent />
		</DropdownMenu>
	);
}
