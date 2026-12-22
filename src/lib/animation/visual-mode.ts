import { useSyncExternalStore } from "react";
import { VISUAL_MODE_STORAGE_KEY } from "@/lib/product/storage";

export const VISUAL_MODES = ["2D", "3D"] as const;
export type VisualMode = (typeof VISUAL_MODES)[number];

let temporary: VisualMode | undefined;

function readMode(): VisualMode {
	if (temporary) return temporary;
	try {
		return window.localStorage.getItem(VISUAL_MODE_STORAGE_KEY) === "2D"
			? "2D"
			: "3D";
	} catch {
		return "3D";
	}
}

export function saveVisualMode(mode: VisualMode) {
	try {
		window.localStorage.setItem(VISUAL_MODE_STORAGE_KEY, mode);
		temporary = undefined;
	} catch {
		temporary = mode;
	}
	window.dispatchEvent(new Event(VISUAL_MODE_STORAGE_KEY));
}

function subscribe(update: () => void) {
	function onStorage(event: StorageEvent) {
		if (event.key !== VISUAL_MODE_STORAGE_KEY && event.key !== null) return;
		temporary = undefined;
		update();
	}
	window.addEventListener(VISUAL_MODE_STORAGE_KEY, update);
	window.addEventListener("storage", onStorage);
	return () => {
		window.removeEventListener(VISUAL_MODE_STORAGE_KEY, update);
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
