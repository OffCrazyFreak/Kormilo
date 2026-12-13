import { useSyncExternalStore } from "react";
import { isSigningOut, subscribeSigningOut } from "@/lib/auth/sign-out-state";

/** True from the tap on Odjava until the sign-out has finished; the learner is signed out on screen while the session itself ends a moment later. */
export default function useSigningOut(): boolean {
	return useSyncExternalStore(subscribeSigningOut, isSigningOut, () => false);
}
