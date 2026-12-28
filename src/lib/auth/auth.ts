import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { bearer } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { trackServerEvent } from "@/lib/analytics/server-events.server";
import appleClientSecret from "@/lib/auth/apple-client-secret.server";
import { appleKeyOf } from "@/lib/auth/apple-key";
import releaseReusedEmail, {
	type IGoogleIdentity,
} from "@/lib/auth/release-reused-email.server";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import { IOS_APP_BUNDLE_ID, IOS_APP_ORIGIN } from "@/lib/native/ios-app";
import type { ServerEnv } from "@/lib/server-env";

const APPLE_ORIGIN = "https://appleid.apple.com";

function googleProvider(env: ServerEnv, db: AppDatabase) {
	return env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
		? {
				google: {
					// The first is the web client (redirect sign-in); the iPhone app's ID tokens name its own client as their audience.
					clientId: env.GOOGLE_IOS_CLIENT_ID
						? [env.GOOGLE_CLIENT_ID, env.GOOGLE_IOS_CLIENT_ID]
						: env.GOOGLE_CLIENT_ID,
					clientSecret: env.GOOGLE_CLIENT_SECRET,
					// Runs once Google's answer is verified and before better-auth looks for an account with the same email.
					mapProfileToUser: async (profile: IGoogleIdentity) => {
						await releaseReusedEmail(db, profile);

						return {};
					},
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
				// The website's tokens name the service ID as their audience, the iPhone app's own tokens name the app.
				audience: [key.clientId, IOS_APP_BUNDLE_ID],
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

/** Whether the Apple provider really starts: a key that cannot sign turns Apple off, so the sheet must not offer it. */
let appleReady: { env: ServerEnv; ready: boolean } | undefined;

export function isAppleProviderReady(env: ServerEnv): boolean {
	// The settings are read once per server instance, so one signing attempt (and one log line for a broken key) is enough.
	if (appleReady?.env !== env) {
		appleReady = { env, ready: "apple" in appleProvider(env) };
	}

	return appleReady.ready;
}

function socialProviders(env: ServerEnv, db: AppDatabase) {
	return { ...googleProvider(env, db), ...appleProvider(env) };
}

function createAuth(env: ServerEnv, db: AppDatabase) {
	return betterAuth({
		baseURL: env.BETTER_AUTH_URL,
		// The iPhone app's web view (no website can send this Origin, and the app signs its requests with a bearer token, never a browser cookie), and Apple's page, which posts its answer back (form_post).
		trustedOrigins: appleKeyOf(env)
			? [IOS_APP_ORIGIN, APPLE_ORIGIN]
			: [IOS_APP_ORIGIN],
		secret: env.BETTER_AUTH_SECRET,
		database: drizzleAdapter(db, {
			provider: "sqlite", // Turso/libSQL je SQLite-kompatibilan
			schema,
		}),
		// Google, and Apple once its settings exist (docs/ACCOUNTS.md); no email or password.
		socialProviders: socialProviders(env, db),
		// The server sits far from the database, so each query costs a long round trip: the sign-in state rides in an encrypted cookie, and Google's tokens, which the app never uses, are not rewritten on every sign-in.
		// With Apple on, each sign-in keeps the newest tokens, because account deletion must revoke the current Apple one.
		account: {
			storeStateStrategy: "cookie",
			updateAccountOnSignIn: appleKeyOf(env) !== null,
		},
		// A signed copy of the session in a cookie, so the page's "who is signed in" call skips the database; a session revoked elsewhere stays valid here for at most five minutes.
		session: { cookieCache: { enabled: true, maxAge: 5 * 60 } },
		// Netlify sets this header itself and overwrites a forged one; x-forwarded-for holds two addresses there, which better-auth refuses, and every visitor would then share one limit.
		advanced: {
			ipAddress: { ipAddressHeaders: ["x-nf-client-connection-ip"] },
		},
		// Set here because better-auth does not see NODE_ENV on Netlify and stays off. The counts live in each server instance, so this only slows a flood; the numbers leave room for a classroom behind one address.
		rateLimit: {
			enabled: isProductionRuntime(),
			window: 10,
			max: 300,
			customRules: { "/sign-in/*": { window: 10, max: 30 } },
		},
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
			// These hand out Google's tokens, which the app never uses; a stolen session could open a new one with them.
			"/get-access-token",
			"/refresh-token",
			"/account-info",
		],
		// bearer lets the iPhone app send its session as a header, because its web view keeps no cookies for kormilo.eu; only the signed token it was given counts, never a raw database value. tanstackStartCookies MORA biti zadnji plugin.
		plugins: [bearer({ requireSignature: true }), tanstackStartCookies()],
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
