import { useRef } from "react";
import { useTranslations } from "use-intl";
import { SIDEBAR_OFFSET_CLASS } from "@/components/custom/app-shell/sidebar/sidebar-offset";
import useScrollPercent from "@/features/learn/hooks/use-scroll-percent";
import { cn } from "@/lib/utils";

/** A thin bar at the very top of the screen; the lesson has no header, so it is the only bar. It paints itself from the scroll position, so scrolling renders nothing in React. */
export default function ReadingProgress() {
	const t = useTranslations("learn");
	const barRef = useRef<HTMLDivElement>(null);
	const fillRef = useRef<HTMLDivElement>(null);

	useScrollPercent((percent) => {
		fillRef.current?.style.setProperty("transform", `scaleX(${percent})`);
		barRef.current?.setAttribute(
			"aria-valuenow",
			String(Math.round(percent * 100)),
		);
	});

	return (
		<div
			ref={barRef}
			role="progressbar"
			aria-label={t("reader.readingProgress")}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={0}
			className={cn(
				"fixed inset-x-0 top-0 z-40 h-1 bg-tint pt-[env(safe-area-inset-top)] dark:bg-accent",
				SIDEBAR_OFFSET_CLASS,
			)}
		>
			<div
				ref={fillRef}
				className="h-full origin-left bg-[#00aef3]"
				style={{ transform: "scaleX(0)" }}
			/>
		</div>
	);
}
