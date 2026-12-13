import { ChevronLeft, ChevronRight, LayoutGrid, Send } from "lucide-react";
import { useTranslations } from "use-intl";
import { SIDEBAR_OFFSET_CLASS } from "@/components/custom/app-shell/sidebar/sidebar-offset";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IExamActionBarProps {
	isFirst: boolean;
	isLast: boolean;
	onPrevious: () => void;
	onNext: () => void;
	onOpenGrid: () => void;
	onSubmit: () => void;
}

export default function ExamActionBar({
	isFirst,
	isLast,
	onPrevious,
	onNext,
	onOpenGrid,
	onSubmit,
}: IExamActionBarProps) {
	const t = useTranslations("exam.runner.actionBar");
	return (
		<div
			data-bottom-bar
			className={cn(
				"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background text-foreground pb-[env(safe-area-inset-bottom)]",
				SIDEBAR_OFFSET_CLASS,
			)}
		>
			<div className="mx-auto flex max-w-4xl items-center gap-1 min-[360px]:gap-2 px-3 py-3 min-[360px]:px-4">
				<Button
					size="primary"
					type="button"
					variant="outline"
					onClick={onPrevious}
					disabled={isFirst}
					className="min-w-0 flex-1 px-3 text-sm min-[360px]:px-4 min-[360px]:text-[0.95rem]"
				>
					<ChevronLeft className="size-5" aria-hidden="true" />
					{t("previous")}
				</Button>

				<Button
					size="primary"
					type="button"
					variant="outline"
					onClick={onOpenGrid}
					aria-label={t("gridLabel")}
					className="shrink-0 px-4 text-[0.95rem]"
				>
					<LayoutGrid className="size-5" aria-hidden="true" />
					<span className="hidden sm:inline">{t("grid")}</span>
				</Button>

				{isLast ? (
					<Button
						size="primary"
						type="button"
						onClick={onSubmit}
						className="min-w-0 flex-1 px-3 text-sm min-[360px]:px-4 min-[360px]:text-[0.95rem]"
					>
						{t("submit")}
						<Send className="size-4" aria-hidden="true" />
					</Button>
				) : (
					<Button
						size="primary"
						type="button"
						onClick={onNext}
						className="min-w-0 flex-1 px-3 text-sm min-[360px]:px-4 min-[360px]:text-[0.95rem]"
					>
						{t("next")}
						<ChevronRight className="size-5" aria-hidden="true" />
					</Button>
				)}
			</div>
		</div>
	);
}
