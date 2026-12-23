import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/header-probe")({
	server: {
		handlers: {
			GET: ({ request }) =>
				Response.json({
					xff: request.headers.get("x-forwarded-for"),
					nf: request.headers.get("x-nf-client-connection-ip"),
					contentLength: request.headers.get("content-length"),
					nodeEnv: process.env.NODE_ENV ?? null,
				}),
			POST: async ({ request }) =>
				Response.json({
					contentLength: request.headers.get("content-length"),
					bodyIsNull: request.body === null,
					bytes: (await request.arrayBuffer()).byteLength,
				}),
		},
	},
});
