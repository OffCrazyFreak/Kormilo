import type { MouseEvent } from "react";

/** True for a left click without a modifier key, the only click that makes a link navigate in this tab. */
export default function isPlainClick(event: MouseEvent): boolean {
	return (
		event.button === 0 &&
		!event.metaKey &&
		!event.ctrlKey &&
		!event.shiftKey &&
		!event.altKey
	);
}
