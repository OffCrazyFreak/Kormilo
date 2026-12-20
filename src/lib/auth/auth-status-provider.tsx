import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { authConfigQueryOptions } from "@/lib/auth/auth-config.functions";
import { AuthStatusContext } from "@/lib/auth/auth-status-context";
import SessionStatusProvider from "@/lib/auth/session-status-provider";

interface IAuthStatusProviderProps {
	children: ReactNode;
}

// With sign-in off nobody can hold a session, so the visitor is anonymous without asking /api/auth.
export default function AuthStatusProvider({
	children,
}: IAuthStatusProviderProps) {
	const config = useQuery(authConfigQueryOptions());

	if (config.data?.googleSignIn) {
		return (
			<SessionStatusProvider appleSignIn={config.data.appleSignIn}>
				{children}
			</SessionStatusProvider>
		);
	}

	return (
		<AuthStatusContext
			value={{
				googleSignIn: false,
				appleSignIn: false,
				viewer: { status: "anonymous" },
			}}
		>
			{children}
		</AuthStatusContext>
	);
}
