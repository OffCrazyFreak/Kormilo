import { getAuth } from "@/lib/auth/auth";

const SIGN_IN_UNAVAILABLE = {
	code: "SIGN_IN_UNAVAILABLE",
	message: "Prijava trenutačno nije dostupna",
};

/** Serves /api/auth/*; answers 503 when the server has no sign-in settings. */
export function handleAuthRequest(request: Request): Promise<Response> {
	const auth = getAuth();

	if (!auth) {
		return Promise.resolve(Response.json(SIGN_IN_UNAVAILABLE, { status: 503 }));
	}

	return auth.handler(request);
}
