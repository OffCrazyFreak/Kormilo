import {
	sentryGlobalFunctionMiddleware,
	sentryGlobalRequestMiddleware,
} from "@sentry/tanstackstart-react";
import {
	createCsrfMiddleware,
	createMiddleware,
	createStart,
} from "@tanstack/react-start";
import { isBodyTooLarge } from "@/lib/http/body-limit";
import { canonicalSearchUrl } from "@/lib/http/canonical-search";
import {
	allowIosAppToRead,
	iosAppPreflight,
	isIosAppApiRequest,
	withoutSessionTokenHeader,
} from "@/lib/http/ios-app-cors";
import { cachePage } from "@/lib/http/page-cache";
import { localeOfPath, stripLocale, withLocale } from "@/lib/i18n/locales";
import { IOS_APP_ORIGIN, IS_IOS_APP, serverUrl } from "@/lib/native/ios-app";
import { sessionAuthHeader } from "@/lib/native/session-token";
import { applySecurityHeaders } from "@/lib/security-headers";

// Netlify applies the netlify.toml headers to static files only; pages, server functions and /api/auth come from this middleware.
const securityHeadersMiddleware = createMiddleware().server(
	async ({ next }) => {
		const result = await next();
		return { ...result, response: applySecurityHeaders(result.response) };
	},
);

const pageCacheMiddleware = createMiddleware().server(
	async ({ next, request }) => {
		const result = await next();

		return { ...result, response: cachePage(request, result.response) };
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

// Pages are redirected to the query form the router writes itself; see canonical-search.ts for why. Whatever the request accepts, because a page kept in the cache answers everyone.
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

// The iPhone app runs at capacitor://localhost and calls the server functions and /api here across origins.
const iosAppCorsMiddleware = createMiddleware().server(
	async ({ next, request }) => {
		if (!isIosAppApiRequest(request)) {
			const result = await next();

			return {
				...result,
				response: withoutSessionTokenHeader(result.response),
			};
		}

		if (request.method === "OPTIONS") {
			return iosAppPreflight(request);
		}

		const result = await next();

		return { ...result, response: allowIosAppToRead(result.response) };
	},
);

const bodyLimitMiddleware = createMiddleware().server(
	async ({ next, request }) =>
		isBodyTooLarge(request) ? new Response(null, { status: 413 }) : next(),
);

// The app is the one cross-site caller allowed: no website can send its Origin, and the app's web view has a cookie store of its own, so its requests never carry a learner's browser cookies.
function isIosAppRequest(request: Request): boolean {
	return request.headers.get("Origin") === IOS_APP_ORIGIN;
}

// Start adds this check by itself only while src/start.ts defines no middleware, so it is listed here to keep it.
// Every unsafe request is checked, not only server functions, because a cross-site form post to /api/sign-out would otherwise clear the session cookies even though SameSite withholds the session cookie itself. The router decodes the path (/api/sign%2Dout), so a list of paths to check can be dodged; a list of paths to skip cannot, because those routes guard themselves: a sign-in callback comes from the provider's site and carries a state better-auth checks, and the two scheduled runs need a bearer token. The rest of /api/auth is checked here too, because better-auth skips its origin check for a request without cookies, and its sign-out would then clear them.
const SELF_GUARDED_PATHS = [
	"/api/auth/callback/",
	"/api/reminders/run",
	"/api/apple-revocations/run",
];
const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];

const csrfMiddleware = createCsrfMiddleware({
	secFetchSite: (site, ctx) =>
		site === "same-origin" ||
		(site === "cross-site" && isIosAppRequest(ctx.request)),
	origin: (origin, ctx) =>
		origin === new URL(ctx.request.url).origin || origin === IOS_APP_ORIGIN,
	filter: (ctx) =>
		ctx.handlerType === "serverFn" ||
		(!SAFE_METHODS.includes(ctx.request.method) &&
			!SELF_GUARDED_PATHS.some((path) =>
				new URL(ctx.request.url).pathname.startsWith(path),
			)),
});

// Sentry goes first so it sees every error; headers follow so they also reach the 403 that the CSRF check returns. The app's CORS answer comes before the CSRF check so a preflight never reaches it.
export const startInstance = createStart(() => ({
	requestMiddleware: [
		sentryGlobalRequestMiddleware,
		securityHeadersMiddleware,
		pageCacheMiddleware,
		canonicalSearchMiddleware,
		iosAppCorsMiddleware,
		bodyLimitMiddleware,
		csrfMiddleware,
	],
	functionMiddleware: [sentryGlobalFunctionMiddleware],
	// The app's files live on the phone, so its server function calls go to the site by full address, signed with its session token.
	...(IS_IOS_APP && {
		serverFns: {
			fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
				const headers = new Headers(
					init?.headers ??
						(input instanceof Request ? input.headers : undefined),
				);

				for (const [name, value] of Object.entries(await sessionAuthHeader())) {
					headers.set(name, value);
				}

				// A Request or URL would keep the app's own capacitor:// address, so only its path and query go to the site.
				const address =
					typeof input === "string"
						? input
						: input instanceof URL
							? input.href
							: input.url;
				const { pathname, search } = new URL(address, IOS_APP_ORIGIN);
				const target = serverUrl(`${pathname}${search}`);

				return fetch(
					input instanceof Request ? new Request(target, input) : target,
					{ ...init, headers },
				);
			},
		},
	}),
}));
