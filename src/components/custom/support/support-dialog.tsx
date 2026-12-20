import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { useTranslations } from "use-intl";
import CelebrationBurst from "@/components/custom/celebration/celebration-burst";
import { SUPPORT_URL } from "@/components/custom/support/support-rules";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";

interface ISupportDialogProps {
	occasion: "weekly" | "passed";
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export default function SupportDialog({
	occasion,
	open,
	onOpenChange,
}: ISupportDialogProps) {
	const t = useTranslations("common");
	const previousFocus = useRef<HTMLElement | null>(null);

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				className="max-h-[calc(100dvh-2rem)] w-[390px] gap-0 overflow-y-auto rounded-[19px] border-0 bg-card p-0 text-center sm:max-w-[390px] [&>button]:bg-card [&>button]:opacity-100"
				onOpenAutoFocus={(event) => {
					event.preventDefault();
					previousFocus.current =
						document.activeElement instanceof HTMLElement
							? document.activeElement
							: null;
					(event.currentTarget as HTMLElement).focus();
				}}
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					previousFocus.current?.focus({ preventScroll: true });
				}}
			>
				<div
					aria-hidden="true"
					className="relative h-[124px] bg-muted bg-[url('/riva/marina-mobile.webp')] bg-cover bg-position-[center_43%]"
				>
					{occasion === "passed" && <CelebrationBurst reach={40} />}
				</div>
				<div className="px-[22px] pt-5 pb-4">
					<DialogTitle className="pr-0 text-[23px] leading-tight font-bold tracking-tight">
						{t(`support.${occasion}.title`)}
					</DialogTitle>
					<DialogDescription className="mx-auto mt-2 mb-4 max-w-[315px] text-[15px] leading-normal">
						{t(`support.${occasion}.body`, { amount: 3 })}
					</DialogDescription>
					<Button
						asChild
						className="m-0 min-h-11 w-full rounded-lg whitespace-normal"
					>
						<a
							href={SUPPORT_URL}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => onOpenChange(false)}
						>
							{t("support.tip")}
							<ArrowUpRight aria-hidden="true" />
						</a>
					</Button>
					<Button
						variant="ghost"
						className="m-0 min-h-11 w-full rounded-lg"
						onClick={() => onOpenChange(false)}
					>
						{occasion === "weekly" ? t("support.later") : t("close")}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
