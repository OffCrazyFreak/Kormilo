import { createFileRoute, redirect } from "@tanstack/react-router";

// The account page folded into the settings pages; the old address, with any language prefix, keeps working for bookmarks.
export const Route = createFileRoute("/_app/racun")({
	beforeLoad: () => {
		throw redirect({ to: "/postavke", replace: true });
	},
});
