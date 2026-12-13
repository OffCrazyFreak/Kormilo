import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscription } from "@/db/schema";
import { getAuth } from "@/lib/auth/auth";

const bodySchema = z.object({ endpoint: z.url().max(2048).nullable() });

/** Deletes this browser's push address and ends the session in one request, in that order, so a closing tab cannot leave one without the other. */
export async function handleSignOutHere(request: Request): Promise<Response> {
	const auth = getAuth();
	const body = bodySchema.safeParse(await request.json().catch(() => null));

	if (!auth) {
		return Response.json({ code: "SIGN_IN_UNAVAILABLE" }, { status: 503 });
	}

	if (!body.success) {
		return Response.json({ code: "INVALID_BODY" }, { status: 400 });
	}

	const { endpoint } = body.data;

	if (endpoint) {
		const session = await auth.api.getSession({
			headers: request.headers,
			query: { disableCookieCache: true },
		});

		if (session) {
			// Best effort: the push service reports the address gone at the next send, and a failure here must not keep the learner signed in.
			await getDb()
				.delete(pushSubscription)
				.where(
					and(
						eq(pushSubscription.endpoint, endpoint),
						eq(pushSubscription.userId, session.user.id),
					),
				)
				.catch(() => undefined);
		}
	}

	// The response carries the Set-Cookie headers that clear the session cookies.
	return auth.api.signOut({ headers: request.headers, asResponse: true });
}
