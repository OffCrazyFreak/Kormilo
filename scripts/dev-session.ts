// Local test login: signs the demo learner in without Google, so you can try signed-in screens and sync on your machine.
// Usage: pnpm dev:login   (run pnpm local:setup --demo first). It prints a cookie for the browser console or curl.
import { randomBytes } from "node:crypto";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { resolveDbConfig } from "@/db/config";
import * as schema from "@/db/schema";
import { signSessionCookie } from "./session-cookie.ts";

const DEMO_USER_ID = "demo-user";
const COOKIE_NAME = "better-auth.session_token";
const SESSION_DAYS = 7;

async function main(): Promise<void> {
	const config = resolveDbConfig();

	// A session for a made-up user must never be written to the production database.
	if (!config.url.startsWith("file:")) {
		throw new Error(
			`dev:login only runs against a local file, got ${config.url}. Unset DB_MODE or set DB_MODE=local.`,
		);
	}

	const secret = process.env.BETTER_AUTH_SECRET;

	if (!secret) {
		throw new Error("BETTER_AUTH_SECRET is empty. Run pnpm local:setup first.");
	}

	const client = createClient(config);
	const db = drizzle({ client, schema });
	const now = new Date();

	await db
		.insert(schema.user)
		.values({
			id: DEMO_USER_ID,
			name: "Demo učenik",
			email: "demo@example.com",
			emailVerified: true,
		})
		.onConflictDoNothing();

	const token = randomBytes(24).toString("base64url");

	await db.insert(schema.session).values({
		id: randomBytes(12).toString("hex"),
		token,
		userId: DEMO_USER_ID,
		createdAt: now,
		updatedAt: now,
		expiresAt: new Date(now.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000),
	});

	// better-auth signs the cookie as token.base64(HMAC-SHA256(token, secret)), URL-encoded.
	const value = signSessionCookie(token, secret);

	console.log(
		"Signed in as the demo learner (valid 7 days, local database only).",
	);
	console.log("\nBrowser console on http://localhost:3000:");
	console.log(
		`  document.cookie = "${COOKIE_NAME}=${value}; path=/"; location.reload()`,
	);
	console.log("\ncurl:");
	console.log(
		`  curl -H 'Cookie: ${COOKIE_NAME}=${value}' http://localhost:3000/api/auth/get-session`,
	);

	client.close();
}

await main();
