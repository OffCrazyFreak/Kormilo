import copyToClipboard from "@/lib/copy-to-clipboard";

interface IShareContent {
	title: string;
	text: string;
	url: string;
}

type ShareOutcome = "shared" | "copied" | "cancelled" | "failed";

// Closing the sheet rejects with AbortError, which is a choice, so it is not retried as a copy.
async function shareNatively(
	content: IShareContent,
): Promise<ShareOutcome | null> {
	if (typeof navigator.share !== "function") return null;
	if (navigator.canShare?.(content) === false) return null;

	try {
		await navigator.share(content);

		return "shared";
	} catch (error) {
		const aborted =
			error instanceof DOMException && error.name === "AbortError";

		return aborted ? "cancelled" : null;
	}
}

/** Opens the system share sheet where there is one (phones, the Play app), else copies the text and link. */
export default async function shareOrCopy(
	content: IShareContent,
): Promise<ShareOutcome> {
	const native = await shareNatively(content);
	if (native) return native;

	const copied = await copyToClipboard(`${content.text} ${content.url}`);

	return copied ? "copied" : "failed";
}
