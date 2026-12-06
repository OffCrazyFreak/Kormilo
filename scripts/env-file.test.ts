import { describe, expect, it } from "vitest";
import { fillSecret } from "./env-file";

describe("fillSecret", () => {
	it("fills an empty secret and keeps the other lines", () => {
		const text = "A=1\nBETTER_AUTH_SECRET=\nDB_MODE=local\n";

		expect(fillSecret(text, "abc")).toBe(
			"A=1\nBETTER_AUTH_SECRET=abc\nDB_MODE=local\n",
		);
	});

	it("never replaces a secret that is already set", () => {
		const text = "BETTER_AUTH_SECRET=mine\n";

		expect(fillSecret(text, "abc")).toBe(text);
	});
});
