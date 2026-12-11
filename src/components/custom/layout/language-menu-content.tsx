import { Check, LifeBuoy } from "lucide-react";
import { useLocale, useTranslations } from "use-intl";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import useLocaleHref from "@/components/custom/layout/use-locale-href";
import {
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { saveLanguageChoice } from "@/lib/i18n/language-preference";
import {
	ENABLED_LOCALES,
	LOCALE_FLAGS,
	LOCALE_NAMES,
} from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

const MENU_ITEM = "min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]";

interface ILanguageMenuContentProps {
	/** Where the menu opens from its trigger; the sidebar opens it to the side. */
	side?: "bottom" | "right";
	/** Adds a support item under the languages, for the phone top bar where support has no other place. */
	onSupport?: () => void;
}

/** The languages with their flags, shared by the header icon and the sidebar row. The items are plain links, so the page loads again in the new language, and the language is part of the address. */
export default function LanguageMenuContent({
	side = "bottom",
	onSupport,
}: ILanguageMenuContentProps) {
	const t = useTranslations("contact");
	const current = useLocale();
	const hrefFor = useLocaleHref();
	const isLanding = useIsLanding();

	return (
		<DropdownMenuContent
			side={side}
			align="end"
			// The menu is drawn outside the landing's light wrapper, so it needs the class itself.
			className={cn("min-w-44 rounded-2xl p-1.5", isLanding && "force-light")}
		>
			{ENABLED_LOCALES.map((locale) => {
				const active = locale === current;

				return (
					<DropdownMenuItem
						key={locale}
						asChild
						className={MENU_ITEM}
						textValue={LOCALE_NAMES[locale]}
					>
						<a
							href={hrefFor(locale)}
							hrefLang={locale}
							lang={locale}
							aria-current={active ? "true" : undefined}
							onClick={() => saveLanguageChoice(locale)}
						>
							<span aria-hidden="true" className="text-lg leading-none">
								{LOCALE_FLAGS[locale]}
							</span>
							{LOCALE_NAMES[locale]}
							{active && <Check aria-hidden="true" className="ml-auto" />}
						</a>
					</DropdownMenuItem>
				);
			})}

			{onSupport && (
				<>
					<DropdownMenuSeparator />

					<DropdownMenuItem className={MENU_ITEM} onSelect={onSupport}>
						<LifeBuoy aria-hidden="true" />
						{t("menuLabel")}
					</DropdownMenuItem>
				</>
			)}
		</DropdownMenuContent>
	);
}
