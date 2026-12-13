import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
	HEADER_CIRCLE,
	HEADER_ICON,
} from "@/components/custom/app-shell/header/header-control";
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
				<Link to={to} aria-label={label} className={HEADER_CIRCLE}>
					<Icon className={HEADER_ICON} aria-hidden="true" />
				</Link>
			</TooltipTrigger>

			<TooltipContent side={tooltipSide}>{label}</TooltipContent>
		</Tooltip>
	);
}
