import { useSyncExternalStore } from "react";

interface IUpdateState {
	/** Set once a new worker waits; applying it reloads the page. */
	applyUpdate: (() => Promise<void>) | null;
}

let state: IUpdateState = { applyUpdate: null };
const listeners = new Set<() => void>();

export function setUpdateReady(applyUpdate: () => Promise<void>): void {
	state = { applyUpdate };

	for (const listener of listeners) {
		listener();
	}
}

function subscribe(listener: () => void) {
	listeners.add(listener);

	return () => {
		listeners.delete(listener);
	};
}

/** The function that applies a waiting update, or null while the app is current. */
export function useWaitingUpdate(): (() => Promise<void>) | null {
	return useSyncExternalStore(
		subscribe,
		() => state.applyUpdate,
		() => null,
	);
}
