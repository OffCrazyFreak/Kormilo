import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locales";

/** The manifest of a language: Croatian keeps the original name, the others have their own file next to it (see `localizedManifests` in vite.config.ts). */
export default function manifestHref(locale: Locale): string {
	return locale === DEFAULT_LOCALE
		? "/manifest.webmanifest"
		: `/manifest-${locale}.webmanifest`;
}
