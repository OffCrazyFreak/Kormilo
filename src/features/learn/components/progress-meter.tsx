import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import { Progress } from "@/components/ui/progress";

interface IProgressMeterProps {
	done: number;
	total: number;
	/** False until local progress is read, so the server and the first paint show an empty meter. */
	ready: boolean;
	/** Sits beside the count, so a hint about the lessons shares its line. */
	badge?: ReactNode;
}

export default function ProgressMeter({
	done,
	total,
	ready,
	badge,
}: IProgressMeterProps) {
	const t = useTranslations("learn");
	const shown = ready ? done : 0;
	const share = total === 0 ? 0 : shown / total;
	const text = t("progressMeter", { done: shown, total });

	return (
		<div>
			<Progress
				value={share * 100}
				aria-label={text}
				getValueLabel={() => text}
				className="h-1.5 bg-tint dark:bg-accent"
				indicatorClassName="rounded-full bg-[#00aef3] transition-transform duration-500"
			/>

			<div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
				<p aria-hidden="true" className="text-[0.8rem] text-muted-foreground">
					<span className={ready ? undefined : "invisible"}>{text}</span>
				</p>

				{badge}
			</div>
		</div>
	);
}
