import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const WIDTH = {
	wide: "max-w-5xl pt-6 lg:pt-10",
	reading: "max-w-4xl pt-6 lg:pt-10",
	narrow: "flex max-w-xl flex-col items-start pt-10",
} as const;

interface IPageShellProps {
	/** `wide` for overview pages, `reading` for lessons and sessions, `narrow` for a short message state. */
	width?: keyof typeof WIDTH;
	/** For a page that clears a fixed bar at the bottom: replaces the default bottom padding. */
	className?: string;
	children: ReactNode;
}

/** The `main` of every page inside the app shell: one width per kind of page and one padding around it. */
export default function PageShell({
	width = "wide",
	className,
	children,
}: IPageShellProps) {
	return (
		<main className={cn("mx-auto px-4 pb-8 sm:px-6", WIDTH[width], className)}>
			{children}
		</main>
	);
}
