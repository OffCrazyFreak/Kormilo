import { Languages } from "lucide-react";
import { useTranslations } from "use-intl";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";
import LanguageMenuContent from "@/components/custom/layout/language-menu-content";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCALE_NAMES } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

/** A round icon in the site header and the phone top bar, drawn like the account and category buttons, that opens the languages. */
export default function LanguageMenu() {
	const t = useTranslations("languageSwitch");
	const locale = useAppLocale();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				aria-label={t("changeCurrent", { language: LOCALE_NAMES[locale] })}
				className={HEADER_CIRCLE_TAP_AREA}
			>
				<HeaderCircle>
					<Languages aria-hidden="true" className="size-4" />
				</HeaderCircle>
			</DropdownMenuTrigger>

			<LanguageMenuContent />
		</DropdownMenu>
	);
}
