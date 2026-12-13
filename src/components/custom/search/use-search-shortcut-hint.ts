import { useSyncExternalStore } from "react";
import { useTranslations } from "use-intl";

function subscribe() {
	return () => undefined;
}

/** The search shortcut as the learner's keyboard writes it: ⌘K on a Mac, Ctrl K elsewhere. */
export default function useSearchShortcutHint(): string {
	const t = useTranslations("search");
	const isMac = useSyncExternalStore(
		subscribe,
		() => /Mac/.test(navigator.userAgent),
		() => false,
	);

	return isMac ? "⌘K" : t("shortcut");
}
