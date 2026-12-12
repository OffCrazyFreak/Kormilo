import { useInstallPrompt } from "@/components/custom/pwa/use-install-prompt";
import {
	isNotificationBlocked,
	isPushSupported,
} from "@/features/account/utils/push-subscription";
import type { IBrowserPush } from "@/features/account/utils/reminder-blocker";

/** What this browser can do with push right now; read at render, so call it only after the page has hydrated. */
export default function useBrowserPush(): IBrowserPush {
	const { platform, canShowInstallUI } = useInstallPrompt();

	return {
		pushSupported: isPushSupported(),
		blocked: isNotificationBlocked(),
		needsInstall: platform === "ios" && canShowInstallUI,
	};
}
