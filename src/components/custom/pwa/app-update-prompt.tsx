import { useEffect } from "react";
import { toast } from "sonner";
import { useWaitingUpdate } from "@/lib/pwa/service-worker-update";

// One id, so a waiting event and the startup check never stack two toasts.
const APP_UPDATE_TOAST_ID = "app-update";

/** Shows "new version" once a waiting worker exists; needs the Toaster of the app layout. */
export default function AppUpdatePrompt() {
	const applyUpdate = useWaitingUpdate();

	useEffect(() => {
		if (!applyUpdate) {
			return;
		}

		toast("Dostupna je nova verzija aplikacije eInstruktor.", {
			id: APP_UPDATE_TOAST_ID,
			duration: Number.POSITIVE_INFINITY,
			closeButton: true,
			action: { label: "Osvježi", onClick: () => void applyUpdate() },
		});
	}, [applyUpdate]);

	return null;
}
