import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locales";
import { SHARE_IMAGE_STEM, SITE_ORIGIN } from "@/lib/product/identity";

export { SITE_NAME, SITE_ORIGIN } from "@/lib/product/identity";

export const SHARE_IMAGE = {
	width: 1200,
	height: 630,
} as const;

/** The Croatian image keeps the original file name; the other languages add a suffix. */
export function shareImagePath(locale: Locale): string {
	return locale === DEFAULT_LOCALE
		? `${SHARE_IMAGE_STEM}.png`
		: `${SHARE_IMAGE_STEM}-${locale}.png`;
}

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_ORIGIN).href;
}
