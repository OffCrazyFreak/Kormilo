import { useSyncExternalStore } from "react";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import isInAndroidApp from "@/lib/pwa/android-app";

type MessageTree = Record<string, unknown>;

function isTree(value: unknown): value is MessageTree {
	return typeof value === "object" && value !== null;
}

function overlay(base: MessageTree, changes: MessageTree): MessageTree {
	const merged = { ...base };

	for (const [key, change] of Object.entries(changes)) {
		const original = base[key];

		merged[key] =
			isTree(original) && isTree(change) ? overlay(original, change) : change;
	}

	return merged;
}

// Being in an app never changes while the page is open.
function subscribe() {
	return () => {};
}

/** Inside the store apps, the texts of `inApp.json` replace the website's own, which speak of a browser. */
export default function useAppWording(messages: MessageTree): MessageTree {
	// The server cannot tell the Android app from a browser, so that app gets its wording right after hydration.
	const inApp = useSyncExternalStore(
		subscribe,
		() => IS_IOS_APP || isInAndroidApp(),
		() => IS_IOS_APP,
	);

	return inApp && isTree(messages.inApp)
		? overlay(messages, messages.inApp)
		: messages;
}
