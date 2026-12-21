import {
	DEFAULT_LOCALE,
	ENABLED_LOCALES,
	type Locale,
	preferredLocale,
} from "@/lib/i18n/locales";
import {
	LANGUAGE_STORAGE_KEY,
	LANGUAGE_SUGGESTION_DISMISSED_KEY,
} from "@/lib/product/storage";

function read(key: string): string | null {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function write(key: string, value: string) {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		// A browser without storage simply asks again next time.
	}
}

/** Remembers that the visitor picked a language, so the page never suggests another one. */
export function saveLanguageChoice(locale: Locale) {
	write(LANGUAGE_STORAGE_KEY, locale);
}

export function dismissLanguageSuggestion() {
	write(LANGUAGE_SUGGESTION_DISMISSED_KEY, "1");
}

/** The language to offer, or none: the page is already in the browser's language, the visitor chose or dismissed before, or the browser's language is one the site does not have. Nothing is redirected; the visitor decides. */
export function suggestedLocale(current: Locale): Locale | undefined {
	if (
		read(LANGUAGE_STORAGE_KEY) !== null ||
		read(LANGUAGE_SUGGESTION_DISMISSED_KEY) !== null
	) {
		return undefined;
	}

	const preferred = preferredLocale(window.navigator.languages);

	return preferred !== undefined &&
		preferred !== current &&
		ENABLED_LOCALES.includes(preferred)
		? preferred
		: undefined;
}

/** The language an app launch opens in: the one the learner picked, else the phone's, else Croatian. */
export function launchLocale(): Locale {
	const chosen = ENABLED_LOCALES.find(
		(locale) => locale === read(LANGUAGE_STORAGE_KEY),
	);

	return (
		chosen ?? preferredLocale(window.navigator.languages) ?? DEFAULT_LOCALE
	);
}
