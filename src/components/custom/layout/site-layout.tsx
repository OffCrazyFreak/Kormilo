import { Outlet } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import useAppSearch from "@/components/custom/app-shell/header/use-app-search";
import Footer from "@/components/custom/layout/footer";
import Header from "@/components/custom/layout/header/header";
import LanguageSuggestion from "@/components/custom/layout/language/language-suggestion";
import RouteProgress from "@/components/custom/layout/route-progress";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import AppUpdatePrompt from "@/components/custom/pwa/app-update-prompt";
import InstallBanner from "@/components/custom/pwa/install-banner";
import IosOutdatedPrompt from "@/components/custom/pwa/ios-outdated-prompt";
import SearchUnavailable from "@/components/custom/search/search-unavailable";
import { Toaster } from "@/components/ui/sonner";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { cn } from "@/lib/utils";

// Its own chunk, fetched when the search is first opened; when it cannot load (no signal, an old tab after a release) the toast replaces it instead of the error page.
const SiteSearchHost = lazy(() =>
	import("@/components/custom/layout/header/site-search-host").catch(() => ({
		default: SearchUnavailable,
	})),
);

export default function SiteLayout() {
	const isLanding = useIsLanding();
	const search = useAppSearch();

	// The landing is a scroll-driven day-to-night scene with its own palette, so it ignores the dark theme.
	return (
		<div
			className={cn(
				isLanding && "force-light",
				// The language suggestion would cover the search field; hidden instead of dismissed, it comes back after.
				search.isOpen &&
					"[&_[data-sonner-toaster][data-x-position=right][data-y-position=top]]:invisible",
				// The open dialog turns off taps on the whole page, toasts included.
				search.isOpen && "[&_[data-sonner-toaster]]:pointer-events-auto",
			)}
		>
			<RouteProgress />
			<Header onSearch={search.openSearch} />
			<Outlet />
			<Footer />
			<InstallBanner />
			<AppUpdatePrompt />
			{search.isOpen && (
				<Suspense fallback={null}>
					<SiteSearchHost
						onOpenChange={search.setIsOpen}
						isLanding={isLanding}
					/>
				</Suspense>
			)}
			<Toaster position={search.isOpen ? "bottom-center" : "top-center"} />
			{IS_IOS_APP && <IosOutdatedPrompt />}
			<LanguageSuggestion />
		</div>
	);
}
