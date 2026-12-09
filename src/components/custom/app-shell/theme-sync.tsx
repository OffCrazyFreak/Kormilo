import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { applyThemeMode, useThemeMode } from "@/lib/theme/theme-mode";

/** Keeps the page in step with the device when "Sustav" is chosen, and with a choice made in another tab. Renders nothing. */
export default function ThemeSync() {
	const mode = useThemeMode();
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});

	// A route change can redraw the head tags, so the bar colour is set again after it.
	// biome-ignore lint/correctness/useExhaustiveDependencies: pathname only triggers the repeat
	useEffect(() => {
		applyThemeMode(mode);
	}, [mode, pathname]);

	useEffect(() => {
		if (mode !== "auto") {
			return;
		}

		const query = window.matchMedia("(prefers-color-scheme: dark)");

		function handleChange() {
			applyThemeMode("auto");
		}

		query.addEventListener("change", handleChange);

		return () => query.removeEventListener("change", handleChange);
	}, [mode]);

	return null;
}
