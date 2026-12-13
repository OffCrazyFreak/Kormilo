const listeners = new Set<() => void>();

let signingOut = false;
let requestController: AbortController | null = null;
let abandoned = false;

/** True from the tap on Odjava until the sign-out has finished, so the app shows the signed-out state at once. */
export function isSigningOut(): boolean {
	return signingOut;
}

function setSigningOut(value: boolean): void {
	signingOut = value;

	for (const listener of listeners) {
		listener();
	}
}

/** Marks the sign-out as running and returns the signal that cancels its request. */
export function beginSignOut(): AbortSignal {
	requestController = new AbortController();
	abandoned = false;
	setSigningOut(true);

	return requestController.signal;
}

export function finishSignOut(): void {
	setSigningOut(false);
}

/** Gives up on a running sign-out so a sign-in can start: cancelling the request drops its answer, whose Set-Cookie headers would otherwise clear the new session. */
export function abandonSignOut(): void {
	if (!signingOut) {
		return;
	}

	abandoned = true;
	requestController?.abort();
	setSigningOut(false);
}

/** True when a sign-in cut the last sign-out short, which is neither a failure nor worth a toast. */
export function wasSignOutAbandoned(): boolean {
	return abandoned;
}

export function subscribeSigningOut(listener: () => void): () => void {
	listeners.add(listener);

	return () => listeners.delete(listener);
}

/** Resolves at once, when the running sign-out has finished, or after `maxWaitMs`, whichever comes first. */
export function whenSignOutDone(maxWaitMs: number): Promise<void> {
	if (!signingOut) {
		return Promise.resolve();
	}

	return new Promise((resolve) => {
		const timer = setTimeout(done, maxWaitMs);
		const unsubscribe = subscribeSigningOut(() => {
			if (!signingOut) {
				done();
			}
		});

		function done() {
			clearTimeout(timer);
			unsubscribe();
			resolve();
		}
	});
}
