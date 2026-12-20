import { useState } from "react";
import { useTranslations } from "use-intl";
import InstallChoiceSheet from "@/components/custom/pwa/install-choice-sheet";
import InstallInstructionsSheet from "@/components/custom/pwa/install-instructions-sheet";
import { useInstallAction } from "@/components/custom/pwa/use-install-action";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { Button } from "@/components/ui/button";

/** Offers installing only where there is a way to, and never inside an installed app; with a store listing it lets the learner choose. */
export default function InstallRow() {
	const {
		canPromoteInstall,
		canInstallFromBrowser,
		canInstall,
		platform,
		listing,
		instructionsOpen,
		setInstructionsOpen,
		installFromBrowser,
		openStore,
	} = useInstallAction();
	const [choiceOpen, setChoiceOpen] = useState(false);
	const t = useTranslations("settings.app.install");

	if (!canPromoteInstall) {
		return null;
	}

	async function handleInstall() {
		// A webview has no browser route, so the store is the only choice there.
		if (listing && !canInstallFromBrowser) {
			openStore();

			return;
		}

		if (listing) {
			setChoiceOpen(true);

			return;
		}

		await installFromBrowser();
	}

	async function handleBrowser() {
		setChoiceOpen(false);
		await installFromBrowser();
	}

	return (
		<>
			<SettingRow title={t("title")} description={t("description")}>
				<Button type="button" variant="outline" onClick={handleInstall}>
					{canInstall || listing ? t("now") : t("how")}
				</Button>
			</SettingRow>

			{listing && (
				<InstallChoiceSheet
					open={choiceOpen}
					onOpenChange={setChoiceOpen}
					platform={platform}
					store={listing.store}
					onStore={openStore}
					onBrowser={handleBrowser}
				/>
			)}

			<InstallInstructionsSheet
				open={instructionsOpen}
				onOpenChange={setInstructionsOpen}
				platform={platform}
			/>
		</>
	);
}
