import { useState } from "react";
import { useTranslations } from "use-intl";
import InstallInstructionsSheet from "@/components/custom/pwa/install-instructions-sheet";
import { useInstallPrompt } from "@/components/custom/pwa/use-install-prompt";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { Button } from "@/components/ui/button";

/** Offers installing only where the browser has a way to, and never inside an installed app. */
export default function InstallRow() {
	const { canPromoteInstall, canInstall, platform, promptInstall } =
		useInstallPrompt();
	const [instructionsOpen, setInstructionsOpen] = useState(false);
	const t = useTranslations("settings.notifications.install");

	if (!canPromoteInstall) {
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
			<SettingRow title={t("title")} description={t("description")}>
				<Button
					type="button"
					variant="outline"
					onClick={handleInstall}
					className="h-11 rounded-full px-4 font-semibold"
				>
					{canInstall ? t("now") : t("how")}
				</Button>
			</SettingRow>

			<InstallInstructionsSheet
				open={instructionsOpen}
				onOpenChange={setInstructionsOpen}
				platform={platform}
			/>
		</>
	);
}
