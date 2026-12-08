import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";
import LevelSheet from "@/components/custom/app-shell/level-sheet";
import useProgress from "@/lib/progress/use-progress";
import { cn } from "@/lib/utils";

interface ILevelChipProps {
	className?: string;
}

/** The learner's category as one letter in a round button; it opens the category sheet. */
export default function LevelChip({ className }: ILevelChipProps) {
	const { progress, ready, level } = useProgress();
	const chosen = ready && progress.targetLevel !== null;

	return (
		<LevelSheet>
			<button
				type="button"
				aria-label={chosen ? `Razina ${level}, promijeni` : "Odaberi razinu"}
				title={chosen ? `Razina ${level}` : "Odaberi razinu"}
				className={cn(HEADER_CIRCLE_TAP_AREA, className)}
			>
				<HeaderCircle>
					<span
						aria-hidden="true"
						className="font-mono text-[0.8rem] leading-none font-semibold"
					>
						{chosen ? level : "?"}
					</span>
					{!chosen && (
						<span
							aria-hidden="true"
							className="absolute top-0.5 right-0.5 size-1.5 rounded-full bg-[#ffb43c]"
						/>
					)}
				</HeaderCircle>
			</button>
		</LevelSheet>
	);
}
