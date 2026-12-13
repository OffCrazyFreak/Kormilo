import { Search } from "lucide-react";
import { useTranslations } from "use-intl";
import { HEADER_ICON } from "@/components/custom/app-shell/header/header-control";
import useSearchShortcutHint from "@/components/custom/search/use-search-shortcut-hint";

interface IHeaderSearchFieldProps {
	onClick: () => void;
}

/** A field-shaped button for the site header from md; it opens the search box, which holds the real input. */
export default function HeaderSearchField({
	onClick,
}: IHeaderSearchFieldProps) {
	const t = useTranslations("search");
	const shortcutHint = useSearchShortcutHint();

	return (
		<button
			type="button"
			onClick={onClick}
			aria-haspopup="dialog"
			aria-keyshortcuts="Control+K Meta+K"
			className="hidden h-11 w-44 items-center gap-2 rounded-full border border-ink/20 bg-card px-4 text-sm text-ink/70 hover:bg-accent focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/60 md:flex lg:w-60 dark:border-white/20"
		>
			<Search className={`${HEADER_ICON} shrink-0`} aria-hidden="true" />
			<span className="truncate">{t("title")}</span>
			<span
				aria-hidden="true"
				className="ml-auto hidden font-mono text-xs lg:inline"
			>
				{shortcutHint}
			</span>
		</button>
	);
}
