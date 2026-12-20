import { IOS_APP_ORIGIN } from "@/lib/native/ios-app";

// Only the server's own APIs answer the app; pages and files stay same-origin.
const APP_API_PREFIXES = ["/_serverFn/", "/api/"];

// The client reads the x-tss headers on server function answers and better-auth's bearer plugin hands over the session in set-auth-token; everything else it needs is a CORS-safelisted header.
const EXPOSED_HEADERS = ["x-tss-serialized", "x-tss-raw", "set-auth-token"];

// Server functions and /api answer only these.
const ALLOWED_METHODS = ["GET", "POST"];

export function isIosAppApiRequest(request: Request): boolean {
	if (request.headers.get("Origin") !== IOS_APP_ORIGIN) {
		return false;
	}

	const { pathname } = new URL(request.url);

	return APP_API_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function withCorsHeaders(headers: Headers): Headers {
	headers.set("Access-Control-Allow-Origin", IOS_APP_ORIGIN);
	headers.set("Access-Control-Expose-Headers", EXPOSED_HEADERS.join(", "));
	headers.append("Vary", "Origin");

	return headers;
}

/** The answer to the app's preflight: it may send its own headers with GET and POST. */
export function iosAppPreflight(request: Request): Response {
	const headers = withCorsHeaders(new Headers());
	headers.set("Access-Control-Allow-Methods", ALLOWED_METHODS.join(", "));
	headers.set(
		"Access-Control-Allow-Headers",
		request.headers.get("Access-Control-Request-Headers") ?? "",
	);
	headers.set("Access-Control-Max-Age", "600");

	return new Response(null, { status: 204, headers });
}

/** better-auth's bearer plugin puts the session token in set-auth-token on every answer that sets the session cookie; only the app needs it, and a page script must not read what the HttpOnly cookie hides. */
export function withoutSessionTokenHeader(response: Response): Response {
	if (!response.headers.has("set-auth-token")) {
		return response;
	}

	const copy = new Response(response.body, response);
	copy.headers.delete("set-auth-token");

	return copy;
}

/** Lets the app read an answer; a copy, because a fetched response's headers can be immutable. */
export function allowIosAppToRead(response: Response): Response {
	const copy = new Response(response.body, response);
	withCorsHeaders(copy.headers);

	return copy;
}
