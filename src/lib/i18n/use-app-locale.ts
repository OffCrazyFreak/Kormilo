import { useLocale } from "use-intl";
import type { Locale } from "@/lib/i18n/locales";

/** The language of the page as the app's own type; `useLocale` only knows it is a string. */
export default function useAppLocale(): Locale {
	return useLocale() as Locale;
}
