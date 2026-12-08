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

interface INewExamDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	answered: number;
	total: number;
	onConfirm: () => void;
	/** Where focus goes when the dialog closes; it has no trigger of its own to return to. */
	onCloseFocus: () => void;
}

// An in-page dialog, because native confirm() is unreliable inside embedded browsers.
export default function NewExamDialog({
	open,
	onOpenChange,
	answered,
	total,
	onConfirm,
	onCloseFocus,
}: INewExamDialogProps) {
	const t = useTranslations("exam.start.newExamDialog");

	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent
				className="rounded-[0.9rem] p-4"
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					onCloseFocus();
				}}
			>
				<AlertDialogHeader className="text-left">
					<AlertDialogTitle className="font-serif text-xl">
						{t("title")}
					</AlertDialogTitle>
					<AlertDialogDescription className="text-[0.95rem] leading-relaxed">
						{t("description", { answered, total })}
					</AlertDialogDescription>
				</AlertDialogHeader>

				<AlertDialogFooter className="mt-2">
					<AlertDialogCancel className="h-12 rounded-full text-[0.95rem] font-semibold">
						{t("keep")}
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
