import type { ZodType } from "zod";

const KEY_PREFIX = "einstruktor:session:";

function storage(): Storage | null {
	try {
		return typeof window === "undefined" ? null : window.sessionStorage;
	} catch {
		return null;
	}
}

/** Reads a saved session of this browser tab; null when there is none, it no longer parses, or storage is blocked. */
export function readSnapshot<T>(key: string, schema: ZodType<T>): T | null {
	try {
		const raw = storage()?.getItem(KEY_PREFIX + key);
		const parsed = raw ? schema.safeParse(JSON.parse(raw)) : null;

		return parsed?.success ? parsed.data : null;
	} catch {
		return null;
	}
}

export function writeSnapshot(key: string, value: unknown): void {
	try {
		storage()?.setItem(KEY_PREFIX + key, JSON.stringify(value));
	} catch {
		// A full or blocked storage only costs the resume, never the session itself.
	}
}

export function clearSnapshot(key: string): void {
	try {
		storage()?.removeItem(KEY_PREFIX + key);
	} catch {
		// Nothing to clear when storage is blocked.
	}
}
