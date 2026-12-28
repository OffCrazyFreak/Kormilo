import { createContext } from "react";
import type { IViewerHint } from "@/lib/auth/viewer-hint";

export interface IViewer {
	id: string;
	name: string;
	email: string;
	image: string | null;
}

export type ViewerState =
	| { status: "loading"; hint: IViewerHint | null }
	| { status: "anonymous" }
	| { status: "signed-in"; user: IViewer };

export interface IAuthStatus {
	/** Whether any sign-in is on, Google or Apple: everything that offers signing in asks this. */
	signInAvailable: boolean;
	/** Whether the Google button can show; in the iPhone app only once its own Google client exists. */
	googleSignIn: boolean;
	/** Whether Sign in with Apple is configured too; then Prijava offers a choice. */
	appleSignIn: boolean;
	viewer: ViewerState;
}

// Without a provider the app is anonymous with sign-in off.
export const AuthStatusContext = createContext<IAuthStatus>({
	signInAvailable: false,
	googleSignIn: false,
	appleSignIn: false,
	viewer: { status: "anonymous" },
});
