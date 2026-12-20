import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscription } from "@/db/schema";
import { getAuth } from "@/lib/auth/auth";

/** Before the iPhone app signs out, it removes its own push address, so the next person on the phone gets no reminder of this learner. False when the session has already ended, so there is nothing to remove. */
export const forgetPushAddress = createServerFn({ method: "POST" })
	.validator(z.object({ endpoint: z.string().max(2048) }))
	.handler(async ({ data }) => {
		const auth = getAuth();
		const session = await auth?.api.getSession({
			headers: getRequestHeaders(),
			query: { disableCookieCache: true },
		});

		if (!session) {
			return false;
		}

		await getDb()
			.delete(pushSubscription)
			.where(
				and(
					eq(pushSubscription.endpoint, data.endpoint),
					eq(pushSubscription.userId, session.user.id),
				),
			);

		return true;
	});
