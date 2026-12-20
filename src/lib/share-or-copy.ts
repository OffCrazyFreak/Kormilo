import copyToClipboard from "@/lib/copy-to-clipboard";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { nativeShare } from "@/lib/native/native-features";

interface IShareContent {
	title: string;
	text: string;
	url: string;
}

type ShareOutcome = "shared" | "copied" | "cancelled" | "failed";

async function shareFromBrowser(
	content: IShareContent,
): Promise<ShareOutcome | null> {
	if (typeof navigator.share !== "function") return null;
	if (navigator.canShare?.(content) === false) return null;

	try {
		await navigator.share(content);

		return "shared";
	} catch (error) {
		// A closed sheet, or one still open from an earlier tap, is no reason to copy instead.
		const name = error instanceof DOMException ? error.name : "";

		return name === "AbortError" || name === "InvalidStateError"
			? "cancelled"
			: null;
	}
}

/** Opens the system share sheet where there is one (phones, the Play and iPhone apps), else copies the text and link. */
export default async function shareOrCopy(
	content: IShareContent,
): Promise<ShareOutcome> {
	const native = IS_IOS_APP
		? await nativeShare(content)
		: await shareFromBrowser(content);
	if (native) return native;

	const copied = await copyToClipboard(`${content.text} ${content.url}`);

	return copied ? "copied" : "failed";
}
