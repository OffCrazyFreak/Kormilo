import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface IStatusBoxProps extends HTMLAttributes<HTMLElement> {
	/** The element to render, for a note that is a paragraph, a definition list or a fold. */
	as?: "div" | "p" | "dl" | "details";
}

/** The tinted note under a visual that says what the learner is looking at: a tint without a border, one level inside the frame. */
export default function StatusBox({
	as: Tag = "div",
	className,
	...props
}: IStatusBoxProps) {
	return <Tag className={cn("rounded-xl bg-tint p-3", className)} {...props} />;
}
