import { useTranslations } from "use-intl";
import { SIDEBAR_OFFSET_CLASS } from "@/components/custom/app-shell/sidebar-offset";
import { cn } from "@/lib/utils";

interface IReadingProgressProps {
	/** How far the lesson is read, 0 to 1. */
	percent: number;
}

/** A thin bar at the very top of the screen; the lesson has no header, so it is the only bar. */
export default function ReadingProgress({ percent }: IReadingProgressProps) {
	const t = useTranslations("learn");

	return (
		<div
			role="progressbar"
			aria-label={t("reader.readingProgress")}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={Math.round(percent * 100)}
			className={cn(
				"fixed inset-x-0 top-0 z-40 h-1 bg-tint pt-[env(safe-area-inset-top)] dark:bg-accent",
				SIDEBAR_OFFSET_CLASS,
			)}
		>
			<div
				className="h-full origin-left bg-[#00aef3]"
				style={{ transform: `scaleX(${percent})` }}
			/>
		</div>
	);
}
