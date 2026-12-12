import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface IStatusBoxProps extends HTMLAttributes<HTMLElement> {
	/** The element to render, for a note that is a paragraph, a definition list or a fold. */
	as?: "div" | "p" | "dl" | "details";
}

/** The note under a visual that says what the learner is looking at: plain text under a hairline, because the frame is already the container. */
export default function StatusBox({
	as: Tag = "div",
	className,
	...props
}: IStatusBoxProps) {
	return (
		<Tag className={cn("border-t border-ink/12 pt-3", className)} {...props} />
	);
}
