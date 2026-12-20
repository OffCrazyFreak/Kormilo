import { Share2 } from "lucide-react";
import { type ComponentProps, useRef } from "react";
import { toast } from "sonner";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import shareOrCopy from "@/lib/share-or-copy";

interface IShareButtonProps
	extends Omit<
		ComponentProps<typeof Button>,
		"onClick" | "children" | "asChild"
	> {
	label: string;
	/** What is shared, for the analytics event only. */
	subject: "app" | "exam_result";
	title: string;
	text: string;
	url: string;
}

/** A button that shares through the system sheet, or copies and says so where there is none. */
export default function ShareButton({
	label,
	subject,
	title,
	text,
	url,
	...buttonProps
}: IShareButtonProps) {
	const t = useTranslations("common.share");
	const pending = useRef(false);

	async function handleShare() {
		// One tap, one share: a second tap while the sheet is open would copy and count twice.
		if (pending.current) return;

		pending.current = true;
		const outcome = await shareOrCopy({ title, text, url }).finally(() => {
			pending.current = false;
		});

		if (outcome === "copied") toast(t("copied"));
		if (outcome === "failed") toast.error(t("failed"));
		if (outcome === "shared" || outcome === "copied") {
			track("content_shared", {
				subject,
				method: outcome === "shared" ? "sheet" : "copy",
			});
		}
	}

	return (
		<Button type="button" {...buttonProps} onClick={handleShare}>
			<Share2 aria-hidden="true" className="size-4" />
			{label}
		</Button>
	);
}
