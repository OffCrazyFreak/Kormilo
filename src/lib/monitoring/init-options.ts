import type { BrowserOptions, ErrorEvent } from "@sentry/tanstackstart-react";
import { isProductionRuntime } from "@/lib/is-production-runtime";

// Drizzle puts query values, such as a user id, after "params:" in a failed query's message.
const QUERY_PARAMS = /params: [^\n]*/g;

function redactQueryParams(text: string) {
	return text.replace(QUERY_PARAMS, "params: [redacted]");
}

function redactArgument(argument: unknown) {
	if (typeof argument === "string") return redactQueryParams(argument);

	if (argument instanceof Error)
		return redactQueryParams(`${argument.name}: ${argument.message}`);

	return argument;
}

const EXTENSION_STACK = /[a-z]-extension:\/\//;

const WALLET_EXTENSION_MESSAGE =
	"The provider is disconnected from all chains."; // i18n-ignore

// An extension can reject with a plain object. Sentry then sees no stack, so its third-party filter keeps the error, and the object's own fields arrive only here.
function isFromExtension(event: ErrorEvent) {
	const rejected = event.extra?.__serialized__ as
		| { message?: unknown; stack?: unknown }
		| undefined;

	return (
		rejected?.message === WALLET_EXTENSION_MESSAGE ||
		(typeof rejected?.stack === "string" &&
			EXTENSION_STACK.test(rejected.stack))
	);
}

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
			// The SDK's default, set so that no key is left to default; it adds 5 lines of our own source around each frame.
			frameContextLines: 5,
		},
		beforeSend(event) {
			if (isFromExtension(event)) return null;

			for (const exception of event.exception?.values ?? []) {
				if (exception.value)
					exception.value = redactQueryParams(exception.value);
			}

			return event;
		},
		beforeBreadcrumb(breadcrumb) {
			if (breadcrumb.message)
				breadcrumb.message = redactQueryParams(breadcrumb.message);

			if (Array.isArray(breadcrumb.data?.arguments)) {
				breadcrumb.data.arguments =
					breadcrumb.data.arguments.map(redactArgument);
			}

			return breadcrumb;
		},
		ignoreErrors: [
			// A tap during a page transition rejects with this; the root route already treats it as harmless (TanStack/router#8776), but Sentry's own handler runs before that one.
			/^AbortError/,
			// The browser skips a page transition when the window is resized or hidden during it; the page still changes, only without the animation.
			/^(Error: )?InvalidStateError: (Transition was aborted because of invalid state|Skipping view transition)/,
			// A visitor whose session ended is a normal case that the screen already handles. A server function error reaches the browser as a plain Error with only its message, so the name alone is not enough.
			/^UnauthorizedError/,
			/^(Error: )?Prijava je potrebna$/,
			// One account past its daily sync limit; reporting each refusal would use up the error quota.
			/^(\w*Error: )?Dnevni limit sinkronizacije$/,
			// A tab opened before a deploy asks for code files that no longer exist (Chrome, Firefox, Safari wording); a plain "Failed to fetch" from our own API is not matched.
			/Failed to fetch dynamically imported module/,
			/error loading dynamically imported module/,
			/Importing a module script failed/,
		],
	} satisfies BrowserOptions;
}
