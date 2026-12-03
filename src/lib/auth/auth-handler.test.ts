import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubEmptyServerEnv } from "@/lib/testing/stub-empty-server-env";

// The first import of better-auth takes several seconds on a cold transform cache.
const FIRST_IMPORT_TIMEOUT = 30_000;

const createClient = vi.hoisted(() => vi.fn());

vi.mock("@libsql/client", () => ({ createClient }));
vi.mock("@/lib/is-production-runtime", () => ({
	isProductionRuntime: () => true,
}));

describe("a production server without sign-in settings", () => {
	beforeEach(() => {
		vi.resetModules();
		stubEmptyServerEnv();
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		vi.restoreAllMocks();
		createClient.mockClear();
	});

	it(
		"imports the database and auth modules without throwing",
		async () => {
			await expect(import("@/db")).resolves.toBeDefined();
			await expect(import("@/lib/auth/auth")).resolves.toBeDefined();
			await expect(import("@/lib/auth/auth-handler")).resolves.toBeDefined();
		},
		FIRST_IMPORT_TIMEOUT,
	);

	it("answers /api/auth with 503 and opens no database", async () => {
		vi.spyOn(console, "error").mockImplementation(() => undefined);
		const { handleAuthRequest } = await import("@/lib/auth/auth-handler");

		const response = await handleAuthRequest(
			new Request("https://example.com/api/auth/get-session"),
		);

		expect(response.status).toBe(503);
		await expect(response.json()).resolves.toMatchObject({
			code: "SIGN_IN_UNAVAILABLE",
		});
		expect(createClient).not.toHaveBeenCalled();
	});

	it("logs the missing variable names once, never their values", async () => {
		const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
		vi.stubEnv("BETTER_AUTH_URL", "not-a-url-do-not-log-me");
		const { handleAuthRequest } = await import("@/lib/auth/auth-handler");

		await handleAuthRequest(new Request("https://example.com/api/auth/x"));
		await handleAuthRequest(new Request("https://example.com/api/auth/x"));

		expect(log).toHaveBeenCalledOnce();
		expect(log.mock.calls[0]?.[0]).toContain("BETTER_AUTH_URL");
		expect(log.mock.calls[0]?.[0]).toContain("DB_MODE");
		expect(log.mock.calls[0]?.[0]).not.toContain("do-not-log-me");
	});

	it(
		"answers 503 and logs only the error name when the database fails to start",
		async () => {
			const log = vi
				.spyOn(console, "error")
				.mockImplementation(() => undefined);
			createClient.mockImplementation(() => {
				throw new TypeError("libsql://secret-host?authToken=do-not-log-me");
			});
			vi.stubEnv("BETTER_AUTH_URL", "https://example.com");
			vi.stubEnv("BETTER_AUTH_SECRET", "x".repeat(40));
			vi.stubEnv("GOOGLE_CLIENT_ID", "id");
			vi.stubEnv("GOOGLE_CLIENT_SECRET", "secret");
			vi.stubEnv("DB_MODE", "turso");
			vi.stubEnv("TURSO_DATABASE_URL", "libsql://example");
			vi.stubEnv("TURSO_AUTH_TOKEN", "token");
			const { handleAuthRequest } = await import("@/lib/auth/auth-handler");

			const response = await handleAuthRequest(
				new Request("https://example.com/api/auth/get-session"),
			);

			expect(response.status).toBe(503);
			expect(log).toHaveBeenCalledOnce();
			expect(log.mock.calls[0]?.[0]).toContain("TypeError");
			expect(log.mock.calls[0]?.[0]).not.toContain("do-not-log-me");
		},
		FIRST_IMPORT_TIMEOUT,
	);
});
