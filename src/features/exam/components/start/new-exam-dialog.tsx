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
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent
				className="rounded-[0.9rem] p-5 sm:p-6"
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					onCloseFocus();
				}}
			>
				<AlertDialogHeader className="text-left">
					<AlertDialogTitle className="font-serif text-xl">
						Početi novi ispit?
					</AlertDialogTitle>
					<AlertDialogDescription className="text-[0.95rem] leading-relaxed">
						Imaš ispit u tijeku, odgovoreno je {answered} od {total}. Ako kreneš
						ispočetka, taj se ispit briše.
					</AlertDialogDescription>
				</AlertDialogHeader>

				<AlertDialogFooter className="mt-2">
					<AlertDialogCancel className="h-12 rounded-full text-[0.95rem] font-semibold">
						Zadrži stari ispit
					</AlertDialogCancel>
					<AlertDialogAction
						onClick={onConfirm}
						className="h-12 rounded-full text-[0.95rem] font-semibold"
					>
						Počni novi
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
