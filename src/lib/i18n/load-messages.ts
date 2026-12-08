import type { Locale } from "@/lib/i18n/locales";

const CATALOGS = import.meta.glob<{ default: Record<string, unknown> }>(
	"../../messages/*/*.json",
);

function namespaceOf(path: string): string {
	return path.slice(path.lastIndexOf("/") + 1, -".json".length);
}

const LOADED = new Map<Locale, Promise<Record<string, unknown>>>();

/** The messages of one language: every file in `src/messages/<locale>/` becomes a namespace named after the file. The same object comes back every time, so the provider does not re-render the page. */
export default function loadMessages(locale: Locale) {
	const loaded = LOADED.get(locale) ?? readMessages(locale);
	LOADED.set(locale, loaded);

	return loaded;
}

async function readMessages(locale: Locale) {
	const files = Object.entries(CATALOGS).filter(([path]) =>
		path.includes(`/messages/${locale}/`),
	);

	const namespaces = await Promise.all(
		files.map(
			async ([path, load]) =>
				[namespaceOf(path), (await load()).default] as const,
		),
	);

	return Object.fromEntries(namespaces);
}
