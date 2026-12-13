import { XIcon } from "lucide-react";
import { type ComponentType, lazy, Suspense, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import keepEnterFromResults from "@/components/custom/search/keep-enter-from-results";
import SearchCommand from "@/components/custom/search/search-command";
import type { ISearchResultsProps } from "@/components/custom/search/search-results";
import SearchUnavailable from "@/components/custom/search/search-unavailable";
import { CommandInput } from "@/components/ui/command";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ISearchHostProps {
	onOpenChange: (open: boolean) => void;
	/** Extra classes for the box, such as `force-light` on the landing, which is drawn outside its light wrapper. */
	className?: string;
}

// The results are their own chunk. Once it has arrived the component is kept, so an open after the warm-up or after the first open renders the list at once instead of suspending for a frame; only a failed download gets a fresh loader, at the next open.
let loadedResults: ComponentType<ISearchResultsProps> | null = null;
let searchResults = createSearchResults();
let downloadFailed = false;

function downloadSearchResults() {
	return import("@/components/custom/search/search-results").then((module) => {
		loadedResults = module.default;

		return module;
	});
}

function createSearchResults() {
	return lazy<ComponentType<ISearchResultsProps>>(() =>
		downloadSearchResults().catch(() => {
			downloadFailed = true;

			return { default: SearchUnavailable };
		}),
	);
}

function searchResultsForOpen() {
	if (loadedResults) {
		return loadedResults;
	}

	if (downloadFailed) {
		downloadFailed = false;
		searchResults = createSearchResults();
	}

	return searchResults;
}

/** Starts the download before the first open; a failure is left for the open itself to report. */
export function preloadSearchResults() {
	downloadSearchResults().catch(() => {});
}

// A tap on a toast, which sits outside the box, would otherwise close the search.
function keepOpenOnToast(event: Event) {
	if (
		event.target instanceof Element &&
		event.target.closest("[data-sonner-toaster]")
	) {
		event.preventDefault();
	}
}

/** Mounted while the search is open; the field stays the same element while the results download, so a phone keyboard stays up. */
export default function SearchHost({
	onOpenChange,
	className,
}: ISearchHostProps) {
	const t = useTranslations("search");
	const tCommon = useTranslations("common");
	const [query, setQuery] = useState("");
	const [SearchResults] = useState(searchResultsForOpen);
	// Radix returns focus to a `Dialog.Trigger`, and this dialog has none, so the opener is remembered here.
	const [opener] = useState(() =>
		document.activeElement instanceof HTMLElement
			? document.activeElement
			: null,
	);
	const [openedAt] = useState(() => window.location.href);
	const listRef = useRef<HTMLDivElement>(null);

	function handleQueryChange(next: string) {
		setQuery(next);
		listRef.current?.scrollTo({ top: 0 });
	}

	function handleCloseAutoFocus(event: Event) {
		event.preventDefault();

		// A chosen result has moved on to another page, whose own focus handling must stay.
		if (window.location.href === openedAt) {
			opener?.focus();
		}
	}

	return (
		<Dialog open onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				onInteractOutside={keepOpenOnToast}
				onCloseAutoFocus={handleCloseAutoFocus}
				className={cn(
					"top-3 translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 sm:top-[12vh] sm:max-w-xl",
					className,
				)}
			>
				<DialogTitle className="sr-only">{t("title")}</DialogTitle>
				<DialogDescription className="sr-only">
					{t("description")}
				</DialogDescription>

				<SearchCommand label={t("title")}>
					<CommandInput
						value={query}
						onValueChange={handleQueryChange}
						placeholder={t("placeholder")}
						enterKeyHint="search"
					>
						<button
							type="button"
							onClick={() => onOpenChange(false)}
							onKeyDown={keepEnterFromResults}
							aria-label={tCommon("close")}
							className="relative grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground before:absolute before:-inset-[7px] before:content-[''] md:size-9 md:before:-inset-[5px] focus-visible:outline-hidden hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
						>
							<XIcon className="size-4 md:size-[18px]" aria-hidden="true" />
						</button>
					</CommandInput>

					<Suspense fallback={null}>
						<SearchResults
							query={query}
							listRef={listRef}
							onOpenChange={onOpenChange}
						/>
					</Suspense>
				</SearchCommand>
			</DialogContent>
		</Dialog>
	);
}
