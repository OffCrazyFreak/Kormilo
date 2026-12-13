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
