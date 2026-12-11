import type { BrowserOptions } from "@sentry/tanstackstart-react";
import { isProductionRuntime } from "@/lib/is-production-runtime";

// The browser and the server start Sentry with the same settings; only the DSN source differs.
export function sharedInitOptions() {
	const isProduction = isProductionRuntime();

	return {
		environment: isProduction ? "production" : "development",
		// Every trace locally so a test shows one; a tenth in production keeps the free plan's 5M monthly spans far away.
		tracesSampleRate: isProduction ? 0.1 : 1,
		// The app is anonymous-first: no IP address, user details, cookies, query strings, bodies or local variables leave the app. Every key is set, because an omitted one defaults to collecting.
		dataCollection: {
			userInfo: false,
			cookies: false,
			// Only the browser type, so an error can be grouped by browser; the privacy page names it.
			httpHeaders: { request: { allow: ["User-Agent"] }, response: false },
			httpBodies: [],
			urlQueryParams: false,
			databaseQueryData: false,
			queues: false,
			graphQL: { document: false, variables: false },
			genAI: { inputs: false, outputs: false },
			mcp: { inputs: false, outputs: false },
			stackFrameVariables: false,
		},
		ignoreErrors: [
			// A tap during a page transition rejects with this; the root route already treats it as harmless (TanStack/router#8776), but Sentry's own handler runs before that one.
			/^AbortError/,
			// A visitor whose session ended is a normal case that the screen already handles.
			/^UnauthorizedError/,
		],
	} satisfies BrowserOptions;
}
