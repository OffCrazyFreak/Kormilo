import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applySecurityHeaders, SECURITY_HEADERS } from "./security-headers";

describe("applySecurityHeaders", () => {
	it("sets every header on a normal response and keeps the body", async () => {
		const response = applySecurityHeaders(
			new Response("hello", { status: 201 }),
		);

		for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
			expect(response.headers.get(name)).toBe(value);
		}
		expect(response.status).toBe(201);
		expect(await response.text()).toBe("hello");
	});

	it("overwrites a weaker value set earlier", () => {
		const original = new Response(null, {
			headers: { "X-Frame-Options": "SAMEORIGIN" },
		});

		expect(applySecurityHeaders(original).headers.get("X-Frame-Options")).toBe(
			"DENY",
		);
	});

	it("copies a response whose headers are immutable", () => {
		const redirect = Response.redirect("https://example.com/prijava", 307);

		const response = applySecurityHeaders(redirect);

		expect(response.status).toBe(307);
		expect(response.headers.get("location")).toBe(
			"https://example.com/prijava",
		);
		expect(response.headers.get("X-Frame-Options")).toBe("DENY");
	});
});

describe("netlify.toml", () => {
	it("lists the same security headers as the server middleware", () => {
		const toml =
			(
				readFileSync("netlify.toml", "utf8").split("[headers.values]")[1] ?? ""
			).split("[[headers]]")[0] ?? "";
		const fromToml = Object.fromEntries(
			[...toml.matchAll(/^\s+([A-Za-z-]+) = "(.*)"$/gm)].map((match) => [
				match[1],
				match[2],
			]),
		);

		expect(fromToml).toEqual(SECURITY_HEADERS);
	});
});

describe("netlify.toml asset caching", () => {
	it("keeps hashed files for a year and nothing else", () => {
		const toml = readFileSync("netlify.toml", "utf8");

		expect(toml).toContain('for = "/assets/*"');
		expect(toml).toContain(
			'Cache-Control = "public, max-age=31536000, immutable"',
		);
		expect(toml.match(/Cache-Control/g)).toHaveLength(1);
	});
});
