import LanguageMenuItems from "@/components/custom/layout/language/language-menu-items";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import { DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** The language menu, shared by the header icon and the settings row. */
export default function LanguageMenuContent() {
	const isLanding = useIsLanding();

	return (
		<DropdownMenuContent
			side="bottom"
			align="end"
			// The menu is drawn outside the landing's light wrapper, so it needs the class itself.
			className={cn(
				"min-w-44 rounded-2xl p-1.5",
				isLanding && "force-light riva-dropdown",
			)}
		>
			<LanguageMenuItems />
		</DropdownMenuContent>
	);
}
