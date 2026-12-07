import { Outlet, useRouterState } from "@tanstack/react-router";
import { Toaster } from "sonner";
import Footer from "@/components/custom/layout/footer";
import Header from "@/components/custom/layout/header";
import RouteProgress from "@/components/custom/layout/route-progress";
import AppUpdatePrompt from "@/components/custom/pwa/app-update-prompt";
import InstallBanner from "@/components/custom/pwa/install-banner";

export default function SiteLayout() {
	const isLanding = useRouterState({
		select: (s) => s.location.pathname === "/",
	});

	// The landing is a scroll-driven day-to-night scene with its own palette, so it ignores the dark theme.
	return (
		<div className={isLanding ? "force-light" : undefined}>
			<RouteProgress />
			<Header />
			<Outlet />
			<Footer />
			<InstallBanner />
			<AppUpdatePrompt />
			<Toaster position="top-center" richColors theme="system" />
		</div>
	);
}
