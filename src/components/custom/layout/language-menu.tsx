import { Languages } from "lucide-react";
import { useTranslations } from "use-intl";
import LanguageMenuContent from "@/components/custom/layout/language-menu-content";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface ILanguageMenuProps {
	className?: string;
}

/** An icon in the site header and the phone top bar that opens the languages. */
export default function LanguageMenu({ className }: ILanguageMenuProps) {
	const t = useTranslations("languageSwitch");

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					size="icon"
					aria-label={t("change")}
					className={cn("rounded-full text-muted-foreground", className)}
				>
					<Languages aria-hidden="true" />
				</Button>
			</DropdownMenuTrigger>

			<LanguageMenuContent />
		</DropdownMenu>
	);
}
