import { RotateCcw } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface IResetButtonProps {
	onReset: () => void;
	/** Set while the visual is already at its first step, so the button does nothing. */
	disabled?: boolean;
	label?: string;
	className?: string;
}

/** Icon-only button that sends a step-by-step visual back to its first step. */
export default function ResetButton({
	onReset,
	disabled = false,
	label,
	className,
}: IResetButtonProps) {
	const t = useTranslations("visuals.shared");
	const text = label ?? t("reset");

	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<button
					type="button"
					onClick={onReset}
					disabled={disabled}
					aria-label={text}
					className={cn(
						"inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 enabled:hover:border-[#00aef3] disabled:opacity-40",
						className,
					)}
				>
					<RotateCcw className="size-4" aria-hidden />
				</button>
			</TooltipTrigger>
			<TooltipContent>{text}</TooltipContent>
		</Tooltip>
	);
}
