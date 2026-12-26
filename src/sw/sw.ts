import { CacheableResponsePlugin } from "workbox-cacheable-response";
import { clientsClaim } from "workbox-core";
import { ExpirationPlugin } from "workbox-expiration";
import {
	cleanupOutdatedCaches,
	matchPrecache,
	precacheAndRoute,
} from "workbox-precaching";
import { registerRoute, setCatchHandler } from "workbox-routing";
import {
	CacheFirst,
	NetworkFirst,
	NetworkOnly,
	StaleWhileRevalidate,
} from "workbox-strategies";
import {
	DEFAULT_LOCALE,
	LOCALES,
	localeOfPath,
	withLocale,
} from "../lib/i18n/locales";
import {
	LANGUAGE_CHUNKS_CACHE,
	PAGES_CACHE,
	STATIC_CACHE,
} from "../lib/product/storage";
import "./push";

declare const self: ServiceWorkerGlobalScope & {
	__WB_MANIFEST: { url: string; revision: string | null }[];
};

const OFFLINE_PAGE_PATH = "/offline";
const DAY_SECONDS = 24 * 60 * 60;

// The message, area and course chunks of each language: only Croatian is precached, the others are kept the first time a visitor loads them, so offline works for the languages that were opened.
const LANGUAGE_CHUNK = new RegExp(
	`^/assets/(messages|content|areas)-(${LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).join("|")})-`,
);

// Off, so a deploy waits for the reload the app offers and the old worker keeps serving the chunks open tabs ask for.
self.addEventListener("message", (event) => {
	if (event.data?.type === "SKIP_WAITING") {
		void self.skipWaiting();
	}
});

// Cached pages point at the previous build's chunks, which the new precache drops, so they go when a new worker takes over.
self.addEventListener("activate", (event) => {
	event.waitUntil(caches.delete(PAGES_CACHE));
});

clientsClaim();
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

// Account sync and server functions never touch Cache Storage: private data stays out of it.
function isServerPath(pathname: string) {
	return pathname.startsWith("/api/") || pathname.startsWith("/_serverFn/");
}

registerRoute(
	({ url, sameOrigin }) => sameOrigin && isServerPath(url.pathname),
	new NetworkOnly(),
);

// Pages the learner has opened stay readable offline; online they are always fetched fresh.
registerRoute(
	({ request, sameOrigin }) => sameOrigin && request.mode === "navigate",
	new NetworkFirst({
		cacheName: PAGES_CACHE,
		networkTimeoutSeconds: 4,
		plugins: [
			new CacheableResponsePlugin({ statuses: [200] }),
			new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 7 * DAY_SECONDS }),
		],
	}),
);

registerRoute(
	({ url, sameOrigin }) => sameOrigin && LANGUAGE_CHUNK.test(url.pathname),
	new CacheFirst({
		cacheName: LANGUAGE_CHUNKS_CACHE,
		plugins: [
			new CacheableResponsePlugin({ statuses: [200] }),
			// Room for the chunks of every language across two deploys, so renamed files do not evict a language the visitor opened.
			new ExpirationPlugin({
				maxEntries: (LOCALES.length - 1) * 3 * 2,
				maxAgeSeconds: 30 * DAY_SECONDS,
			}),
		],
	}),
);

registerRoute(
	({ request, sameOrigin }) =>
		sameOrigin &&
		(request.destination === "image" || request.destination === "font"),
	new StaleWhileRevalidate({
		cacheName: STATIC_CACHE,
		plugins: [
			new CacheableResponsePlugin({ statuses: [200] }),
			new ExpirationPlugin({
				maxEntries: 80,
				maxAgeSeconds: 30 * DAY_SECONDS,
			}),
		],
	}),
);

// A page that is neither online nor opened before gets the offline page.
setCatchHandler(async ({ request }) => {
	if (request.destination === "document") {
		const { origin, pathname } = new URL(request.url);
		if (
			origin === self.location.origin &&
			pathname.startsWith("/api/auth/callback/")
		) {
			// Never pass a one-time callback URL to the client router or replay it on reload.
			return Response.redirect(
				new URL("/offline?signIn=interrupted", origin),
				303,
			);
		}
		if (isServerPath(pathname)) return Response.error();

		const offline = await matchPrecache(
			withLocale(OFFLINE_PAGE_PATH, localeOfPath(pathname)),
		);

		if (offline) {
			return offline;
		}
	}

	return Response.error();
});
