import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import type { IAppNavLink } from "@/components/custom/app-shell/navigation/app-nav-links";
import { Badge } from "@/components/ui/badge";
import { SidebarMenuSubButton } from "@/components/ui/sidebar";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";

// The global link colour would otherwise tint every row blue.
const LINK_COLOR =
	"text-sidebar-foreground hover:text-sidebar-accent-foreground";

interface ISidebarSubLinkProps {
	link: IAppNavLink["link"];
	label: string;
	badge: string | null | undefined;
	isActive: boolean;
}

/** A subpage row. A label that does not fit is cut with an ellipsis and shown in full in a tooltip. */
export default function SidebarSubLink({
	link,
	label,
	badge,
	isActive,
}: ISidebarSubLinkProps) {
	const labelRef = useRef<HTMLSpanElement>(null);
	const [open, setOpen] = useState(false);

	function handleOpenChange(next: boolean) {
		const label = labelRef.current;
		const isCut = label ? label.scrollWidth > label.clientWidth : false;

		setOpen(next && isCut);
	}

	return (
		<Tooltip open={open} onOpenChange={handleOpenChange}>
			<TooltipTrigger asChild>
				<SidebarMenuSubButton asChild isActive={isActive}>
					<Link {...link} className={LINK_COLOR}>
						<span ref={labelRef} className="min-w-0 flex-1 truncate">
							{label}
						</span>
						{badge && (
							<Badge
								variant="secondary"
								className="shrink-0 px-1.5 tabular-nums"
							>
								{badge}
							</Badge>
						)}
					</Link>
				</SidebarMenuSubButton>
			</TooltipTrigger>

			<TooltipContent side="right" align="center">
				{label}
			</TooltipContent>
		</Tooltip>
	);
}
