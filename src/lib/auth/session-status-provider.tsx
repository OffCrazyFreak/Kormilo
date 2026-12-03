import type { ReactNode } from "react";
import { authClient } from "@/lib/auth/auth-client";
import {
	AuthStatusContext,
	type ViewerState,
} from "@/lib/auth/auth-status-context";

interface ISessionStatusProviderProps {
	children: ReactNode;
}

function useViewerState(): ViewerState {
	const session = authClient.useSession();

	if (session.isPending) {
		return { status: "loading" };
	}

	const user = session.data?.user;

	return user
		? {
				status: "signed-in",
				user: {
					id: user.id,
					name: user.name,
					email: user.email,
					image: user.image ?? null,
				},
			}
		: { status: "anonymous" };
}

/** Provides the viewer from the better-auth session; mounted only while sign-in is on, because the session hook calls /api/auth. */
export default function SessionStatusProvider({
	children,
}: ISessionStatusProviderProps) {
	const viewer = useViewerState();

	return (
		<AuthStatusContext value={{ googleSignIn: true, viewer }}>
			{children}
		</AuthStatusContext>
	);
}
