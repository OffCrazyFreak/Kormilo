import type { Locale } from "@/lib/i18n/locales";

const CATALOGS = import.meta.glob<{ default: Record<string, unknown> }>(
	"../../messages/*/*.json",
);

function namespaceOf(path: string): string {
	return path.slice(path.lastIndexOf("/") + 1, -".json".length);
}

/** The messages of one language: every file in `src/messages/<locale>/` becomes a namespace named after the file. */
export default async function loadMessages(locale: Locale) {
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
