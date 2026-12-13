import { createFileRoute } from "@tanstack/react-router";
import { handleSignOutHere } from "@/lib/auth/sign-out-here.server";

// Cross-site requests are rejected by the CSRF middleware in src/start.ts before they reach this handler.
export const Route = createFileRoute("/api/sign-out")({
	server: {
		handlers: {
			POST: ({ request }) => handleSignOutHere(request),
		},
	},
});
