import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import type { ExamLevel } from "@/content/course-types";

interface ICategoryButtonProps {
	level: ExamLevel;
}

/** Names the category the page is built for, also while it is only the default, and links to Preference to change it. */
export default function CategoryButton({ level }: ICategoryButtonProps) {
	const t = useTranslations("home.category");

	return (
		<Link
			to="/preference"
			className="inline-flex min-h-11 items-center gap-2 rounded-full text-inherit no-underline hover:text-inherit focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-white/70"
		>
			<span className="font-semibold">{t("name", { level })}</span>
			<span className="underline underline-offset-2">{t("change")}</span>
		</Link>
	);
}
