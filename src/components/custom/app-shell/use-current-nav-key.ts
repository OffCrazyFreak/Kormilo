import { useRouterState } from "@tanstack/react-router";

/** Where the learner is now: the path, plus `?mode=` on a practice set. A set-up sheet opened from the sidebar counts as that set. */
export default function useCurrentNavKey(): string {
	return useRouterState({
		select: ({ location }) => {
			const search = location.search as { mode?: unknown; sheet?: unknown };

			if (location.pathname === "/vjezba" && typeof search.sheet === "string") {
				return `/vjezba/serija?mode=${search.sheet}`;
			}

			if (location.pathname !== "/vjezba/serija") {
				return location.pathname;
			}

			// A practice set without a mode is the mixed set.
			const mode = typeof search.mode === "string" ? search.mode : "mjesovito";

			return `${location.pathname}?mode=${mode}`;
		},
	});
}
