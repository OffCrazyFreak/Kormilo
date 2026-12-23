import { RefreshCw } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import useIosAppUpdate from "@/lib/native/use-ios-app-update";

// One id, so moving between layouts never stacks two toasts.
const IOS_OUTDATED_TOAST_ID = "ios-app-outdated";

/** Asks for an App Store update when the server no longer works with this version. Lessons live on the phone, so learning goes on. Place it after the Toaster, which drops a toast sent before it listens. */
export default function IosOutdatedPrompt() {
	const { outdated, storeUrl } = useIosAppUpdate();
	const t = useTranslations("pwa.iosOutdated");

	useEffect(() => {
		// Clearing a toast right before showing it can swallow the new one, so nothing happens until there is an answer.
		if (outdated === null) return;

		if (!outdated) {
			toast.dismiss(IOS_OUTDATED_TOAST_ID);

			return;
		}

		toast(t("message"), {
			id: IOS_OUTDATED_TOAST_ID,
			icon: <RefreshCw size={22} aria-hidden />,
			classNames: { icon: "[&:not(.force-light_*)]:hidden!" },
			position: "top-right",
			duration: Number.POSITIVE_INFINITY,
			closeButton: true,
			action: storeUrl && {
				label: t("action"),
				onClick: () => window.open(storeUrl, "_blank"),
			},
		});
	}, [outdated, storeUrl, t]);

	return null;
}
