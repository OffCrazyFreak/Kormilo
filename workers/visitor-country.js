// Answers with the visitor's country and nothing else: the IP address is never read or returned.
// The site and the iPhone app, which runs at Capacitor's own address.
const ALLOWED_ORIGINS = ["https://kormilo.eu", "capacitor://localhost"];

// Cloudflare uses XX for an unknown country and T1 for Tor.
const COUNTRY_CODE = /^(?!XX$|T1$)[A-Z]{2}$/;

export default {
	fetch(request) {
		if (request.method !== "GET") {
			return new Response(null, { status: 405, headers: { allow: "GET" } });
		}

		const country = request.cf?.country;
		const origin = request.headers.get("origin");

		return Response.json(
			{ country: COUNTRY_CODE.test(country ?? "") ? country : null },
			{
				headers: {
					"access-control-allow-origin": ALLOWED_ORIGINS.includes(origin)
						? origin
						: ALLOWED_ORIGINS[0],
					"cache-control": "no-store",
					vary: "Origin",
				},
			},
		);
	},
};
