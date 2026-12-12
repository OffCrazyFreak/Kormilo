import { SearchIcon } from "lucide-react";
import { useTranslations } from "use-intl";

interface ISearchLoadingProps {
	query: string;
	onQueryChange: (query: string) => void;
}

/** The input row of the search box while its code downloads; what is typed here carries over to the loaded box. */
export default function SearchLoading({
	query,
	onQueryChange,
}: ISearchLoadingProps) {
	const t = useTranslations("search");

	return (
		<div className="flex h-14 items-center gap-2 border-b pr-1.5 pl-4">
			<SearchIcon
				className="size-5 shrink-0 text-muted-foreground"
				aria-hidden="true"
			/>
			<input
				value={query}
				onChange={(event) => onQueryChange(event.target.value)}
				placeholder={t("placeholder")}
				aria-label={t("title")}
				// 16 px, because iOS zooms the page into a field with smaller text.
				className="h-full w-full min-w-0 bg-transparent text-base outline-hidden placeholder:text-muted-foreground"
				enterKeyHint="search"
			/>
		</div>
	);
}
