import { useRouterState } from "@tanstack/react-router";
import { type Locale, withLocale } from "@/lib/i18n/locales";

/** The address of the current page in another language. The router's address has no language prefix; the query is kept, the hash is not (it is only known in the browser). */
export default function useLocaleHref() {
	const { pathname, searchStr } = useRouterState({ select: (s) => s.location });

	return (locale: Locale) => `${withLocale(pathname, locale)}${searchStr}`;
}
