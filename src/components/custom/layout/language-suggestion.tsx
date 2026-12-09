import { useEffect } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import {
	dismissLanguageSuggestion,
	saveLanguageChoice,
	suggestedLocale,
} from "@/lib/i18n/language-preference";
import { stripLocale, withLocale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";

const SUGGESTION_DELAY_MS = 1500;

/** Offers the browser's language when the page is in another one: a toast the visitor can accept or dismiss, never a redirect. It renders nothing itself. */
export default function LanguageSuggestion() {
	const locale = useAppLocale();
	const t = useTranslations("languageSuggestion");

	useEffect(() => {
		const target = suggestedLocale(locale);

		if (!target) {
			return;
		}

		// The page settles first; a toast that appears with it would hide behind the loading screen.
		const timer = window.setTimeout(() => {
			toast(t(`${target}.text`), {
				id: "language-suggestion",
				// Top right, so it stays clear of the breadcrumb and the install banner.
				position: "top-right",
				duration: Number.POSITIVE_INFINITY,
				action: {
					label: t(`${target}.action`),
					onClick: () => {
						saveLanguageChoice(target);

						const { pathname, search, hash } = window.location;

						window.location.assign(
							`${withLocale(stripLocale(pathname), target)}${search}${hash}`,
						);
					},
				},
				cancel: {
					label: t(`${target}.dismiss`),
					onClick: dismissLanguageSuggestion,
				},
				onDismiss: dismissLanguageSuggestion,
			});
		}, SUGGESTION_DELAY_MS);

		return () => window.clearTimeout(timer);
	}, [locale, t]);

	return null;
}
