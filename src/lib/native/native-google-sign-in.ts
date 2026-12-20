// Google refuses its web sign-in inside an app's web view, so the iPhone app signs in through Google's own iOS SDK and hands the ID token to better-auth.

interface IIosGoogleClients {
	iosClientId: string;
	webClientId: string;
}

interface IGoogleIdToken {
	token: string;
	nonce: string;
}

/** Google's ID token for the learner, or null when they closed the Google sheet. */
export async function nativeGoogleIdToken(
	clients: IIosGoogleClients,
): Promise<IGoogleIdToken | null> {
	const { SocialLogin } = await import("@capgo/capacitor-social-login");

	await SocialLogin.initialize({
		google: {
			iOSClientId: clients.iosClientId,
			// The server checks the token against the web client too, and Google needs it to issue one the server accepts.
			iOSServerClientId: clients.webClientId,
			mode: "online",
		},
	});

	// A fresh nonce makes Google show its sheet every time (no silent return of the last account after Odjava) and binds the token to this one sign-in.
	const nonce = crypto.randomUUID();

	try {
		const { result } = await SocialLogin.login({
			provider: "google",
			options: { scopes: ["email", "profile"], nonce },
		});
		const idToken = "idToken" in result ? result.idToken : null;

		if (!idToken) {
			throw new Error("Google returned no ID token");
		}

		return { token: idToken, nonce };
	} catch (error) {
		if ((error as { code?: string }).code === "USER_CANCELLED") {
			return null;
		}

		throw error;
	}
}
