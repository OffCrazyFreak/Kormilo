import { MonitorSmartphone } from "lucide-react";
import { useTranslations } from "use-intl";
import installDevice from "@/components/custom/pwa/install-copy";
import InstallInstructionsSheet from "@/components/custom/pwa/install-instructions-sheet";
import { useInstallAction } from "@/components/custom/pwa/use-install-action";
import { Button } from "@/components/ui/button";

/** Plain copy covers the frame before client detection has run. */
export default function InstallPerk() {
	const {
		ready,
		platform,
		canPromoteInstall,
		listing,
		instructionsOpen,
		setInstructionsOpen,
		startInstall,
	} = useInstallAction();
	const t = useTranslations("pwa.perk");

	// Nothing to advertise to someone running the installed app, or inside a webview with nowhere to install it.
	if (ready && !canPromoteInstall) {
		return null;
	}

	const content = (
		<>
			<span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emphasis/10 text-emphasis md:size-16">
				<MonitorSmartphone aria-hidden="true" className="size-6 md:size-8" />
			</span>

			<span className="block min-w-0 flex-1 space-y-1">
				<span className="block font-semibold text-pretty">{t("title")}</span>
				<span className="block text-sm font-normal text-muted-foreground text-pretty">
					{listing ? t("store") : t(`text.${installDevice(platform)}`)}
				</span>
			</span>
		</>
	);

	if (!ready) {
		return <div className="flex items-center gap-4">{content}</div>;
	}

	return (
		<>
			<Button
				size="compact"
				type="button"
				variant="ghost"
				className="h-auto w-full justify-start gap-4 p-0 text-left whitespace-normal"
				onClick={startInstall}
			>
				{content}
			</Button>

			<InstallInstructionsSheet
				open={instructionsOpen}
				onOpenChange={setInstructionsOpen}
				platform={platform}
			/>
		</>
	);
}
