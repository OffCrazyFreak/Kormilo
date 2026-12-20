import { Link } from "@tanstack/react-router";
import { Flag, X } from "lucide-react";
import { useTranslations } from "use-intl";
import TopBarIconButton from "@/components/custom/layout/header/top-bar-icon-button";
import ExamClock from "@/features/exam/components/runner/exam-clock";
import type { IExamBlock } from "@/features/exam/utils/exam-blocks";
import { cn } from "@/lib/utils";

interface IExamTopBarProps {
	blocks: IExamBlock[];
	block: IExamBlock;
	position: number;
	total: number;
	remaining: number | null;
	flagged: boolean;
	onToggleFlag: () => void;
	/** Answered count per block, for the segmented progress line. */
	answeredPerBlock: number[];
}

export default function ExamTopBar({
	blocks,
	block,
	position,
	total,
	remaining,
	flagged,
	onToggleFlag,
	answeredPerBlock,
}: IExamTopBarProps) {
	const t = useTranslations("exam.runner.topBar");

	return (
		<header className="sticky top-0 z-40 border-b border-border bg-background/92 pt-[env(safe-area-inset-top)] backdrop-blur-md">
			<div className="mx-auto flex h-14 max-w-4xl items-center gap-2 px-2 sm:px-4">
				<TopBarIconButton asChild>
					<Link to="/ispit" aria-label={t("exit")}>
						<X className="size-5 text-emphasis" aria-hidden="true" />
					</Link>
				</TopBarIconButton>

				<div className="min-w-0 flex-1 leading-tight">
					<p className="font-mono text-[0.9rem] font-semibold tabular-nums">
						{position + 1} / {total}
					</p>
					<p className="truncate text-[0.78rem] text-muted-foreground">
						{block.label}
					</p>
				</div>

				<ExamClock remaining={remaining} />

				<TopBarIconButton
					type="button"
					onClick={onToggleFlag}
					aria-pressed={flagged}
					aria-label={t("flag")}
				>
					<Flag
						className={cn(
							"size-5",
							flagged
								? "fill-current text-[#c77800] dark:text-[#ffb43c]"
								: "text-muted-foreground",
						)}
						aria-hidden="true"
					/>
				</TopBarIconButton>
			</div>

			<div aria-hidden="true" className="flex h-1 gap-1">
				{blocks.map((item, index) => (
					<div
						key={item.subjectId}
						className="h-full basis-0 bg-tint dark:bg-accent"
						style={{ flexGrow: item.questions.length }}
					>
						<div
							className={cn(
								"h-full origin-left",
								item === block
									? "bg-[#00aef3]"
									: "bg-[#0a63b0]/70 dark:bg-[#4cc2ff]/60",
							)}
							style={{
								transform: `scaleX(${(answeredPerBlock[index] ?? 0) / item.questions.length})`,
							}}
						/>
					</div>
				))}
			</div>
		</header>
	);
}
