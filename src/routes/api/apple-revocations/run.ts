import { createFileRoute } from "@tanstack/react-router";
import { getDb } from "@/db";
import { runPendingRevocations } from "@/features/account/server/apple-revoke/run-pending-revocations.server";
import { isCronRequestAuthorized } from "@/lib/cron/cron-token.server";

// Called by the scheduled function in netlify/functions every hour.
export const Route = createFileRoute("/api/apple-revocations/run")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				if (
					!isCronRequestAuthorized(
						"apple-revocations-run",
						request.headers.get("authorization"),
					)
				) {
					return new Response(null, { status: 401 });
				}

				try {
					return Response.json(await runPendingRevocations(getDb()));
				} catch {
					console.error("runPendingRevocations failed");

					return new Response(null, { status: 500 });
				}
			},
		},
	},
});
