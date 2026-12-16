import { useSyncExternalStore } from "react";

const key = "kormilo:visual-mode";
export const VISUAL_MODES = ["2D", "3D"] as const;
export type VisualMode = (typeof VISUAL_MODES)[number];

let temporary: VisualMode | undefined;

function readMode(): VisualMode {
	if (temporary) return temporary;
	try {
		return window.localStorage.getItem(key) === "2D" ? "2D" : "3D";
	} catch {
		return "3D";
	}
}

export function saveVisualMode(mode: VisualMode) {
	try {
		window.localStorage.setItem(key, mode);
		temporary = undefined;
	} catch {
		temporary = mode;
	}
	window.dispatchEvent(new Event(key));
}

function subscribe(update: () => void) {
	function onStorage(event: StorageEvent) {
		if (event.key !== key && event.key !== null) return;
		temporary = undefined;
		update();
	}
	window.addEventListener(key, update);
	window.addEventListener("storage", onStorage);
	return () => {
		window.removeEventListener(key, update);
		window.removeEventListener("storage", onStorage);
	};
}

function serverMode() {
	return null;
}

// Defer renderer startup until hydration has read the browser preference.
export function useVisualMode() {
	return useSyncExternalStore<VisualMode | null>(
		subscribe,
		readMode,
		serverMode,
	);
}
