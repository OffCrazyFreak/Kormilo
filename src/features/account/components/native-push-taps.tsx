import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { onNativePushTap } from "@/lib/native/native-push";

/** A tapped reminder in the iPhone app opens the page it names, as the service worker does on the website. */
export default function NativePushTaps() {
	const router = useRouter();

	useEffect(() => {
		if (!IS_IOS_APP) {
			return;
		}

		let stop: (() => void) | undefined;
		let unmounted = false;

		void onNativePushTap((path) => router.history.push(path))
			.then((remove) => {
				if (unmounted) {
					remove();
				} else {
					stop = remove;
				}
			})
			.catch(() => undefined);

		return () => {
			unmounted = true;
			stop?.();
		};
	}, [router]);

	return null;
}
