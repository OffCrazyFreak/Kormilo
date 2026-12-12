import { type ComponentType, lazy, Suspense, useState } from "react";
import { useTranslations } from "use-intl";
import SearchLoading from "@/components/custom/search/search-loading";
import type { ISearchResultsProps } from "@/components/custom/search/search-results";
import SearchUnavailable from "@/components/custom/search/search-unavailable";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";

interface ISearchHostProps {
	onOpenChange: (open: boolean) => void;
}

// The search box is its own chunk, loaded the first time someone opens it.
function createSearchResults() {
	return lazy<ComponentType<ISearchResultsProps>>(() =>
		import("@/components/custom/search/search-results").catch(() => {
			// `lazy` keeps its first result for good, so the next open gets a fresh one and tries the download again.
			SearchResults = createSearchResults();

			return { default: SearchUnavailable };
		}),
	);
}

let SearchResults = createSearchResults();

/** Mounted while the search is open: one dialog from the tap until the close, whose content swaps from the loading row to the loaded box. */
export default function SearchHost({ onOpenChange }: ISearchHostProps) {
	const t = useTranslations("search");
	const [query, setQuery] = useState("");

	return (
		<Dialog open onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				className="top-3 translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 sm:top-[12vh] sm:max-w-xl"
			>
				<DialogTitle className="sr-only">{t("title")}</DialogTitle>
				<DialogDescription className="sr-only">
					{t("description")}
				</DialogDescription>

				<Suspense
					fallback={<SearchLoading query={query} onQueryChange={setQuery} />}
				>
					<SearchResults
						query={query}
						onQueryChange={setQuery}
						onOpenChange={onOpenChange}
					/>
				</Suspense>
			</DialogContent>
		</Dialog>
	);
}
