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

/** iOS's share sheet. */
export async function nativeShare(content: {
	title: string;
	text: string;
	url: string;
}): Promise<"shared" | "cancelled"> {
	const { Share } = await import("@capacitor/share");

	try {
		await Share.share(content);

		return "shared";
	} catch {
		// The plugin rejects a closed sheet ("Share canceled") the same way as a failure, and both leave nothing to retry.
		return "cancelled";
	}
}

/** Light status bar text on the dark theme and dark text on the light one. */
export async function matchStatusBar(theme: "light" | "dark"): Promise<void> {
	const { StatusBar, Style } = await import("@capacitor/status-bar");

	await StatusBar.setStyle({
		style: theme === "dark" ? Style.Dark : Style.Light,
	});
}
