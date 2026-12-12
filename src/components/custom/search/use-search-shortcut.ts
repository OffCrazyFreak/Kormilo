import { useEffect } from "react";

/** Ctrl+K, or Cmd+K on a Mac, opens the search from anywhere in the app. */
export default function useSearchShortcut(
	onOpen: () => void,
	enabled: boolean,
) {
	useEffect(() => {
		if (!enabled) {
			return;
		}

		function handleKeyDown(event: KeyboardEvent) {
			if (
				// Chrome's autofill sends key events without a key.
				event.key?.toLowerCase() === "k" &&
				(event.ctrlKey || event.metaKey) &&
				!event.altKey &&
				!event.shiftKey
			) {
				event.preventDefault();
				onOpen();
			}
		}

		window.addEventListener("keydown", handleKeyDown);

		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onOpen, enabled]);
}
