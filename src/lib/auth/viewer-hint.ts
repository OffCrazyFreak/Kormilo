export interface IViewerHint {
	name: string;
	image: string | null;
}

const STORAGE_KEY = "einstruktor:viewer-hint";

function store(): Storage | null {
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}

/** Remembers who was signed in, so the avatar can show before the session answers. */
export function saveViewerHint(hint: IViewerHint): void {
	try {
		store()?.setItem(STORAGE_KEY, JSON.stringify(hint));
	} catch {
		// Storage full or blocked: the avatar then simply waits for the session.
	}
}

export function clearViewerHint(): void {
	try {
		store()?.removeItem(STORAGE_KEY);
	} catch {
		// Nothing stored.
	}
}

export function readViewerHintRaw(): string | null {
	try {
		return store()?.getItem(STORAGE_KEY) ?? null;
	} catch {
		return null;
	}
}

export function parseViewerHint(raw: string | null): IViewerHint | null {
	if (!raw) {
		return null;
	}

	try {
		const value: unknown = JSON.parse(raw);

		if (
			typeof value === "object" &&
			value !== null &&
			"name" in value &&
			typeof value.name === "string" &&
			"image" in value &&
			(typeof value.image === "string" || value.image === null)
		) {
			return { name: value.name, image: value.image };
		}
	} catch {
		// A broken entry is treated as no hint.
	}

	return null;
}
