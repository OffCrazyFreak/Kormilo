import { useTranslations } from "use-intl";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ISubmitDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	answered: number;
	total: number;
	flagged: number;
	onConfirm: () => void;
}

function openItems(
	unanswered: number,
	flagged: number,
	t: ReturnType<typeof useTranslations<"exam.runner.submitDialog">>,
): string {
	if (unanswered > 0 && flagged > 0) {
		return t("unansweredAndFlagged", { unanswered, flagged });
	}

	if (unanswered > 0) {
		return t("unanswered", { unanswered });
	}

	return flagged > 0 ? t("flagged", { flagged }) : t("final");
}

// An in-page dialog, because native confirm() is unreliable inside embedded browsers.
export default function SubmitDialog({
	open,
	onOpenChange,
	answered,
	total,
	flagged,
	onConfirm,
}: ISubmitDialogProps) {
	const t = useTranslations("exam.runner.submitDialog");

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent className="rounded-[0.9rem] p-4">
				<AlertDialogHeader className="text-left">
					<AlertDialogTitle className="font-serif text-xl">
						{t("title")}
					</AlertDialogTitle>
					<AlertDialogDescription className="text-[0.95rem] leading-relaxed">
						{t("answered", { answered, total })}{" "}
						{openItems(total - answered, flagged, t)}
					</AlertDialogDescription>
				</AlertDialogHeader>

				<AlertDialogFooter className="mt-2">
					<AlertDialogCancel className="h-12 rounded-full text-[0.95rem] font-semibold">
						{t("cancel")}
					</AlertDialogCancel>
					<AlertDialogAction
						onClick={onConfirm}
						className="h-12 rounded-full text-[0.95rem] font-semibold"
					>
						{t("confirm")}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
