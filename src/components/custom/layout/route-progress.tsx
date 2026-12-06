import { useRouterState } from "@tanstack/react-router";

/** A thin bar at the top while a page loads. The animation starts after 150 ms, so quick loads never show it. */
export default function RouteProgress() {
	const loading = useRouterState({ select: (state) => state.isLoading });

	if (!loading) {
		return null;
	}

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
		>
			<div className="motion-route-bar h-full w-full bg-[#00aef3]" />
		</div>
	);
}
