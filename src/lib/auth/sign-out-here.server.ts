import { createHmac, timingSafeEqual } from "node:crypto";
import { parseCookies } from "better-auth/cookies";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscription } from "@/db/schema";
import { getAuth } from "@/lib/auth/auth";

const bodySchema = z.object({
	endpoint: z.url().max(2048).nullable(),
	// Set by a sign-out that a sign-in took over: its answer may arrive after the new session exists, so it must carry no Set-Cookie.
	omitSetCookie: z.boolean().optional(),
});

type Auth = NonNullable<ReturnType<typeof getAuth>>;

async function deletePushRow(userId: string, endpoint: string) {
	await getDb()
		.delete(pushSubscription)
		.where(
			and(
				eq(pushSubscription.endpoint, endpoint),
				eq(pushSubscription.userId, userId),
			),
		);
}

// Best effort: a failed lookup or delete must not keep the learner signed in, and the push service reports the address gone at the next send.
async function forgetPushRow(auth: Auth, request: Request, endpoint: string) {
	try {
		const session = await auth.api.getSession({
			headers: request.headers,
			query: { disableCookieCache: true },
		});

		if (session) {
			await deletePushRow(session.user.id, endpoint);
		}
	} catch {
		// Skipped on purpose, see above.
	}
}

// Every better-auth call that reads or ends a session also sets or clears cookies through the tanstackStartCookies plugin, whatever the response says, so this path checks the signed cookie itself and uses the database directly. It only ever touches the session whose cookie this request carries, never a newer one.
async function endSessionWithoutCookies(
	auth: Auth,
	request: Request,
	endpoint: string | null,
) {
	const context = await auth.$context;
	const cookie = parseCookies(request.headers.get("cookie") ?? "").get(
		context.authCookies.sessionToken.name,
	);
	const value = cookie ?? "";
	const separator = value.lastIndexOf(".");
	const token = value.slice(0, separator);
	const expected = Buffer.from(
		createHmac("sha256", context.secret).update(token).digest("base64"),
	);
	const given = Buffer.from(value.slice(separator + 1));

	if (
		separator < 1 ||
		given.length !== expected.length ||
		!timingSafeEqual(given, expected)
	) {
		return;
	}

	if (endpoint) {
		try {
			const found = await context.internalAdapter.findSession(token);

			if (found) {
				await deletePushRow(found.user.id, endpoint);
			}
		} catch {
			// Best effort, as in forgetPushRow.
		}
	}

	try {
		await context.internalAdapter.deleteSession(token);
	} catch {
		// The answer is ignored by the client, and the session expires on its own.
	}
}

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

	const { endpoint, omitSetCookie } = body.data;

	if (omitSetCookie) {
		await endSessionWithoutCookies(auth, request, endpoint);

		return Response.json({ success: true });
	}

	if (endpoint) {
		await forgetPushRow(auth, request, endpoint);
	}

	// The response carries the Set-Cookie headers that clear the session cookies.
	return auth.api.signOut({ headers: request.headers, asResponse: true });
}
