import type { ReactNode } from "react";
import ScrollFadeArea from "@/components/custom/scroll-fade/scroll-fade-area";

interface ISheetScrollBodyProps {
	children: ReactNode;
}

/** The scrolling part of a bottom sheet, with fades at the ends that still have content behind them. It carries the padding the sheet used to have, so sticky footers and focus rings work as before: put it inside a `SheetContent` with `p-0` that does not scroll itself. */
export default function SheetScrollBody({ children }: ISheetScrollBodyProps) {
	return (
		<ScrollFadeArea
			className="px-5 pt-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
			wrapperClassName="flex-1"
			fadeClassName="from-background/90 h-8"
		>
			{children}
		</ScrollFadeArea>
	);
}
