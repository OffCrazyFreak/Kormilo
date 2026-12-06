import { describe, expect, it } from "vitest";
import { signSessionCookie } from "./session-cookie";

describe("signSessionCookie", () => {
	it("appends a 32-byte base64 signature to the token and URL-encodes it", () => {
		const value = decodeURIComponent(signSessionCookie("abc", "secret"));
		const [token, signature] = value.split(".");

		expect(token).toBe("abc");
		expect(Buffer.from(signature ?? "", "base64")).toHaveLength(32);
	});

	it("signs differently for another secret", () => {
		expect(signSessionCookie("abc", "one")).not.toBe(
			signSessionCookie("abc", "two"),
		);
	});
});
