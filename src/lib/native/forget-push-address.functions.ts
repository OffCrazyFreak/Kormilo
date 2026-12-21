import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscription } from "@/db/schema";
import { getAuth } from "@/lib/auth/auth";

const endpoint = z.string().max(2048);

// Accept a single address from installed copies of the app.
const input = z.union([
	z.object({ endpoint }),
	z.object({ endpoints: z.array(endpoint).min(1) }),
]);

/** Before the iPhone app signs out, delete its saved and pending addresses for this learner. */
export const forgetPushAddress = createServerFn({ method: "POST" })
	.validator(input)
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
					inArray(
						pushSubscription.endpoint,
						"endpoint" in data ? [data.endpoint] : data.endpoints,
					),
					eq(pushSubscription.userId, session.user.id),
				),
			);

		return true;
	});
