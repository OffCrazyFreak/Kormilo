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
					type="button"
					variant="outline"
					onClick={onPrevious}
					disabled={isFirst}
					className="h-12 min-w-0 flex-1 rounded-full px-3 text-sm font-semibold min-[360px]:px-4 min-[360px]:text-[0.95rem]"
				>
					<ChevronLeft className="size-5" aria-hidden="true" />
					{t("previous")}
				</Button>

				<Button
					type="button"
					variant="outline"
					onClick={onOpenGrid}
					aria-label={t("gridLabel")}
					className="h-12 shrink-0 rounded-full px-4 text-[0.95rem] font-semibold"
				>
					<LayoutGrid className="size-5" aria-hidden="true" />
					<span className="hidden sm:inline">{t("grid")}</span>
				</Button>

				{isLast ? (
					<Button
						type="button"
						onClick={onSubmit}
						className="h-12 min-w-0 flex-1 rounded-full px-3 text-sm font-semibold min-[360px]:px-4 min-[360px]:text-[0.95rem]"
					>
						{t("submit")}
						<Send className="size-4" aria-hidden="true" />
					</Button>
				) : (
					<Button
						type="button"
						onClick={onNext}
						className="h-12 min-w-0 flex-1 rounded-full px-3 text-sm font-semibold min-[360px]:px-4 min-[360px]:text-[0.95rem]"
					>
						{t("next")}
						<ChevronRight className="size-5" aria-hidden="true" />
					</Button>
				)}
			</div>
		</div>
	);
}
