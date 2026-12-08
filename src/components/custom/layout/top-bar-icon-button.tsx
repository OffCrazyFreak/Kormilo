import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ITopBarIconButtonProps = Omit<
	ComponentProps<typeof Button>,
	"variant" | "size"
>;

/** The round 44 px icon button of the session and exam top bars; colour the icon itself, since a ghost button recolours its text on hover. */
export default function TopBarIconButton({
	className,
	...props
}: ITopBarIconButtonProps) {
	return (
		<Button
			variant="ghost"
			size="icon"
			className={cn(
				"size-11 rounded-full focus-visible:ring-ring/60 dark:hover:bg-accent",
				className,
			)}
			{...props}
		/>
	);
}
