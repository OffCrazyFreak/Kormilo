import { useRouterState } from "@tanstack/react-router";
import { Languages } from "lucide-react";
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
const SUGGESTION_ID = "language-suggestion";

/** Only the landing page and the lesson list: the places where a visitor picks what to read, never inside a lesson, practice or the exam. */
const SUGGESTION_PATHS: readonly string[] = ["/", "/lekcije"];

function isSuggestionPath(pathname: string): boolean {
	return SUGGESTION_PATHS.includes(
		stripLocale(pathname).replace(/(.)\/$/, "$1"),
	);
}

/** Offers the browser's language when the page is in another one and is one of `SUGGESTION_PATHS`: a toast the visitor can accept or dismiss, never a redirect. It renders nothing itself. */
export default function LanguageSuggestion() {
	const locale = useAppLocale();
	const t = useTranslations("languageSuggestion");
	const allowedHere = useRouterState({
		select: (state) => isSuggestionPath(state.location.pathname),
	});

	useEffect(() => {
		const target = suggestedLocale(locale);

		if (!target || !allowedHere) {
			return;
		}

		// The page settles first; a toast that appears with it would hide behind the loading screen.
		// Set before the cleanup dismisses the toast, because Sonner may call onDismiss after the visitor is already back on a suggestion page.
		let leaving = false;

		const timer = window.setTimeout(() => {
			toast(t(`${target}.text`), {
				id: SUGGESTION_ID,
				icon: <Languages size={22} aria-hidden />,
				classNames: { icon: "[&:not(.force-light_*)]:hidden!" },
				// Top right, below the header (see the Toaster), so it stays clear of the header buttons, the breadcrumb and the install banner.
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
				// Taken away because the visitor left these pages, which is not a "No thanks".
				onDismiss: () => {
					if (!leaving && isSuggestionPath(window.location.pathname)) {
						dismissLanguageSuggestion();
					}
				},
			});
		}, SUGGESTION_DELAY_MS);

		return () => {
			window.clearTimeout(timer);

			// Between the landing page and the lesson list the layout changes and this component remounts; the toast stays up so it does not flicker.
			if (!isSuggestionPath(window.location.pathname)) {
				leaving = true;
				toast.dismiss(SUGGESTION_ID);
			}
		};
	}, [locale, t, allowedHere]);

	return null;
}
