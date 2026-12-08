import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import installDevice from "@/components/custom/pwa/install-copy";
import InstallInstructionsSheet from "@/components/custom/pwa/install-instructions-sheet";
import { useInstallPrompt } from "@/components/custom/pwa/use-install-prompt";
import { Button } from "@/components/ui/button";
import {
	isInstallBannerSnoozed,
	snoozeInstallBanner,
} from "@/lib/pwa/install-banner-snooze";
import { cn } from "@/lib/utils";

interface IInstallBannerProps {
	/** Sits above the bottom tab bar, which owns the bottom strip below lg. */
	aboveTabBar?: boolean;
}

/** A dismissible floating banner; once closed it stays away for seven days. */
export default function InstallBanner({
	aboveTabBar = false,
}: IInstallBannerProps) {
	const { canShowInstallUI, canInstall, platform, promptInstall } =
		useInstallPrompt();
	const [dismissed, setDismissed] = useState(true);
	const [instructionsOpen, setInstructionsOpen] = useState(false);
	const t = useTranslations("pwa");

	useEffect(() => {
		// On the client because it compares against Date.now(); starts dismissed so it cannot flash.
		setDismissed(isInstallBannerSnoozed());
	}, []);

	function handleDismiss() {
		setDismissed(true);
		snoozeInstallBanner();
	}

	async function handleInstall() {
		if (canInstall) {
			await promptInstall();
			return;
		}

		setInstructionsOpen(true);
	}

	if (dismissed || !canShowInstallUI) {
		return null;
	}

	return (
		<>
			{/* Below the sheet it opens; data-bottom-bar makes the back to top button sit above it. */}
			<div
				data-bottom-bar
				data-slot="install-banner"
				className={cn(
					"fixed inset-x-0 z-[45] p-4 md:inset-x-auto md:right-4 md:max-w-sm",
					// The tab bar shows below lg, so the banner stays above it until then.
					aboveTabBar
						? "bottom-[calc(4rem+1px+env(safe-area-inset-bottom))] lg:bottom-0"
						: "bottom-[env(safe-area-inset-bottom)] md:bottom-0",
				)}
			>
				<div className="flex flex-col gap-3 rounded-xl border bg-card p-3 shadow-lg">
					<div className="flex items-center gap-3">
						<img
							src="/brand/icons/icon-192.png"
							alt="eInstruktor"
							width={48}
							height={48}
							className="size-12 shrink-0 rounded-lg"
						/>

						<p className="min-w-0 flex-1 text-sm leading-tight">
							{t(`pitch.${installDevice(platform)}`)}
						</p>

						<Button
							size="icon"
							variant="ghost"
							onClick={handleDismiss}
							aria-label={t("close")}
							className="-mt-1 -mr-1 size-11 shrink-0"
						>
							<X aria-hidden="true" />
						</Button>
					</div>

					<Button
						className="h-12 w-full rounded-full text-[0.95rem] font-semibold"
						onClick={handleInstall}
					>
						<Plus aria-hidden="true" className="size-4" />
						{t(`action.${installDevice(platform)}`)}
					</Button>
				</div>
			</div>

			<InstallInstructionsSheet
				open={instructionsOpen}
				onOpenChange={setInstructionsOpen}
				platform={platform}
			/>
		</>
	);
}
