import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

interface IIconLinkProps {
	to: "/preference" | "/postavke";
	icon: LucideIcon;
	/** The accessible name and the tooltip. */
	label: string;
	/** Where the tooltip opens: right of the sidebar rail, below the top bar. */
	tooltipSide?: "right" | "bottom";
}

/** A round 44 px icon link for the signed-out account slot in the sidebar and the phone top bar; the tooltip names it. */
export default function IconLink({
	to,
	icon: Icon,
	label,
	tooltipSide = "right",
}: IIconLinkProps) {
	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<Link
					to={to}
					aria-label={label}
					className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 bg-card text-emphasis hover:bg-accent focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-sidebar-ring/60 dark:border-white/20"
				>
					<Icon className="size-4" aria-hidden="true" />
				</Link>
			</TooltipTrigger>

			<TooltipContent side={tooltipSide}>{label}</TooltipContent>
		</Tooltip>
	);
}
