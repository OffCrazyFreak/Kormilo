import { registerSW } from "virtual:pwa-register";
import { useEffect } from "react";
import { setUpdateReady } from "@/lib/pwa/service-worker-update";

/** Production only: the worker fights the dev server's hot reload. Registers it, and asks it for updates whenever the tab comes back, because client navigations never fetch a document. */
export default function ServiceWorkerRegistration() {
	useEffect(() => {
		if (!import.meta.env.PROD || !("serviceWorker" in navigator)) {
			return;
		}

		let registration: ServiceWorkerRegistration | undefined;

		// Never reloads by itself, because the waiting worker keeps the old chunks open tabs still ask for.
		const updateServiceWorker = registerSW({
			immediate: true,
			onNeedRefresh() {
				setUpdateReady(() => updateServiceWorker(true));
			},
			onRegisteredSW(_url, registered) {
				registration = registered;
			},
		});

		function checkForUpdate() {
			if (document.visibilityState === "visible") {
				registration?.update().catch(() => {
					// Offline or the script failed to fetch; the next check retries.
				});
			}
		}

		document.addEventListener("visibilitychange", checkForUpdate);

		return () =>
			document.removeEventListener("visibilitychange", checkForUpdate);
	}, []);

	return null;
}
