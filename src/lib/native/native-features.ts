// The plugins load only inside the iPhone app; the website never downloads them.

/** A light tap for a right answer and the system's error buzz for a wrong one. */
export async function nativeAnswerHaptic(correct: boolean): Promise<void> {
	const { Haptics, ImpactStyle, NotificationType } = await import(
		"@capacitor/haptics"
	);

	await (correct
		? Haptics.impact({ style: ImpactStyle.Light })
		: Haptics.notification({ type: NotificationType.Error }));
}

const SHARE_CLOSED_MESSAGES = [
	"Share canceled", // The plugin's own error text, never shown. i18n-ignore
	"Can't share while sharing is in progress", // i18n-ignore
];

/** iOS's share sheet; null when it failed, so the caller can copy instead. */
export async function nativeShare(content: {
	title: string;
	text: string;
	url: string;
}): Promise<"shared" | "cancelled" | null> {
	const { Share } = await import("@capacitor/share");

	try {
		await Share.share(content);

		return "shared";
	} catch (error) {
		// A closed sheet, or one still open from an earlier tap, is no reason to copy instead; the plugin tells them apart only by message.
		const message = error instanceof Error ? error.message : "";

		return SHARE_CLOSED_MESSAGES.includes(message) ? "cancelled" : null;
	}
}

/** Light status bar text on the dark theme and dark text on the light one. */
export async function matchStatusBar(theme: "light" | "dark"): Promise<void> {
	const { StatusBar, Style } = await import("@capacitor/status-bar");

	await StatusBar.setStyle({
		style: theme === "dark" ? Style.Dark : Style.Light,
	});
}
