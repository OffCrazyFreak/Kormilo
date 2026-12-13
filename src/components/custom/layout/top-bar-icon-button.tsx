import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ITopBarIconButtonProps = Omit<
	ComponentProps<typeof Button>,
	"variant" | "size"
>;

/** The round icon button of the session and exam top bars, 32 px on a phone and 36 px from md like the header controls, with a 44 px tap area; colour the icon itself, since a ghost button recolours its text on hover. */
export default function TopBarIconButton({
	className,
	...props
}: ITopBarIconButtonProps) {
	return (
		<Button
			variant="ghost"
			size="icon"
			className={cn(
				"relative size-8 rounded-full before:absolute before:-inset-[7px] before:content-[''] focus-visible:ring-ring/60 md:size-9 md:before:-inset-[5px] dark:hover:bg-accent",
				className,
			)}
			{...props}
		/>
	);
}
