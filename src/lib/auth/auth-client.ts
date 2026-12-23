import { createAuthClient } from "better-auth/react";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { readSessionToken, saveSessionToken } from "@/lib/native/session-token";
import { SITE_ORIGIN } from "@/lib/seo/site";

// better-auth takes the page's origin as its address and refuses capacitor://localhost, so the iPhone app names the site; it calls across origins and carries its session as a bearer token, which the server hands over in set-auth-token.
export const authClient = createAuthClient(
	IS_IOS_APP
		? {
				baseURL: SITE_ORIGIN,
				fetchOptions: {
					// The token is the session; a credentialed cross-origin call would need CORS to allow credentials, which the server does not.
					credentials: "omit",
					auth: { type: "Bearer", token: readSessionToken },
					onSuccess: async ({ response }) => {
						const token = response.headers.get("set-auth-token");

						// A session refresh can arrive after a sign-out or a new sign-in.
						if (
							token &&
							new URL(response.url).pathname.endsWith("/sign-in/social")
						) {
							// The token already works for this run, so a slow write must not turn a finished sign-in into an error; the sign-in checks that it is saved before it loads the app again.
							await saveSessionToken(token).catch(() => undefined);
						}
					},
				},
			}
		: undefined,
);
