import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Header from "@/components/custom/layout/header";
import {
	AuthStatusContext,
	type IAuthStatus,
} from "@/lib/auth/auth-status-context";
import { renderWithRouter } from "@/lib/testing/render-with-router";

vi.mock("@/lib/auth/auth-client", () => ({
	authClient: { signOut: vi.fn(), signIn: { social: vi.fn() } },
}));

function renderHeader(status: IAuthStatus) {
	return renderWithRouter(() => (
		<AuthStatusContext value={status}>
			<Header />
		</AuthStatusContext>
	));
}

describe("landing Header", () => {
	it("shows the account menu once the learner is signed in", async () => {
		await renderHeader({
			googleSignIn: true,
			viewer: {
				status: "signed-in",
				user: {
					id: "u1",
					name: "Ana Horvat",
					email: "ana@example.com",
					image: null,
				},
			},
		});

		expect(
			screen.getByRole("button", { name: "Račun: Ana Horvat" }),
		).toBeTruthy();
		expect(screen.queryByRole("button", { name: "Prijava" })).toBeNull();
	});

	it("shows the Prijava button to an anonymous learner", async () => {
		await renderHeader({ googleSignIn: true, viewer: { status: "anonymous" } });

		expect(screen.getByRole("button", { name: "Prijava" })).toBeTruthy();
		expect(screen.queryByRole("button", { name: /^Račun/ })).toBeNull();
	});
});
