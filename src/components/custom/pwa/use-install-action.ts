import { useState } from "react";
import { useTranslations } from "use-intl";
import installDevice from "@/components/custom/pwa/install-copy";
import { useInstallPrompt } from "@/components/custom/pwa/use-install-prompt";
import { track } from "@/lib/analytics/track";

/** One install button's behaviour: the store where the device has a public listing, else the browser's prompt or the manual steps. */
export function useInstallAction() {
	const install = useInstallPrompt();
	const { canInstall, listing, platform, promptInstall } = install;
	const [instructionsOpen, setInstructionsOpen] = useState(false);
	const t = useTranslations("pwa");
	const device = installDevice(platform);
	// The banner and the card say the same thing, so the wording follows the route here.
	const pitch = listing ? t("store.pitch") : t(`pitch.${device}`);
	const actionLabel = listing
		? t(`store.action.${listing.store}`)
		: t(`action.${device}`);

	async function installFromBrowser() {
		if (canInstall) {
			await promptInstall();

			return;
		}

		setInstructionsOpen(true);
	}

	function openStore() {
		if (!listing) return;

		track("install_store_opened", { store: listing.store });
		window.location.assign(listing.url);
	}

	async function startInstall() {
		if (listing) {
			openStore();

			return;
		}

		await installFromBrowser();
	}

	return {
		...install,
		pitch,
		actionLabel,
		instructionsOpen,
		setInstructionsOpen,
		installFromBrowser,
		openStore,
		startInstall,
	};
}
