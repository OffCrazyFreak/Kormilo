const listeners = new Set<() => void>();

let signingOut = false;

/** True from the tap on Odjava until the sign-out has finished, so the app shows the signed-out state at once. */
export function isSigningOut(): boolean {
	return signingOut;
}

export function setSigningOut(value: boolean): void {
	signingOut = value;

	for (const listener of listeners) {
		listener();
	}
}

export function subscribeSigningOut(listener: () => void): () => void {
	listeners.add(listener);

	return () => listeners.delete(listener);
}

/** Resolves at once, or when the running sign-out has finished; a sign-in that started earlier could be undone by the late cookie-clearing answer. */
export function whenSignOutDone(): Promise<void> {
	if (!signingOut) {
		return Promise.resolve();
	}

	return new Promise((resolve) => {
		const unsubscribe = subscribeSigningOut(() => {
			if (!signingOut) {
				unsubscribe();
				resolve();
			}
		});
	});
}
