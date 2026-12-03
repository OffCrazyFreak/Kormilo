import { afterEach, describe, expect, it, vi } from "vitest";
import {
	requireUser,
	UnauthorizedError,
} from "@/features/account/server/require-user";
import { stubEmptyServerEnv } from "@/lib/testing/stub-empty-server-env";

// The first import of better-auth takes several seconds on a cold transform cache.
const FIRST_IMPORT_TIMEOUT = 30_000;

const createClient = vi.hoisted(() => vi.fn());

vi.mock("@libsql/client", () => ({ createClient }));
vi.mock("@tanstack/react-start/server", () => ({
	getRequestHeaders: () => new Headers(),
}));
vi.mock("@/lib/is-production-runtime", () => ({
	isProductionRuntime: () => true,
}));

describe("lookupRequestSession without sign-in settings", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
		vi.restoreAllMocks();
	});

	it(
		"treats the request as anonymous without opening a database",
		async () => {
			vi.spyOn(console, "error").mockImplementation(() => undefined);
			stubEmptyServerEnv();
			const { lookupRequestSession } = await import(
				"@/features/account/server/request-session.server"
			);

			await expect(lookupRequestSession()).resolves.toBeNull();
			await expect(requireUser(lookupRequestSession)).rejects.toBeInstanceOf(
				UnauthorizedError,
			);
			expect(createClient).not.toHaveBeenCalled();
		},
		FIRST_IMPORT_TIMEOUT,
	);
});
