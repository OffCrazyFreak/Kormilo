import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { and, eq, exists, inArray } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscription, session } from "@/db/schema";
import { getAuth } from "@/lib/auth/auth";

const endpoint = z.string().max(2048);

// The app keeps every address it ever saved until sign-out, so the limit stays far above a real phone; without one, a list of bad entries fills the server's memory before the session is checked.
const MAX_ENDPOINTS = 1000;

// Installed copies still remove one address and sign out in a separate request.
const input = z.union([
	z.object({ endpoint }),
	z.object({ endpoints: z.array(endpoint).max(MAX_ENDPOINTS) }),
]);

/** Before signing out, remove this phone's push addresses for the current learner. */
export const forgetPushAddress = createServerFn({ method: "POST" })
	.validator(input)
	.handler(async ({ data }) => {
		const auth = getAuth();
		if (!auth) {
			if ("endpoint" in data) return false;
			throw new Error("Sign-in is unavailable");
		}

		const current = await auth.api.getSession({
			headers: getRequestHeaders(),
			query: { disableCookieCache: true, disableRefresh: true },
		});

		if (!current) {
			// A retry after a lost reply can reach us after this session was already revoked.
			return "endpoints" in data;
		}

		const db = getDb();
		const owner = eq(pushSubscription.userId, current.user.id);

		if ("endpoint" in data) {
			await db
				.delete(pushSubscription)
				.where(and(owner, eq(pushSubscription.endpoint, data.endpoint)));
			return true;
		}

		const sessionId = eq(session.id, current.session.id);
		const revoke = db.delete(session).where(sessionId);
		if (data.endpoints.length > 0) {
			// Revoke in the same transaction so a delayed save cannot add the address back.
			await db.batch([
				db
					.delete(pushSubscription)
					.where(
						and(
							owner,
							inArray(pushSubscription.endpoint, data.endpoints),
							exists(
								db.select({ id: session.id }).from(session).where(sessionId),
							),
						),
					),
				revoke,
			]);
		} else {
			await revoke;
		}

		return true;
	});
