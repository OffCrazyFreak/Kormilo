import type { Locale } from "@/lib/i18n/locales";

const LOADED = new Map<Locale, Promise<Record<string, unknown>>>();

async function readMessages(locale: Locale) {
	return (await import(`../../messages/${locale}/index.ts`)).default;
}

/** The messages of one language, from the generated `src/messages/<locale>/index.ts`. The same object comes back every time, so the provider does not re-render the page. */
export default function loadMessages(locale: Locale) {
	const loaded = LOADED.get(locale) ?? readMessages(locale);
	LOADED.set(locale, loaded);

	return loaded;
}
