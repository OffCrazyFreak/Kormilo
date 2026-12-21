import { restoreViewerHintRaw } from "@/lib/auth/viewer-hint";

const listeners = new Set<() => void>();

let signingOut = false;
let queueRetryRequired = false;
let requestController: AbortController | null = null;
let abandoned = false;
let abandonedHint: string | null = null;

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

/** Marks the sign-out as running and returns the signal that cancels its request; `hintBefore` is the remembered avatar it cleared. */
export function beginSignOut(hintBefore: string | null): AbortSignal {
	requestController = new AbortController();
	abandoned = false;
	abandonedHint = hintBefore;
	setSigningOut(true);

	return requestController.signal;
}

// A sign-in sheet opened during sign-out can outlive the optimistic signed-out view.
export function requireSignOutRetry(): void {
	queueRetryRequired = true;
}

export function blocksNativeSignIn(): boolean {
	return signingOut || queueRetryRequired;
}

export function restoreAfterFailedSignOut(): void {
	setSigningOut(false);
}

export function finishSignOut(): void {
	queueRetryRequired = false;
	setSigningOut(false);
}

/** Gives up on a running sign-out so a sign-in can start: cancelling the request drops its answer, whose Set-Cookie headers would otherwise clear the new session. Returns whether one was running. */
export function abandonSignOut(): boolean {
	if (!signingOut) {
		return false;
	}

	abandoned = true;
	requestController?.abort();
	setSigningOut(false);

	return true;
}

/** Puts back the avatar hint an abandoned sign-out cleared, once; the next session answer clears it again when the session did end. */
export function restoreAbandonedViewerHint(): void {
	if (abandonedHint) {
		restoreViewerHintRaw(abandonedHint);
		abandonedHint = null;
	}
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
