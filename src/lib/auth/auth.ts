import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { trackServerEvent } from "@/lib/analytics/server-events.server";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import { appleKeyOf } from "@/lib/auth/apple-key";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";
import type { ServerEnv } from "@/lib/server-env";

const APPLE_ORIGIN = "https://appleid.apple.com";

function googleProvider(env: ServerEnv) {
	return env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
		? {
				google: {
					clientId: env.GOOGLE_CLIENT_ID,
					clientSecret: env.GOOGLE_CLIENT_SECRET,
				},
			}
		: {};
}

function appleProvider(env: ServerEnv) {
	const key = appleKeyOf(env);

	if (!key) return {};

	try {
		return {
			apple: {
				clientId: key.clientId,
				clientSecret: appleClientSecret(key),
				// Apple sends the name only once and the learner may clear it, so the email's first part stands in.
				mapProfileToUser: (profile: { name?: string; email?: string }) =>
					profile.name ? {} : { name: profile.email?.split("@")[0] ?? "" },
			},
		};
	} catch (error) {
		// A broken Apple key must not take Google sign-in down with it; only the error name is logged.
		console.error(
			`Sign in with Apple is off: the key could not sign (${error instanceof Error ? error.name : "unknown error"})`,
		);

		return {};
	}
}

function socialProviders(env: ServerEnv) {
	return { ...googleProvider(env), ...appleProvider(env) };
}

function createAuth(env: ServerEnv, db: AppDatabase) {
	return betterAuth({
		baseURL: env.BETTER_AUTH_URL,
		secret: env.BETTER_AUTH_SECRET,
		database: drizzleAdapter(db, {
			provider: "sqlite", // Turso/libSQL je SQLite-kompatibilan
			schema,
		}),
		// Google, and Apple once its settings exist (docs/ACCOUNTS.md); no email or password.
		socialProviders: socialProviders(env),
		// Apple posts its answer back from its own page (form_post), so better-auth must accept that origin.
		trustedOrigins: appleKeyOf(env) ? [APPLE_ORIGIN] : [],
		// The server sits far from the database, so each query costs a long round trip: the sign-in state rides in an encrypted cookie, and Google's tokens, which the app never uses, are not rewritten on every sign-in.
		// With Apple on, each sign-in keeps the newest tokens, because account deletion must revoke the current Apple one.
		account: {
			storeStateStrategy: "cookie",
			updateAccountOnSignIn: appleKeyOf(env) !== null,
		},
		// A signed copy of the session in a cookie, so the page's "who is signed in" call skips the database; a session revoked elsewhere stays valid here for at most five minutes.
		session: { cookieCache: { enabled: true, maxAge: 5 * 60 } },
		databaseHooks: {
			user: {
				create: { after: () => trackServerEvent("account_created", {}) },
			},
			session: {
				create: { after: () => trackServerEvent("signed_in", {}) },
			},
		},
		// These routes trust the cached cookie and renew it, so a revoked session could keep writing through them; the app only signs in, signs out and reads the session.
		disabledPaths: [
			"/update-user",
			"/update-session",
			"/link-social",
			"/unlink-account",
			"/list-accounts",
			"/list-sessions",
		],
		// tanstackStartCookies MORA biti zadnji plugin.
		plugins: [tanstackStartCookies()],
	});
}

type AppAuth = ReturnType<typeof createAuth>;

let instance: AppAuth | undefined;
let failedToStart = false;

/** The better-auth instance, built on first use; null when sign-in is off, so callers never open the database. */
export function getAuth(): AppAuth | null {
	const settings = getSignInSettings();

	if (!settings.available) {
		return null;
	}

	if (failedToStart) {
		return null;
	}

	try {
		instance ??= createAuth(settings.env, getDb());
	} catch (error) {
		// Only the error name is logged: its message could carry a connection string or token.
		failedToStart = true;
		console.error(
			`Sign-in and sync are off: the database or sign-in failed to start (${error instanceof Error ? error.name : "unknown error"})`,
		);

		return null;
	}

	return instance;
}
