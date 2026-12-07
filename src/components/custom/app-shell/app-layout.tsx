import { Outlet, useMatches } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import AppSidebar from "@/components/custom/app-shell/app-sidebar";
import AppTopBar from "@/components/custom/app-shell/app-top-bar";
import BottomNav from "@/components/custom/app-shell/bottom-nav";
import RouteProgress from "@/components/custom/layout/route-progress";
import AppUpdatePrompt from "@/components/custom/pwa/app-update-prompt";
import InstallBanner from "@/components/custom/pwa/install-banner";
import { SidebarProvider } from "@/components/ui/sidebar";
import ProgressProvider from "@/lib/progress/progress-provider";
import { cn } from "@/lib/utils";

interface IAppLayoutProps {
	/** Invisible workers that need the progress store, such as the account sync the route mounts. */
	background?: ReactNode;
}

/** A top bar and bottom tabs on phones, a collapsible left sidebar with logo, sections, category and account from lg; immersive routes such as the lesson reader bring their own bars. */
export default function AppLayout({ background }: IAppLayoutProps) {
	const immersive = useMatches({
		// A 404 inside a full-screen route keeps the app bars, so the learner can find the way back.
		select: (matches) =>
			matches.some(
				(match) => match.staticData.immersive && match.status !== "notFound",
			),
	});

	return (
		<ProgressProvider>
			<SidebarProvider className="bg-background text-foreground">
				<RouteProgress />
				<AppSidebar />

				<div className="min-w-0 flex-1">
					{!immersive && <AppTopBar />}

					<div
						className={cn(
							!immersive &&
								"pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-12",
						)}
					>
						<Outlet />
					</div>
				</div>

				{!immersive && <BottomNav />}
				{!immersive && <InstallBanner aboveTabBar />}
				<AppUpdatePrompt />

				<Toaster position="top-center" richColors theme="system" />
			</SidebarProvider>

			{background}
		</ProgressProvider>
	);
}
