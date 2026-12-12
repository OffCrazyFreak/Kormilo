import { useMatches } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import useSearchShortcut from "@/components/custom/search/use-search-shortcut";

/** Whether the search is open and how to open it; `openSearch` is undefined during a mock exam, where looking answers up would defeat it. */
export default function useAppSearch() {
	const [isOpen, setIsOpen] = useState(false);
	const blocked = useMatches({
		select: (matches) => matches.some((match) => match.staticData.hidesSearch),
	});
	const open = useCallback(() => setIsOpen(true), []);

	useSearchShortcut(open, !blocked);

	return {
		isOpen: isOpen && !blocked,
		setIsOpen,
		openSearch: blocked ? undefined : open,
	};
}
