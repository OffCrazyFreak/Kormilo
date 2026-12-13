import { useRouter } from "@tanstack/react-router";

/** Handlers for the account menu trigger: Preference starts loading (its reminder settings included) before the learner picks it. */
export default function usePreloadPreference() {
	const router = useRouter();

	function preload() {
		void router.preloadRoute({ to: "/preference" });
	}

	return {
		onPointerEnter: preload,
		onFocus: preload,
		onTouchStart: preload,
	};
}
