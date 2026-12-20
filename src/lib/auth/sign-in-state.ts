const listeners = new Set<() => void>();

let signingIn = false;

/** True from the tap on Prijava until Google's page takes over or the sign-in fails, so every sign-in button waits together. */
export function isSigningIn(): boolean {
	return signingIn;
}

export function setSigningIn(value: boolean): void {
	signingIn = value;

	for (const listener of listeners) {
		listener();
	}
}

export function subscribeSigningIn(listener: () => void): () => void {
	listeners.add(listener);

	return () => listeners.delete(listener);
}

// Back from Google can bring this page back from the back-forward cache with its state, and the buttons must not stay waiting.
if (typeof window !== "undefined") {
	window.addEventListener("pageshow", (event) => {
		if (event.persisted) {
			setSigningIn(false);
		}
	});
}
