// The iPhone app signs in with Apple's own sheet (App Review expects it over a web page) and hands the ID token to better-auth.

interface IAppleIdToken {
	token: string;
	nonce: string;
	user?: { name: { firstName?: string; lastName?: string } };
}

export interface INativeAppleSignIn {
	idToken: IAppleIdToken;
	// Apple's one-time code, which the server trades for a token it can revoke when the account is deleted.
	authorizationCode: string | null;
}

function nameOf(givenName: string | null, familyName: string | null) {
	return givenName || familyName
		? {
				name: {
					firstName: givenName ?? undefined,
					lastName: familyName ?? undefined,
				},
			}
		: {};
}

/** Apple's ID token for the learner, or null when they closed Apple's sheet. Apple sends the name only at the first sign-in, so it travels with the token. */
export async function nativeAppleIdToken(): Promise<INativeAppleSignIn | null> {
	const { SocialLogin } = await import("@capgo/capacitor-social-login");

	// An empty redirect keeps iOS on its own sheet, with no web page in between.
	await SocialLogin.initialize({ apple: { redirectUrl: "" } });

	const nonce = crypto.randomUUID();

	try {
		const { result } = await SocialLogin.login({
			provider: "apple",
			options: { scopes: ["email", "name"], nonce },
		});

		if (!("profile" in result) || !result.idToken) {
			throw new Error("Apple returned no ID token");
		}

		const { givenName, familyName } = result.profile as {
			givenName: string | null;
			familyName: string | null;
		};

		return {
			idToken: {
				token: result.idToken,
				nonce,
				...nameOf(givenName, familyName),
			},
			// Without proper token exchange the plugin hands Apple's authorization code over as its access token.
			authorizationCode: result.accessToken?.token ?? null,
		};
	} catch (error) {
		if ((error as { code?: string }).code === "USER_CANCELLED") {
			return null;
		}

		throw error;
	}
}

/** Removes what the plugin keeps on the phone from an Apple sign-in, the ID token and the first-time name, so the next person on the phone finds neither. Best effort. */
export async function forgetNativeAppleSignIn(): Promise<void> {
	try {
		const { SocialLogin } = await import("@capgo/capacitor-social-login");

		await SocialLogin.initialize({ apple: { redirectUrl: "" } });
		await SocialLogin.logout({ provider: "apple", clearCachedUserInfo: true });
	} catch {
		// Nobody signed in with Apple on this phone, so there is nothing to remove.
	}
}
