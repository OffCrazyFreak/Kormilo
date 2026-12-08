import {
	defaultParseSearch,
	defaultStringifySearch,
} from "@tanstack/react-router";

function canonicalSearch(search: string): string {
	return defaultStringifySearch(defaultParseSearch(search));
}

function sameParameters(a: string, b: string): boolean {
	return (
		JSON.stringify([...new URLSearchParams(a)]) ===
		JSON.stringify([...new URLSearchParams(b)])
	);
}

/**
 * The address with its query written the way the router writes it, or null when it already is, or when writing it that way would change a name or a value (for example `1.0` read as the number 1).
 * With a URL rewrite the router re-runs a page's loaders in the browser after hydration, and reports a hydration error, when the query is written differently (TanStack/router#8448, for example `%20` for a space).
 */
export function canonicalSearchUrl(url: URL): URL | null {
	const canonical = canonicalSearch(url.search);

	// A query that does not settle on one form is left alone rather than redirected in a loop.
	if (
		canonical === url.search ||
		canonicalSearch(canonical) !== canonical ||
		!sameParameters(url.search, canonical)
	) {
		return null;
	}

	const redirected = new URL(url);
	redirected.search = canonical;

	return redirected;
}
