import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface ISidebarIconLinkProps {
	to: "/preference" | "/postavke";
	icon: LucideIcon;
	/** The accessible name and the tooltip. */
	label: string;
}

/** A round 44 px link for the signed-out account slot; the tooltip names it on the collapsed rail. */
export default function SidebarIconLink({
	to,
	icon: Icon,
	label,
}: ISidebarIconLinkProps) {
	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<Link
					to={to}
					aria-label={label}
					className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 bg-card text-primary hover:bg-accent focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-sidebar-ring/60 dark:border-white/20"
				>
					<Icon className="size-4" aria-hidden="true" />
				</Link>
			</TooltipTrigger>

			<TooltipContent side="right">{label}</TooltipContent>
		</Tooltip>
	);
}
