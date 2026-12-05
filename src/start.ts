import {
	createCsrfMiddleware,
	createMiddleware,
	createStart,
} from "@tanstack/react-start";
import { applySecurityHeaders } from "@/lib/security-headers";

// Netlify applies the netlify.toml headers to static files only; pages, server functions and /api/auth come from this middleware.
const securityHeadersMiddleware = createMiddleware().server(
	async ({ next }) => {
		const result = await next();
		return { ...result, response: applySecurityHeaders(result.response) };
	},
);

// Start adds this check by itself only while src/start.ts defines no middleware, so it is listed here to keep it.
const csrfMiddleware = createCsrfMiddleware({
	filter: (ctx) => ctx.handlerType === "serverFn",
});

// Headers go first so they also reach the 403 that the CSRF check returns.
export const startInstance = createStart(() => ({
	requestMiddleware: [securityHeadersMiddleware, csrfMiddleware],
}));
