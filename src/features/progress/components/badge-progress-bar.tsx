import { useTranslations } from "use-intl";
import type { IBadgeProgress } from "@/features/progress/utils/badge-types";

interface IBadgeProgressBarProps {
	progress: IBadgeProgress;
}

export default function BadgeProgressBar({ progress }: IBadgeProgressBarProps) {
	const t = useTranslations("progress.badgeMedal");

	return (
		<span className="mt-2 block">
			<span
				aria-hidden="true"
				className="block h-1.5 overflow-hidden rounded-full bg-border"
			>
				<span
					className="block h-full rounded-full bg-brand dark:bg-[#4cc2ff]"
					style={{ width: `${(progress.current / progress.goal) * 100}%` }}
				/>
			</span>
			<span className="mt-1 block text-[0.78rem] text-muted-foreground">
				{t(progress.unit, {
					current: progress.current,
					goal: progress.goal,
				})}
			</span>
		</span>
	);
}
