export const LOCALES = ["hr", "en", "de"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "hr";

/** The languages visitors can reach. English and German are built behind this list and go live by being added to it. */
const ENABLED_LOCALES: readonly Locale[] = ["hr"];

function localeFromSegment(
	segment: string | undefined,
	candidates: readonly Locale[],
): Locale | undefined {
	return candidates.find((locale) => locale === segment);
}

/** The language of an address: an enabled prefix, otherwise Croatian, which has no prefix. */
export function localeOfPath(pathname: string): Locale {
	return (
		localeFromSegment(pathname.split("/")[1], ENABLED_LOCALES) ?? DEFAULT_LOCALE
	);
}

/** The address without its language prefix; pass `LOCALES` to also strip a language that is not live yet. */
export function stripLocale(
	pathname: string,
	candidates: readonly Locale[] = ENABLED_LOCALES,
): string {
	const prefix = localeFromSegment(pathname.split("/")[1], candidates);

	if (!prefix || prefix === DEFAULT_LOCALE) {
		return pathname;
	}

	return pathname.slice(prefix.length + 1) || "/";
}

export function withLocale(pathname: string, locale: Locale): string {
	if (locale === DEFAULT_LOCALE) {
		return pathname;
	}

	return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
}
