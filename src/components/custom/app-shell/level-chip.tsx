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
				className={cn(
					"relative grid size-11 place-items-center rounded-full border border-ink/20 bg-card font-mono text-[1rem] font-semibold text-primary outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:border-white/20",
					className,
				)}
			>
				<span aria-hidden="true">{chosen ? level : "?"}</span>
				{!chosen && (
					<span
						aria-hidden="true"
						className="absolute top-1 right-1 size-2 rounded-full bg-[#ffb43c]"
					/>
				)}
			</button>
		</LevelSheet>
	);
}
