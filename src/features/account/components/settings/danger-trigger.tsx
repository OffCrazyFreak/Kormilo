import { Trash2 } from "lucide-react";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

/** The outlined red button of the danger row; it opens the confirm dialog. */
export default function DangerTrigger({
	children,
	...props
}: ComponentProps<typeof Button>) {
	return (
		<Button
			type="button"
			variant="outline"
			className="h-11 rounded-full border-destructive/40 px-4 font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive dark:text-red-400 dark:hover:text-red-400"
			{...props}
		>
			<Trash2 className="size-4" aria-hidden="true" />
			{children}
		</Button>
	);
}
