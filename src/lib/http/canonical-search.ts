import {
	defaultParseSearch,
	defaultStringifySearch,
} from "@tanstack/react-router";

function canonicalSearch(search: string): string {
	return defaultStringifySearch(defaultParseSearch(search));
}

/**
 * The address with its query written the way the router writes it, or null when it already is.
 * With a URL rewrite the router re-runs a page's loaders in the browser after hydration, and reports a hydration error, when the query is written differently (TanStack/router#8448, for example `%20` for a space).
 */
export function canonicalSearchUrl(url: URL): URL | null {
	const canonical = canonicalSearch(url.search);

	// A query that does not settle on one form is left alone rather than redirected in a loop.
	if (canonical === url.search || canonicalSearch(canonical) !== canonical) {
		return null;
	}

	const redirected = new URL(url);
	redirected.search = canonical;

	return redirected;
}
