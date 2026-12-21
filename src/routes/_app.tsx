import { createFileRoute } from "@tanstack/react-router";
import AppLayout from "@/components/custom/app-shell/app-layout";
import AppNotFoundPage from "@/components/custom/app-shell/app-not-found-page";
import NativePushTaps from "@/features/account/components/native-push-taps";
import ProgressSync from "@/features/account/components/progress-sync";
import PushRenewal from "@/features/account/components/push-renewal";
import BadgeAwarder from "@/features/progress/components/badge-awarder";
import { CourseProvider } from "@/lib/content/course-context";
import { loadCourse, loadedCourse } from "@/lib/content/load-course";

export const Route = createFileRoute("/_app")({
	// Every app screen reads the course, so it loads once here; the browser also loads it before it hydrates (see client.tsx).
	loader: ({ context }) => loadCourse(context.getLocale()).then(() => null),
	notFoundComponent: AppNotFoundPage,
	component: AppRoute,
});

function AppRoute() {
	const { getLocale } = Route.useRouteContext();

	return (
		<CourseProvider course={loadedCourse(getLocale())}>
			<AppLayout
				background={
					<>
						<ProgressSync />
						<PushRenewal />
						<NativePushTaps />
						<BadgeAwarder />
					</>
				}
			/>
		</CourseProvider>
	);
}
