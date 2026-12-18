import {
	sentryGlobalFunctionMiddleware,
	sentryGlobalRequestMiddleware,
} from "@sentry/tanstackstart-react";
import {
	createCsrfMiddleware,
	createMiddleware,
	createStart,
} from "@tanstack/react-start";
import { canonicalSearchUrl } from "@/lib/http/canonical-search";
import { localeOfPath, stripLocale, withLocale } from "@/lib/i18n/locales";
import { applySecurityHeaders } from "@/lib/security-headers";

// Netlify applies the netlify.toml headers to static files only; pages, server functions and /api/auth come from this middleware.
const securityHeadersMiddleware = createMiddleware().server(
	async ({ next }) => {
		const result = await next();
		return { ...result, response: applySecurityHeaders(result.response) };
	},
);

function legacyLessonPath(path: string) {
	const segment = path.split("/", 2)[1];
	if (!segment) return null;
	try {
		if (decodeURIComponent(segment).toLowerCase() === "ucenje") {
			return `/lekcije${path.slice(segment.length + 1)}`;
		}
	} catch {
		// Leave malformed escape sequences to the router.
	}
	return null;
}

// Pages are redirected to the query form the router writes itself; see canonical-search.ts for why.
const canonicalSearchMiddleware = createMiddleware().server(
	async ({ next, request }) => {
		const url = new URL(request.url);
		const nextPath = legacyLessonPath(stripLocale(url.pathname));
		if (nextPath && (request.method === "GET" || request.method === "HEAD")) {
			url.pathname = withLocale(nextPath, localeOfPath(url.pathname));
			return new Response(null, {
				status: 308,
				headers: { Location: (canonicalSearchUrl(url) ?? url).toString() },
			});
		}

		const isPage =
			request.method === "GET" &&
			request.headers.get("accept")?.includes("text/html") &&
			!url.pathname.startsWith("/api/") &&
			!url.pathname.startsWith("/_serverFn/");

		if (isPage) {
			const canonical = canonicalSearchUrl(url);

			if (canonical) {
				return new Response(null, {
					status: 308,
					headers: { Location: canonical.toString() },
				});
			}
		}

		return next();
	},
);

// Start adds this check by itself only while src/start.ts defines no middleware, so it is listed here to keep it.
// Every unsafe request is checked, not only server functions, because a cross-site form post to /api/sign-out would otherwise clear the session cookies even though SameSite withholds the session cookie itself. The router decodes the path (/api/sign%2Dout), so a list of paths to check can be dodged; a list of paths to skip cannot, because those routes guard themselves: better-auth checks the origin of /api/auth, and the reminder run needs a bearer token.
const SELF_GUARDED_PATHS = ["/api/auth/", "/api/reminders/run"];
const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];

const csrfMiddleware = createCsrfMiddleware({
	filter: (ctx) =>
		ctx.handlerType === "serverFn" ||
		(!SAFE_METHODS.includes(ctx.request.method) &&
			!SELF_GUARDED_PATHS.some((path) =>
				new URL(ctx.request.url).pathname.startsWith(path),
			)),
});

// Sentry goes first so it sees every error; headers follow so they also reach the 403 that the CSRF check returns.
export const startInstance = createStart(() => ({
	requestMiddleware: [
		sentryGlobalRequestMiddleware,
		securityHeadersMiddleware,
		canonicalSearchMiddleware,
		csrfMiddleware,
	],
	functionMiddleware: [sentryGlobalFunctionMiddleware],
}));
