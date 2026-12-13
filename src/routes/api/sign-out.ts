import { createFileRoute } from "@tanstack/react-router";
import { handleSignOutHere } from "@/lib/auth/sign-out-here.server";

// Cross-site POSTs carry no session cookie (better-auth cookies are SameSite=Lax), so another site cannot sign a learner out through this route.
export const Route = createFileRoute("/api/sign-out")({
	server: {
		handlers: {
			POST: ({ request }) => handleSignOutHere(request),
		},
	},
});
