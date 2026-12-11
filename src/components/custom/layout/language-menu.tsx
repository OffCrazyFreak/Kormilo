import { Check, Languages } from "lucide-react";
import { useLocale, useTranslations } from "use-intl";
import useLocaleHref from "@/components/custom/layout/use-locale-href";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { saveLanguageChoice } from "@/lib/i18n/language-preference";
import {
	ENABLED_LOCALES,
	LOCALE_FLAGS,
	LOCALE_NAMES,
} from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

const MENU_ITEM = "min-h-11 cursor-pointer gap-3 px-3 text-[0.95rem]";

interface ILanguageMenuProps {
	className?: string;
}

/** An icon that opens the languages, each with its flag. The items are plain links, so the page loads again in the new language, and the language is part of the address. */
export default function LanguageMenu({ className }: ILanguageMenuProps) {
	const current = useLocale();
	const t = useTranslations("languageSwitch");
	const hrefFor = useLocaleHref();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					size="icon"
					aria-label={t("change")}
					className={cn("rounded-full text-muted-foreground", className)}
				>
					<Languages aria-hidden="true" />
				</Button>
			</DropdownMenuTrigger>

			<DropdownMenuContent align="end" className="min-w-44 rounded-2xl p-1.5">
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
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
