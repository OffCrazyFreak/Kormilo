import { useTranslations } from "use-intl";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";
import LevelSheet from "@/components/custom/app-shell/level-sheet";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import useProgress from "@/lib/progress/use-progress";
import { cn } from "@/lib/utils";

interface ILevelChipProps {
	className?: string;
}

/** The learner's category as one letter in a round button; it opens the category sheet. */
export default function LevelChip({ className }: ILevelChipProps) {
	const { progress, ready, level } = useProgress();
	const chosen = ready && progress.targetLevel !== null;
	const t = useTranslations("appShell.levelChip");

	return (
		<Tooltip>
			<LevelSheet>
				<TooltipTrigger asChild>
					<button
						type="button"
						// The category sheet hands focus back here when it closes; only keyboard focus should show the hint then.
						onFocus={(event) => {
							if (!event.currentTarget.matches(":focus-visible")) {
								event.preventDefault();
							}
						}}
						aria-label={chosen ? t("change", { level }) : t("choose")}
						className={cn(HEADER_CIRCLE_TAP_AREA, className)}
					>
						<HeaderCircle>
							<span
								aria-hidden="true"
								className="font-mono text-[0.9rem] leading-none font-semibold"
							>
								{chosen ? level : "?"}
							</span>
							{!chosen && (
								<span
									aria-hidden="true"
									className="absolute top-1 right-1 size-1.5 rounded-full bg-[#ffb43c]"
								/>
							)}
						</HeaderCircle>
					</button>
				</TooltipTrigger>
			</LevelSheet>

			<TooltipContent>
				{chosen ? t("level", { level }) : t("choose")}
			</TooltipContent>
		</Tooltip>
	);
}
