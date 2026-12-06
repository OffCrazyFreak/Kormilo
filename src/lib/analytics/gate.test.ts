import { describe, expect, it } from "vitest";
import { canTrack, type IGateInput } from "@/lib/analytics/gate";

const OPEN: IGateInput = {
	isBrowser: true,
	isProduction: true,
	host: "einstruktor.netlify.app",
	siteHost: "einstruktor.netlify.app",
	viewerStatus: "anonymous",
	optedOut: false,
	globalPrivacyControl: false,
};

describe("canTrack", () => {
	it("allows an anonymous visitor of the real site", () => {
		expect(canTrack(OPEN)).toBe(true);
	});

	it.each([
		["on the server", { isBrowser: false }],
		["in development", { isProduction: false }],
		[
			"on a deploy preview",
			{ host: "deploy-preview-1--einstruktor.netlify.app" },
		],
		["on localhost", { host: "localhost:3000" }],
		["while the session loads", { viewerStatus: "loading" as const }],
		["for a signed-in visitor", { viewerStatus: "signed-in" as const }],
		["after an opt-out", { optedOut: true }],
		["with Global Privacy Control", { globalPrivacyControl: true }],
	])("stays closed %s", (_label, change) => {
		expect(canTrack({ ...OPEN, ...change })).toBe(false);
	});
});
