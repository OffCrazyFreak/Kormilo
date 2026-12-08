import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface IStatusBoxProps extends HTMLAttributes<HTMLElement> {
	/** The element to render, for a note that is a paragraph, a definition list or a fold. */
	as?: "div" | "p" | "dl" | "details";
}

/** The tinted box under a visual that says what the learner is looking at. */
export default function StatusBox({
	as: Tag = "div",
	className,
	...props
}: IStatusBoxProps) {
	return (
		<Tag className={cn("rounded-2xl bg-tint p-3", className)} {...props} />
	);
}
