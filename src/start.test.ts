import { describe, expect, it } from "vitest";
import { startInstance } from "./start";

const CSRF_MARKER = Symbol.for("tanstack-start:csrf-middleware");

describe("startInstance", () => {
	it("keeps the CSRF check that Start drops once src/start.ts lists middleware", async () => {
		const { requestMiddleware = [] } = await startInstance.getOptions();

		expect(
			requestMiddleware.some((middleware) => CSRF_MARKER in middleware),
		).toBe(true);
	});
});
