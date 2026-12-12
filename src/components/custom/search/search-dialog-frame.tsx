import type { ReactNode } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface ISearchDialogFrameProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	children: ReactNode;
}

/** The box of the search dialog, shared by the loaded dialog and the placeholder shown while its code downloads, so the two look alike. */
export default function SearchDialogFrame({
	open,
	onOpenChange,
	children,
}: ISearchDialogFrameProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				className="top-3 translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 sm:top-[12vh] sm:max-w-xl"
			>
				{children}
			</DialogContent>
		</Dialog>
	);
}
