import { useTranslations } from "use-intl";
import LevelSheet from "@/components/custom/app-shell/level-sheet";
import type { ExamLevel } from "@/content/course-types";

interface ICategoryButtonProps {
	level: ExamLevel;
}

/** Names the category the page is built for, also while it is only the default, and opens the sheet to change it. */
export default function CategoryButton({ level }: ICategoryButtonProps) {
	const t = useTranslations("home.category");

	return (
		<LevelSheet>
			<button
				type="button"
				className="inline-flex min-h-11 items-center gap-2 rounded-full focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-white/70"
			>
				<span className="font-semibold">{t("name", { level })}</span>
				<span className="underline underline-offset-2">{t("change")}</span>
			</button>
		</LevelSheet>
	);
}
