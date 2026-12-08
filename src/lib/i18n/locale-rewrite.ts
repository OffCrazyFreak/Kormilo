import {
	DEFAULT_LOCALE,
	type Locale,
	localeOfPath,
	stripLocale,
	withLocale,
} from "@/lib/i18n/locales";

/**
 * The router's URL rewrite for `/en` and `/de`: the prefix is removed before routing and put back on every link, so the route files stay as they are.
 * One instance per router, and the server builds a router per request, so the remembered language never crosses requests.
 */
export function createLocaleRewrite() {
	let locale: Locale = DEFAULT_LOCALE;

	return {
		getLocale: () => locale,
		rewrite: {
			input: ({ url }: { url: URL }) => {
				locale = localeOfPath(url.pathname);
				url.pathname = stripLocale(url.pathname);

				return url;
			},
			output: ({ url }: { url: URL }) => {
				url.pathname = withLocale(url.pathname, locale);

				return url;
			},
		},
	};
}
