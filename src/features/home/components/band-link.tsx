import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface IBandAction {
	label: string;
	link: LinkProps;
}

interface IBandLinkProps {
	link: LinkProps;
	/** `primary` is the one filled button of the band; `outline` is for an action that must not compete with it. */
	variant: "primary" | "outline";
	children: ReactNode;
}

/** A full-width button on the dark band; as wide as its text from the sm breakpoint. */
export default function BandLink({ link, variant, children }: IBandLinkProps) {
	return (
		<Link
			{...link}
			className={cn(
				"inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-2 text-center text-[1rem] font-semibold focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-white/70 sm:w-auto",
				variant === "primary"
					? "bg-[#00aef3] text-[#04122a] hover:bg-[#33c0f7] hover:text-[#04122a] dark:border dark:border-[#4cc2ff]/40 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 dark:hover:text-primary-foreground"
					: "border border-white/45 text-white hover:bg-white/10 hover:text-white",
			)}
		>
			{children}
			<ArrowRight className="size-4" aria-hidden="true" />
		</Link>
	);
}
