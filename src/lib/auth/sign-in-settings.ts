import { findMissingDbEnv } from "@/db/config";
import { appleKeyOf } from "@/lib/auth/apple-key";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import {
	findMissingServerEnv,
	parseServerEnv,
	type ServerEnv,
} from "@/lib/server-env";

type SignInSettings =
	{ available: true; env: ServerEnv } | { available: false; missing: string[] };

type Env = Record<string, string | undefined>;

let cached: SignInSettings | undefined;

/** Whether sign-in and sync can run; without their settings the anonymous app still serves every page. */
function resolveSignInSettings(
	env: Env = process.env,
	isProduction: boolean = isProductionRuntime(),
): SignInSettings {
	const missing = [
		...findMissingServerEnv(env, isProduction),
		...findMissingDbEnv(env, isProduction),
	];

	if (missing.length > 0) {
		return { available: false, missing };
	}

	return { available: true, env: parseServerEnv(env, isProduction) };
}

// Read once per server instance, so the function log names the missing settings a single time.
export function getSignInSettings(): SignInSettings {
	if (!cached) {
		cached = resolveSignInSettings();

		if (!cached.available) {
			console.error(
				`Sign-in and sync are off: missing or invalid ${cached.missing.join(", ")}`,
			);
		}
	}

	return cached;
}

/** False without Google credentials (allowed in local dev) or when sign-in is off. */
export function isGoogleSignInAvailable(
	settings: SignInSettings = getSignInSettings(),
): boolean {
	return (
		settings.available &&
		Boolean(settings.env.GOOGLE_CLIENT_ID && settings.env.GOOGLE_CLIENT_SECRET)
	);
}

/** False until all four Apple settings exist; Google stays the only option then. */
export function isAppleSignInAvailable(
	settings: SignInSettings = getSignInSettings(),
): boolean {
	return settings.available && appleKeyOf(settings.env) !== null;
}
