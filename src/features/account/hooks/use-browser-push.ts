import { useInstallPrompt } from "@/components/custom/pwa/use-install-prompt";
import { isNotificationBlocked } from "@/features/account/utils/push-subscription";
import type { IBrowserPush } from "@/features/account/utils/reminder-blocker";
import { isPushSupported } from "@/lib/pwa/push-support";

/** What this browser can do with push right now; read at render, so call it only after the page has hydrated. */
export default function useBrowserPush(): IBrowserPush {
	const { platform, canInstallFromBrowser } = useInstallPrompt();

	return {
		pushSupported: isPushSupported(),
		blocked: isNotificationBlocked(),
		// Push on iPhone needs the web app on the home screen, whatever the store offers.
		needsInstall: platform === "ios" && canInstallFromBrowser,
	};
}
