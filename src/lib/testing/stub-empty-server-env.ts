import { vi } from "vitest";

const SERVER_ENV_KEYS = [
	"BETTER_AUTH_URL",
	"BETTER_AUTH_SECRET",
	"GOOGLE_CLIENT_ID",
	"GOOGLE_CLIENT_SECRET",
	"DB_MODE",
	"TURSO_DATABASE_URL",
	"TURSO_AUTH_TOKEN",
] as const;

/** Clears every sign-in and database variable, as on a host deployed without settings; undo with vi.unstubAllEnvs(). */
export function stubEmptyServerEnv(): void {
	for (const key of SERVER_ENV_KEYS) {
		vi.stubEnv(key, "");
	}
}
