import { SearchIcon } from "lucide-react";
import { useTranslations } from "use-intl";
import SearchDialogFrame from "@/components/custom/search/search-dialog-frame";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";

interface ISearchLoadingProps {
	onOpenChange: (open: boolean) => void;
}

/** The search box without its content, shown while the search code downloads. */
export default function SearchLoading({ onOpenChange }: ISearchLoadingProps) {
	const t = useTranslations("search");

	return (
		<SearchDialogFrame open onOpenChange={onOpenChange}>
			<DialogTitle className="sr-only">{t("title")}</DialogTitle>
			<DialogDescription className="sr-only">
				{t("description")}
			</DialogDescription>

			<div className="flex h-14 items-center gap-2 border-b pl-4">
				<SearchIcon
					className="size-5 shrink-0 text-muted-foreground"
					aria-hidden="true"
				/>
				<p className="text-base text-muted-foreground">{t("placeholder")}</p>
			</div>
		</SearchDialogFrame>
	);
}
