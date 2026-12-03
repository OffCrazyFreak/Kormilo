import { z } from "zod";
import { isProductionRuntime } from "@/lib/is-production-runtime";

const LOCAL_DB_URL = "file:local.db";

const dbModeSchema = z.enum(["local", "turso"]).default("local");

const tursoEnvSchema = z.object({
	TURSO_DATABASE_URL: z
		.string({ error: "DB_MODE=turso needs TURSO_DATABASE_URL" })
		.min(1, { error: "DB_MODE=turso needs TURSO_DATABASE_URL" }),

	TURSO_AUTH_TOKEN: z
		.string({ error: "DB_MODE=turso needs TURSO_AUTH_TOKEN" })
		.min(1, { error: "DB_MODE=turso needs TURSO_AUTH_TOKEN" }),
});

export interface IDbConfig {
	url: string;
	authToken?: string;
}

type DbEnv = Record<string, string | undefined>;

const TURSO_KEYS = ["TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN"] as const;

/** Names of the variables resolveDbConfig would reject, so a caller can switch features off instead of throwing. */
export function findMissingDbEnv(
	env: DbEnv = process.env,
	isProduction: boolean = isProductionRuntime(),
): string[] {
	if (!env.DB_MODE) {
		return isProduction ? ["DB_MODE"] : [];
	}

	if (!dbModeSchema.safeParse(env.DB_MODE).success) {
		return ["DB_MODE"];
	}

	return env.DB_MODE === "turso" ? TURSO_KEYS.filter((key) => !env[key]) : [];
}

// Turso only on an explicit DB_MODE=turso, so a .env.local that holds Turso credentials never points dev at production.
// Production must name its database, so a missing DB_MODE on the host never opens an empty local file.
export function resolveDbConfig(
	env: DbEnv = process.env,
	isProduction: boolean = isProductionRuntime(),
): IDbConfig {
	if (isProduction && !env.DB_MODE) {
		throw new Error(
			"Production needs DB_MODE=turso (or DB_MODE=local on purpose, for a local preview)",
		);
	}

	const mode = dbModeSchema.parse(env.DB_MODE || undefined);

	if (mode === "local") {
		return { url: LOCAL_DB_URL };
	}

	const turso = tursoEnvSchema.parse(env);

	return { url: turso.TURSO_DATABASE_URL, authToken: turso.TURSO_AUTH_TOKEN };
}
