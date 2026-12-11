import LanguageMenuItems from "@/components/custom/layout/language-menu-items";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import { DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface ILanguageMenuContentProps {
	/** Where the menu opens from its trigger; the sidebar opens it to the side. */
	side?: "bottom" | "right";
}

/** The language menu, shared by the header icon and the sidebar row. */
export default function LanguageMenuContent({
	side = "bottom",
}: ILanguageMenuContentProps) {
	const isLanding = useIsLanding();

	return (
		<DropdownMenuContent
			side={side}
			align="end"
			// The menu is drawn outside the landing's light wrapper, so it needs the class itself.
			className={cn("min-w-44 rounded-2xl p-1.5", isLanding && "force-light")}
		>
			<LanguageMenuItems />
		</DropdownMenuContent>
	);
}
