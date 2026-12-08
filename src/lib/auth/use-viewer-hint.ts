import { useMemo, useSyncExternalStore } from "react";
import {
	type IViewerHint,
	parseViewerHint,
	readViewerHintRaw,
} from "@/lib/auth/viewer-hint";

function subscribe(onChange: () => void): () => void {
	window.addEventListener("storage", onChange);

	return () => window.removeEventListener("storage", onChange);
}

function readServerSnapshot(): null {
	return null;
}

/** The remembered viewer, or null on the server and on the first visit; the server render never knows it, so the client switches after hydration. */
export default function useViewerHint(): IViewerHint | null {
	const raw = useSyncExternalStore(
		subscribe,
		readViewerHintRaw,
		readServerSnapshot,
	);

	return useMemo(() => parseViewerHint(raw), [raw]);
}
