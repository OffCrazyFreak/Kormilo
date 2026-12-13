import { Pause, Play } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface IPlayToggleProps {
	playing: boolean;
	onToggle: () => void;
	tone?: "day" | "night";
	playLabel?: string;
	pauseLabel?: string;
}

export default function PlayToggle({
	playing,
	onToggle,
	tone = "day",
	playLabel,
	pauseLabel,
}: IPlayToggleProps) {
	const t = useTranslations("visuals.shared");
	const label = playing ? (pauseLabel ?? t("pause")) : (playLabel ?? t("play"));

	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<button
					type="button"
					onClick={onToggle}
					aria-label={label}
					className={cn(
						"inline-flex size-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
						tone === "day"
							? "bg-brand text-white hover:bg-[#0a63b0]"
							: "bg-[#ffb43c] text-[#04142e] hover:bg-[#ffe89a]",
					)}
				>
					{playing ? (
						<Pause className="size-4" aria-hidden />
					) : (
						<Play className="size-4 translate-x-px" aria-hidden />
					)}
				</button>
			</TooltipTrigger>
			<TooltipContent>{label}</TooltipContent>
		</Tooltip>
	);
}
