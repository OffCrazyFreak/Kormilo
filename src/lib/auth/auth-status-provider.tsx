import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { authConfigQueryOptions } from "@/lib/auth/auth-config.functions";
import {
	AuthStatusContext,
	type ViewerState,
} from "@/lib/auth/auth-status-context";
import SessionStatusProvider from "@/lib/auth/session-status-provider";
import useViewerHint from "@/lib/auth/use-viewer-hint";
import { IS_IOS_APP } from "@/lib/native/ios-app";

interface IAuthStatusProviderProps {
	children: ReactNode;
}

// With sign-in off nobody can hold a session, so the visitor is anonymous without asking /api/auth.
export default function AuthStatusProvider({
	children,
}: IAuthStatusProviderProps) {
	const config = useQuery(authConfigQueryOptions());
	const hint = useViewerHint();

	const { googleSignIn = false, appleSignIn = false } = config.data ?? {};

	if (googleSignIn || appleSignIn) {
		return (
			<SessionStatusProvider
				googleSignIn={googleSignIn}
				appleSignIn={appleSignIn}
			>
				{children}
			</SessionStatusProvider>
		);
	}

	// The iPhone app asks for the config on the phone, so until it answers the viewer is unknown, not anonymous: analytics then waits instead of counting a returning learner as signed out.
	const viewer: ViewerState =
		IS_IOS_APP && config.isPending
			? { status: "loading", hint }
			: { status: "anonymous" };

	return (
		<AuthStatusContext
			value={{
				signInAvailable: false,
				googleSignIn: false,
				appleSignIn: false,
				viewer,
			}}
		>
			{children}
		</AuthStatusContext>
	);
}
