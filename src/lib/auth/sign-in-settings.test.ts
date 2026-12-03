import { describe, expect, it } from "vitest";
import {
	isGoogleSignInAvailable,
	resolveSignInSettings,
} from "@/lib/auth/sign-in-settings";

const COMPLETE_ENV = {
	BETTER_AUTH_URL: "https://example.com",
	BETTER_AUTH_SECRET: "secret",
	GOOGLE_CLIENT_ID: "id",
	GOOGLE_CLIENT_SECRET: "client-secret",
	DB_MODE: "turso",
	TURSO_DATABASE_URL: "libsql://example.turso.io",
	TURSO_AUTH_TOKEN: "token",
};

describe("resolveSignInSettings in production", () => {
	it("turns sign-in off and names every missing variable on an empty env", () => {
		const settings = resolveSignInSettings({}, true);

		expect(settings).toEqual({
			available: false,
			missing: [
				"BETTER_AUTH_URL",
				"BETTER_AUTH_SECRET",
				"GOOGLE_CLIENT_ID",
				"GOOGLE_CLIENT_SECRET",
				"DB_MODE",
			],
		});
		expect(isGoogleSignInAvailable(settings)).toBe(false);
	});

	it("stays off when the database settings are incomplete", () => {
		const settings = resolveSignInSettings(
			{ ...COMPLETE_ENV, TURSO_AUTH_TOKEN: "" },
			true,
		);

		expect(settings).toEqual({
			available: false,
			missing: ["TURSO_AUTH_TOKEN"],
		});
	});

	it("turns sign-in on with every setting present", () => {
		const settings = resolveSignInSettings(COMPLETE_ENV, true);

		expect(settings.available).toBe(true);
		expect(isGoogleSignInAvailable(settings)).toBe(true);
	});
});

describe("resolveSignInSettings in development", () => {
	it("keeps the auth server on the local file without Google, with Google sign-in hidden", () => {
		const settings = resolveSignInSettings({}, false);

		expect(settings.available).toBe(true);
		expect(isGoogleSignInAvailable(settings)).toBe(false);
	});
});
