import { CircleAlert, Plus } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import installDevice from "@/components/custom/pwa/install-copy";
import InstallInstructionsSheet from "@/components/custom/pwa/install-instructions-sheet";
import { useInstallPrompt } from "@/components/custom/pwa/use-install-prompt";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IInstallCardProps {
	/** Always shown once ready, rather than only when the prompt is available. */
	permanent?: boolean;
}

/** No unsupported state, because macOS Safari and Firefox on Android install through their menus. */
export default function InstallCard({ permanent = false }: IInstallCardProps) {
	const {
		canShowInstallUI,
		canPromoteInstall,
		showUnsupportedNotice,
		canInstall,
		platform,
		promptInstall,
	} = useInstallPrompt();
	const [instructionsOpen, setInstructionsOpen] = useState(false);
	const t = useTranslations("pwa");

	// The landing page promises installation, so it owes an explanation where it is not possible.
	if (permanent && showUnsupportedNotice) {
		return (
			<div className="flex items-start gap-3 rounded-xl border bg-card p-4 text-card-foreground">
				<CircleAlert
					aria-hidden="true"
					className="mt-1 size-5 shrink-0 text-primary"
				/>
				<div className="space-y-1">
					<p className="font-semibold">{t("unsupported.title")}</p>
					<p className="text-sm text-muted-foreground">
						{t("unsupported.text")}
					</p>
				</div>
			</div>
		);
	}

	const shouldShow = permanent ? canPromoteInstall : canShowInstallUI;

	if (!shouldShow) {
		return null;
	}

	async function handleInstall() {
		if (canInstall) {
			await promptInstall();
			return;
		}

		setInstructionsOpen(true);
	}

	return (
		<>
			<div
				className={cn(
					"flex flex-col gap-3 border bg-card p-3 text-card-foreground",
					permanent ? "rounded-xl shadow-lg" : "rounded-lg",
				)}
			>
				<div className="flex items-center gap-3">
					<img
						src="/brand/icons/icon-192.png"
						alt="eInstruktor"
						width={permanent ? 48 : 40}
						height={permanent ? 48 : 40}
						className={cn(
							"shrink-0 rounded-lg",
							permanent ? "size-12" : "size-10",
						)}
					/>

					<p
						className={cn(
							"min-w-0 flex-1 text-sm leading-tight",
							!permanent && "text-muted-foreground",
						)}
					>
						{t(`pitch.${installDevice(platform)}`)}
					</p>
				</div>

				<Button
					className="h-12 w-full rounded-full text-[0.95rem] font-semibold"
					onClick={handleInstall}
				>
					<Plus aria-hidden="true" className="size-4" />
					{t(`action.${installDevice(platform)}`)}
				</Button>
			</div>

			<InstallInstructionsSheet
				open={instructionsOpen}
				onOpenChange={setInstructionsOpen}
				platform={platform}
			/>
		</>
	);
}
