import type { ReactNode } from "react";
import ScrollFadeArea from "@/components/custom/scroll-fade/scroll-fade-area";

interface ISheetScrollBodyProps {
	children: ReactNode;
}

/** The scrolling part of a bottom sheet, with fades at the ends that still have content behind them. Put it inside a `SheetContent` that does not scroll itself. */
export default function SheetScrollBody({ children }: ISheetScrollBodyProps) {
	return (
		<ScrollFadeArea
			wrapperClassName="flex-1"
			fadeClassName="from-background/90 h-8"
		>
			{children}
		</ScrollFadeArea>
	);
}
