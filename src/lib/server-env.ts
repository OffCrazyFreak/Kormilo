import { z } from "zod";
import { isProductionRuntime } from "@/lib/is-production-runtime";

const optionalString = z
	.string()
	.optional()
	.transform((value) => value || undefined);

const serverEnvSchema = z.object({
	BETTER_AUTH_URL: z
		.union([z.literal("").transform(() => undefined), z.url()])
		.optional(),
	BETTER_AUTH_SECRET: optionalString,
	GOOGLE_CLIENT_ID: optionalString,
	GOOGLE_CLIENT_SECRET: optionalString,
	// The iPhone app's own Google client; its ID tokens carry it as their audience. Optional: without it the app stays signed out.
	GOOGLE_IOS_CLIENT_ID: optionalString,
	// Sign in with Apple stays off until all four exist (docs/ACCOUNTS.md).
	APPLE_CLIENT_ID: optionalString,
	APPLE_TEAM_ID: optionalString,
	APPLE_KEY_ID: optionalString,
	APPLE_PRIVATE_KEY: optionalString,
});

// Without a base URL better-auth trusts the request host, so the Google redirect and trusted origins would follow it.
const REQUIRED_IN_PRODUCTION = [
	"BETTER_AUTH_URL",
	"BETTER_AUTH_SECRET",
	"GOOGLE_CLIENT_ID",
	"GOOGLE_CLIENT_SECRET",
] as const;

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/** Names of the variables that are invalid, or missing where production needs them; never their values. */
export function findMissingServerEnv(
	env: Record<string, string | undefined> = process.env,
	isProduction: boolean = isProductionRuntime(),
): string[] {
	const parsed = serverEnvSchema.safeParse(env);

	if (!parsed.success) {
		return parsed.error.issues.map((issue) => String(issue.path[0]));
	}

	return isProduction
		? REQUIRED_IN_PRODUCTION.filter((key) => !parsed.data[key])
		: [];
}

// Local dev may run without Google sign-in so the anonymous app works from a fresh clone; a deployed build turns sign-in off instead.
export function parseServerEnv(
	env: Record<string, string | undefined> = process.env,
	isProduction: boolean = isProductionRuntime(),
): ServerEnv {
	const schema = isProduction
		? serverEnvSchema.superRefine((parsed, ctx) => {
				for (const key of REQUIRED_IN_PRODUCTION) {
					if (!parsed[key]) {
						ctx.addIssue({
							code: "custom",
							path: [key],
							message: `${key} is required in production`,
						});
					}
				}
			})
		: serverEnvSchema;

	return schema.parse(env);
}
