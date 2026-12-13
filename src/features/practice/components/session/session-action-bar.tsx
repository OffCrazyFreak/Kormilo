import type { ReactNode } from "react";
import { SIDEBAR_OFFSET_CLASS } from "@/components/custom/app-shell/sidebar/sidebar-offset";
import { cn } from "@/lib/utils";

interface ISessionActionBarProps {
	children: ReactNode;
}

/** The one spot for the main action, in thumb reach above the phone's home bar. */
export default function SessionActionBar({ children }: ISessionActionBarProps) {
	return (
		<div
			data-bottom-bar
			className={cn(
				"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background text-foreground pb-[env(safe-area-inset-bottom)]",
				SIDEBAR_OFFSET_CLASS,
			)}
		>
			<div className="mx-auto flex max-w-4xl flex-col gap-2 px-4 py-3 sm:flex-row">
				{children}
			</div>
		</div>
	);
}
