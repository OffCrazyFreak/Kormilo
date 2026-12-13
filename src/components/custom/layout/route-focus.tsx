import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

/** A field in a dialog does not count: the search dialog is closing when its chosen result changes the page, and the new heading should still get the focus. */
function isTyping(element: Element | null) {
	return (
		(element instanceof HTMLInputElement ||
			element instanceof HTMLTextAreaElement ||
			(element instanceof HTMLElement && element.isContentEditable)) &&
		!element.closest("[role='dialog']")
	);
}

/** After a client-side page change, moves focus to the page heading (or the main landmark), so a screen reader announces the new page. It renders nothing. */
export default function RouteFocus() {
	const router = useRouter();

	useEffect(() => {
		return router.subscribe("onResolved", ({ pathChanged }) => {
			if (!pathChanged || isTyping(document.activeElement)) {
				return;
			}

			const target =
				document.querySelector<HTMLElement>("main h1") ??
				document.querySelector<HTMLElement>("main");

			if (!target) {
				return;
			}

			target.setAttribute("tabindex", "-1");
			target.setAttribute("data-route-focus", "");
			target.focus({ preventScroll: true });
		});
	}, [router]);

	return null;
}
