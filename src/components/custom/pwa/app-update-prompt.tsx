import { RefreshCw } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { useWaitingUpdate } from "@/lib/pwa/service-worker-update";

// One id, so a waiting event and the startup check never stack two toasts.
const APP_UPDATE_TOAST_ID = "app-update";

/** Shows "new version" once a waiting worker exists; needs the Toaster of the app layout. */
export default function AppUpdatePrompt() {
	const applyUpdate = useWaitingUpdate();
	const t = useTranslations("pwa.update");

	useEffect(() => {
		if (!applyUpdate) {
			return;
		}

		toast(t("message"), {
			id: APP_UPDATE_TOAST_ID,
			icon: <RefreshCw size={22} aria-hidden />,
			classNames: { icon: "[&:not(.force-light_*)]:hidden!" },
			// The top right list sits below the header, and shares it with the language suggestion.
			position: "top-right",
			duration: Number.POSITIVE_INFINITY,
			closeButton: true,
			action: { label: t("action"), onClick: () => void applyUpdate() },
		});
	}, [applyUpdate, t]);

	return null;
}
