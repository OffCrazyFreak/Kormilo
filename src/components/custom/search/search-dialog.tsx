import { Link, useNavigate } from "@tanstack/react-router";
import { BookA, XIcon } from "lucide-react";
import { type KeyboardEvent, useRef } from "react";
import { useTranslations } from "use-intl";
import SearchCommand from "@/components/custom/search/search-command";
import SearchLessonItem from "@/components/custom/search/search-lesson-item";
import SearchTermItem from "@/components/custom/search/search-term-item";
import {
	CommandGroup,
	CommandInput,
	CommandList,
} from "@/components/ui/command";
import useCourse from "@/lib/content/course-context";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { courseIndex } from "@/lib/search/course-search";
import { searchEntries } from "@/lib/search/text-search";

const MAX_TERMS = 3;
const MAX_LESSONS = 8;

// cmdk reads every Enter inside its box as "open the selected result", also on a focused button or link.
function keepEnterFromResults(event: KeyboardEvent) {
	if (event.key === "Enter") {
		event.stopPropagation();
	}
}

export interface ISearchDialogProps {
	/** Held by the host, so what was typed while this code downloaded is not lost. */
	query: string;
	onQueryChange: (query: string) => void;
	onOpenChange: (open: boolean) => void;
}

/** The content of the search box: finds glossary terms and lessons in the course the app already holds, so it also works without signal. */
export default function SearchDialog({
	query,
	onQueryChange,
	onOpenChange,
}: ISearchDialogProps) {
	const t = useTranslations("search");
	const tCommon = useTranslations("common");
	const course = useCourse();
	const locale = useAppLocale();
	const navigate = useNavigate();
	const listRef = useRef<HTMLDivElement>(null);

	const index = courseIndex(course);
	const terms = searchEntries(index.terms, query, locale).slice(0, MAX_TERMS);
	const lessons = searchEntries(index.lessons, query, locale).slice(
		0,
		MAX_LESSONS,
	);

	const asked = query.trim() !== "";
	const count = terms.length + lessons.length;

	function handleQueryChange(next: string) {
		onQueryChange(next);
		listRef.current?.scrollTo({ top: 0 });
	}

	function leave(navigation: Promise<void>) {
		onOpenChange(false);
		void navigation;
	}

	return (
		<SearchCommand label={t("title")}>
			<CommandInput
				value={query}
				onValueChange={handleQueryChange}
				placeholder={t("placeholder")}
				// The loading box had the focus; the box that replaces it takes it over.
				autoFocus
				enterKeyHint="search"
			>
				<button
					type="button"
					onClick={() => onOpenChange(false)}
					onKeyDown={keepEnterFromResults}
					aria-label={tCommon("close")}
					className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
				>
					<XIcon className="size-5" aria-hidden="true" />
				</button>
			</CommandInput>

			<output
				className={
					count === 0
						? "block px-4 pt-5 pb-3 text-[0.92rem] text-muted-foreground"
						: "sr-only"
				}
			>
				{!asked
					? t("hint")
					: count === 0
						? t("empty", { query: query.trim() })
						: t("count", { count })}
			</output>

			{/* On a phone the keyboard covers the lower half, so the list ends above it. */}
			<CommandList ref={listRef} className="max-h-[45dvh] sm:max-h-[60vh]">
				{terms.length > 0 && (
					<CommandGroup heading={t("terms")}>
						{terms.map((term) => (
							<SearchTermItem
								key={term.id}
								term={term}
								onSelect={() =>
									leave(
										navigate({
											to: "/ucenje/pojmovnik",
											hash: term.id,
											state: { pickedAt: Date.now() },
										}),
									)
								}
							/>
						))}
					</CommandGroup>
				)}

				{lessons.length > 0 && (
					<CommandGroup heading={t("lessons")}>
						{lessons.map((lesson) => (
							<SearchLessonItem
								key={lesson.slug}
								lesson={lesson}
								query={query}
								onSelect={() =>
									leave(
										navigate({
											to: "/ucenje/$area/$lesson",
											params: { area: lesson.area, lesson: lesson.slug },
										}),
									)
								}
							/>
						))}
					</CommandGroup>
				)}
			</CommandList>

			{/* Not a row of the list: cmdk would keep it selected while the first results come in and scroll down to it. */}
			<Link
				to="/ucenje/pojmovnik"
				onClick={() => onOpenChange(false)}
				onKeyDown={keepEnterFromResults}
				className="flex min-h-12 items-center gap-3 border-t px-4 text-sm font-medium text-ocean outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-inset dark:text-[#4cc2ff]"
			>
				<BookA className="size-5" aria-hidden="true" />
				{t("allTerms")}
			</Link>
		</SearchCommand>
	);
}
