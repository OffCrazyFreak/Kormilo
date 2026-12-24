const ONE_DAY = 86_400;

/**
 * Lets Netlify answer a page from its own cache, because every page the server builds costs a function call and the free plan has 125,000 a month.
 * Safe only while pages never read the session: who is signed in is asked by the browser afterwards. A new deploy empties the cache.
 */
export function cachePage(request: Request, response: Response): Response {
	const isPage =
		request.method === "GET" &&
		response.status === 200 &&
		response.headers.get("Content-Type")?.startsWith("text/html") &&
		!response.headers.has("Set-Cookie") &&
		!new URL(request.url).pathname.startsWith("/api/");

	if (!isPage) {
		return response;
	}

	const cached = new Response(response.body, response);

	cached.headers.set(
		"Netlify-CDN-Cache-Control",
		`public, durable, max-age=${ONE_DAY}, stale-while-revalidate=${ONE_DAY}`,
	);

	return cached;
}
