// The largest honest request is a first sync with a full browser store, measured at 2.4 MB; Netlify itself stops at 6 MB.
const MAX_BODY_BYTES = 4_000_000;

export function isBodyTooLarge(request: Request): boolean {
	return Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES;
}
